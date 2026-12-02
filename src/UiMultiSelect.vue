<script setup lang="ts">
  import { onDeactivated, shallowRef as zRef } from 'vue'
  import { useUiZView } from '@uninterface/uninterface/backend'
  useUiZView()

  import { useUiOverlayTarget } from '@uninterface/uninterface/backend'
  const overlayTarget = useUiOverlayTarget()
  import { useControlSize } from './controlSize'
  import { focusUiTarget } from '@uninterface/uninterface/backend'
  import { useFieldPresentation } from './fieldPresentation'
  import { syncUiTargetAttributes } from '@uninterface/uninterface/backend'
  import {
    computed,
    ref,
    useAttrs,
    watchPostEffect,
    onUpdated,
    defineComponent,
    h,
  } from 'vue'
  import { CircleClose } from '@element-plus/icons-vue'
  import { ElSelect, ElOption, ElOptionGroup, useLocale } from 'element-plus'
  import { useSelectEscape } from './selectEscape'
  import type {
    UiMultiSelectViewProps,
    UiMultiSelectViewSlots,
  } from '@uninterface/uninterface/backend'
  defineOptions({ inheritAttrs: false })
  const presentation = useFieldPresentation()
  const props = defineProps<UiMultiSelectViewProps>()
  const slots = defineSlots<UiMultiSelectViewSlots>()
  const emit = defineEmits<{
    update: [value: string[]]
    clear: []
    blur: []
    requestLoad: []
  }>()
  const root = ref<HTMLElement>()
  const attrs = useAttrs()
  const selectedLabel = computed(() =>
    props.value
      .map(
        (key) =>
          props.options.find((option) => option.value === key)?.label ?? key,
      )
      .join(', '),
  )
  const { t } = useLocale()
  // Native loading wording also supplies the accessible announcement.
  // Core's message remains the fallback for states without a native equivalent.
  const statusMessage = computed(() =>
    props.status.pending ? t('el.select.loading') : props.status.message,
  )
  const groups = computed(() => {
    const result: { label?: string; options: typeof props.options }[] = []

    for (const option of props.options.filter((option) => !option.hidden)) {
      const last = result.at(-1)
      if (last && last.label === option.group)
        last.options = [...last.options, option]
      else result.push({ label: option.group, options: [option] })
    }
    return result
  })
  function requestLoad() {
    if (!props.binding.disabled) emit('requestLoad')
  }
  const dismissOwner = useSelectEscape()
  function keydown(event: KeyboardEvent) {
    dismissOwner(event)
    if (
      ['ArrowDown', 'ArrowUp', 'Home', 'End', 'Enter', 'F4', ' '].includes(
        event.key,
      ) ||
      (event.key.length === 1 && !event.ctrlKey && !event.metaKey)
    )
      requestLoad()
  }
  function change(value: unknown) {
    if (
      !Array.isArray(value) ||
      value.some((key) => typeof key !== 'string') ||
      props.binding.disabled ||
      !props.available
    )
      return
    emit('update', value)
  }
  function syncTarget() {
    const input = root.value?.querySelector('input[role="combobox"]')
    if (!input) return
    syncUiTargetAttributes(input, {
      ...attrs,
      id: props.binding.id,
      disabled: props.binding.disabled || undefined,
      type: 'text',
      readonly: true,
      role: 'combobox',
      'aria-required': props.binding.required || undefined,
      'aria-labelledby': presentation.labelledBy(props.binding, attrs),
      'aria-invalid': props.binding.invalid || undefined,
      'aria-busy':
        props.binding.validating || props.status.pending || undefined,
      'aria-describedby':
        [
          presentation.describedBy(props.binding),
          statusMessage.value ? `${props.binding.id}-source-status` : undefined,
          slots.value && props.value.length
            ? `${props.binding.id}-selected-label`
            : undefined,
        ]
          .filter(Boolean)
          .join(' ') || undefined,
    })
  }
  watchPostEffect(syncTarget)
  onUpdated(syncTarget)
  defineExpose({
    focus: () =>
      focusUiTarget(
        () => root.value?.querySelector<HTMLElement>('input[role="combobox"]'),
        () => props.binding.disabled,
      ),
  })
  // Keep the native clear-icon position and artwork, with a keyboard-operable
  // button. Element's outer icon click runs its native clear/focus behavior.
  const ClearIcon = defineComponent(
    () => () =>
      h(
        'button',
        {
          id: `${props.binding.id}-clear`,
          type: 'button',
          class: 'element-multiselect-clear',
          'aria-label': props.clearLabel,
          title: props.clearLabel,
          onKeydown: (event: KeyboardEvent) => {
            if (event.key === 'Enter' || event.key === ' ')
              event.stopPropagation()
          },
        },
        [h(CircleClose)],
      ),
  )
  const controlSize = useControlSize('UiMultiSelect')
  import { useUiZPopup } from '@uninterface/uninterface/backend'
  import { popupTarget, controlledPopup } from './zOrder'
  useUiZPopup(() => controlledPopup(props.binding.id), {
    source: 'UiMultiSelect choices',
  })
  const zNative = zRef<InstanceType<typeof ElSelect>>()
  onDeactivated(() => zNative.value?.blur())
