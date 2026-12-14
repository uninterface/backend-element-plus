<script setup lang="ts">
  import { UiButtonHost } from '@uninterface/uninterface/backend'
  import { ref } from 'vue'
  import {
    useUiZView,
    useUiToggleButtonPresentation,
    focusUiTarget,
    type UiToggleButtonViewProps,
  } from '@uninterface/uninterface/backend'
  import { buttonType } from './buttonType'
  import { useControlSize } from './controlSize'
  import { ElButton } from 'element-plus'

  defineOptions({ inheritAttrs: false })
  const props = defineProps<UiToggleButtonViewProps>()
  defineEmits<{ request: [next: boolean] }>()
  useUiZView()
  const { targetAttrs, width } = useUiToggleButtonPresentation(props)
  const controlSize = useControlSize('UiButton')
  const element = ref<{ $el: HTMLElement }>()
  defineExpose({
    focus: () =>
      focusUiTarget(
        () => element.value?.$el,
        () => props.readonly || props.disabled,
      ),
  })
</script>
<template>
  <UiButtonHost
    :status="loading ? loadingLabel : ''"
    status-class="element-visually-hidden element-button-status"
    class="element-button-host"
    :data-ui-button-width="width()"
    :data-ui-control-frame="frame?.owner"
  >
    <ElButton
      ref="element"
      v-bind="targetAttrs()"
      :aria-pressed="pressed"
      @click="$emit('request', !pressed)"
      :size="controlSize"
      :loading="loading"
      tag="button"
      native-type="button"
      class="element-button element-toggle-button"
      :class="{ 'is-active': pressed, 'element-button-icon-only': iconOnly }"
      :type="pressed ? buttonType(color ?? 'primary') : ''"
    >
      <template
        v-if="$slots.icon && !iconOnly"
        #icon
      >
        <span
          class="element-button-icon"
          aria-hidden="true"
        >
          <slot name="icon" />
        </span>
      </template>
      <span
        v-if="iconOnly"
        class="element-button-icon"
        aria-hidden="true"
      >
        <slot name="icon" />
      </span>
      <span
        class="element-button-label"
        :class="{
          'element-visually-hidden element-button-label-hidden': iconOnly,
        }"
      >
        <slot />
      </span>
    </ElButton>
  </UiButtonHost>
</template>
