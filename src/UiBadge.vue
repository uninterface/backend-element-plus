<script setup lang="ts">
  import { uiNativeAttributes } from '@uninterface/uninterface/backend'
  import { useUiZView } from '@uninterface/uninterface/backend'
  useUiZView()

  defineOptions({ inheritAttrs: false })
  import type { UiBadgeViewProps } from '@uninterface/uninterface/backend'
  import { useControlSizePresentation } from './controlSize'
  const props = defineProps<UiBadgeViewProps>()
  const { requestedSize, nativeSize } = useControlSizePresentation('UiBadge')
  import { computed } from 'vue'
  const type = computed(() => {
    switch (props.color) {
      case 'primary':
      case 'success':
      case 'danger':
      case 'warning':
      case 'info':
        return props.color
      case 'secondary':
        return 'info'
      default:
        throw new Error(`Unsupported Element Plus theme color: ${props.color}`)
    }
  })
  import { ElTag } from 'element-plus'
  const effects = { filled: 'dark', soft: 'light', outline: 'plain' } as const
</script>
<template>
  <ElTag
    v-bind="uiNativeAttributes($attrs, 'root')"
    class="element-badge"
    :class="{
      'element-badge-small': requestedSize === 'small',
      'element-badge-large': requestedSize === 'large',
    }"
    :type="type"
    :effect="variant && effects[variant]"
    :size="nativeSize"
    :closable="false"
    :disable-transitions="true"
  >
    <slot />
  </ElTag>
</template>

<style scoped>
  /* Adjust the wrapping surface only for agreed badge sizes. ElTag's
     configured fallback keeps the same height across field boundaries. */
  .element-badge.element-badge-small {
    min-block-size: 1.333em;
  }
  .element-badge.element-badge-large {
    min-block-size: 2em;
  }
</style>