</script>
<template>
  <div
    ref="root"
    :class="attrs.class"
    :style="attrs.style as any"
    @pointerdown.capture="requestLoad"
    @keydown.capture="keydown"
  >
    <ElSelect
      ref="zNative"
      :size="controlSize"
      :id="binding.id"
      multiple
      :clearable="clearable"
      :clear-icon="ClearIcon"
      collapse-tags
      collapse-tags-tooltip
      :model-value="[...value]"
      :placeholder="placeholder"
      :disabled="binding.disabled"
      :loading="status.pending"
      :no-data-text="status.message"
      :empty-values="[null, undefined]"
      :validate-event="false"
      :teleported="true"
      :append-to="overlayTarget"
      @update:model-value="change"
      @visible-change="
        (open: boolean) => {
          if (open) requestLoad()
        }
      "
      @blur="$emit('blur')"
    >
      <template
        v-if="slots.value"
        #label="{ value: key, label }"
      >
        <span aria-hidden="true">
          <slot
            name="value"
            :value="key"
            :label="label"
          />
        </span>
      </template>
      <template
        v-for="(group, index) in groups"
        :key="index"
      >
        <ElOptionGroup
          v-if="group.label !== undefined"
          :label="group.label"
        >
          <ElOption
            v-for="option in group.options"
            :key="option.value"
            :data-uninterface-key="option.value"
            :value="option.value"
            :label="option.label"
            :disabled="!available || option.disabled"
            :class="{ 'element-select-rich-option': slots.option }"
            :aria-label="slots.option ? option.label : undefined"
          >
            <template
              v-if="slots.option"
              #default
            >
              <span aria-hidden="true">
                <slot
                  name="option"
                  v-bind="option"
                />
              </span>
            </template>
          </ElOption>
        </ElOptionGroup>
        <template v-else>
          <ElOption
            v-for="option in group.options"
            :key="option.value"
            :data-uninterface-key="option.value"
            :value="option.value"
            :label="option.label"
            :disabled="!available || option.disabled"
            :class="{ 'element-select-rich-option': slots.option }"
            :aria-label="slots.option ? option.label : undefined"
          >
            <template
              v-if="slots.option"
              #default
            >
              <span aria-hidden="true">
                <slot
                  name="option"
                  v-bind="option"
                />
              </span>
            </template>
          </ElOption>
        </template>
      </template>
    </ElSelect>
    <span
      v-if="slots.value && value.length"
      :id="`${binding.id}-selected-label`"
      class="element-visually-hidden"
    >
      {{ selectedLabel }}
    </span>
    <span
      :id="`${binding.id}-source-status`"
      :data-uninterface-source-state="status.state"
      class="element-visually-hidden element-select-status"
      role="status"
    >
      {{ statusMessage }}
    </span>
  </div>
</template>
