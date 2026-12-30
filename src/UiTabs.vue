<script setup lang="ts">
  import { useUiZView } from '@uninterface/uninterface/backend'
  useUiZView()

  import { computed, ref } from 'vue'
  import {
    useUiNativeTabList,
    type UiTabsViewProps,
  } from '@uninterface/uninterface/backend'
  import { ElTabs, ElTabPane, useFormSize, ElIcon } from 'element-plus'
  import { ElButton } from 'element-plus'
  import CommandButton from './UiButton.vue'
  import CommandMenu from './UiMenu.vue'
  import { useControlSize } from './controlSize'
  import {
    ArrowDown,
    Close as CloseIcon,
    MoreFilled as MoreIcon,
  } from '@element-plus/icons-vue'
  const pickerSize = useControlSize('UiSelect')
  const nativeSize = useFormSize()
  const pickerFocused = ref(false)
  function focusPicker() {
    pickerFocused.value = true
    props.observeFocus?.(current.value?.key)
  }
  const props = defineProps<UiTabsViewProps>()
  const emit = defineEmits<{ select: [key: string] }>()
  const {
    picker,
    focusTab,
    blur,
    current,
    choose,
    actions,
    menu,
    menuOpen,
    menuView,
    pickerActions,
    hasMenu,
    activateCommand,
    closeButton,
    closeLayer,
    closable,
    close,
    root,
    keydown,
    focusin,
  } = useUiNativeTabList(props, (key) => emit('select', key))
  const selected = computed(
    () => props.items.find((item) => item.selected)?.tabId,
  )
  // ElTabs otherwise commits its own selection before the owner accepts a request.
  const beforeLeave = (value: string | number) => value === selected.value
  function click(pane: { props: { name?: string | number } }) {
    const item = props.items.find((item) => item.tabId === pane.props.name)
    if (item) emit('select', item.key)
  }
  defineExpose({ focusTab })
</script>
<template>
  <div
    ref="root"
    class="element-tabs-host"
    @keydown.capture="keydown"
    @focusin="focusin"
    :class="{ 'element-tabs-with-actions': pickerActions }"
    @focusout="blur"
  >
    <!-- Keep the system picker in the same input surface as compound fields. -->
    <div
      v-if="pickerId"
      class="el-input"
      :class="[
        pickerSize || nativeSize
          ? 'el-input--' + (pickerSize || nativeSize)
          : undefined,
        { 'is-disabled': items.every((item) => item.disabled) },
      ]"
    >
      <div
        class="el-input__wrapper"
        :class="{ 'is-focus': pickerFocused }"
      >
        <select
          ref="picker"
          :id="pickerId"
          class="el-input__inner element-tab-picker"
          @blur="pickerFocused = false"
          :aria-label="label"
          :title="current?.text"
          :aria-controls="current?.panelId"
          :value="current?.key"
          :disabled="items.every((item) => item.disabled)"
          @focus="focusPicker"
          @change="choose"
        >
          <option
            v-for="item in items"
            :key="item.key"
            :value="item.key"
            :disabled="item.disabled"
            :selected="item.selected"
          >
            {{ item.text }}
          </option>
        </select>
        <ElIcon
          class="element-picker-arrow"
          aria-hidden="true"
        >
          <ArrowDown />
        </ElIcon>
      </div>
    </div>
    <ElTabs
      v-else
      class="element-tabs"
      :model-value="selected"
      :tab-position="orientation === 'vertical' ? 'left' : 'top'"
      :before-leave="beforeLeave"
      @tab-click="click"
    >
      <ElTabPane
        v-for="item in items"
        :key="item.key"
        :name="item.tabId"
        :disabled="item.disabled"
        role="presentation"
        :id="undefined"
        :aria-labelledby="undefined"
        aria-hidden="true"
        style="display: none"
      >
        <template #label>
          <span
            v-if="item.closeLabel"
            class="element-closable-label"
          >
            <slot :item="item" />
          </span>
          <slot
            v-else
            :item="item"
          />
          <span
            v-if="item.closeLabel"
            data-ui-tab-close-space
            class="element-tab-close-space"
            aria-hidden="true"
          />
        </template>
      </ElTabPane>
    </ElTabs>
    <div
      v-if="closable.length"
      ref="closeLayer"
      class="element-tab-buttons"
    >
      <div
        v-for="item in closable"
        :key="item.opening ?? item.key"
      >
        <ElButton
          native-type="button"
          v-bind="closeButton(item.key)"
          :icon="CloseIcon"
          text
          circle
          size="small"
        />
      </div>
    </div>
    <div
      v-if="pickerActions || hasMenu"
      ref="actions"
      class="element-tab-commands"
    >
      <CommandButton
        v-if="pickerId && current?.closeLabel"
        :key="current.opening ?? current.key"
        type="button"
        variant="icon"
        :loading="false"
        loading-label=""
        :aria-label="current.closeLabel"
        :aria-disabled="current.closing"
        @click="close(current.key)"
      >
        <template #icon>
          <CloseIcon
            width="1.25em"
            height="1.25em"
          />
        </template>
      </CommandButton>
      <CommandMenu
        ref="menuView"
        v-if="hasMenu"
        :binding="menu"
        @open="menuOpen = true"
        @close="menuOpen = false"
        @activate="activateCommand"
      >
        <template
          v-if="pickerId"
          #host="{ buttonTrigger }"
        >
          <CommandButton
            v-bind="buttonTrigger"
            type="button"
            variant="icon"
            :loading="false"
            loading-label=""
            :aria-label="actionsLabel"
          >
            <template #icon>
              <MoreIcon
                width="1.25em"
                height="1.25em"
              />
            </template>
          </CommandButton>
        </template>
        <template #entry="{ entry }">{{ entry.label }}</template>
      </CommandMenu>
    </div>
  </div>
</template>
