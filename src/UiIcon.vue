<script setup lang="ts">
  import { uiNativeAttributes } from '@uninterface/uninterface/backend'
  import { useUiZView } from '@uninterface/uninterface/backend'
  useUiZView()

  import { ElIcon } from 'element-plus'
  import type { UiIconViewProps } from '@uninterface/uninterface/backend'
  defineProps<UiIconViewProps>()
  defineOptions({ inheritAttrs: false })
</script>
<template>
  <ElIcon
    v-bind="uiNativeAttributes($attrs, 'root')"
    class="element-icon"
    :color="
      tone
        ? `var(--el-color-${tone === 'secondary' ? 'info' : tone})`
        : undefined
    "
  >
    <slot />
  </ElIcon>
</template>
<style scoped>
  /* The native menu sets a 24px icon column but an 18px glyph height.
     UiIcon's own box stays square, inside its separately allocated menu part. */
  .el-icon.element-icon {
    width: 1em;
    height: 1em;
    /* A centered layout uses a flex wrapper. Keep the square even when its
       allocation is narrower than 1em.
       https://www.w3.org/TR/css-flexbox-1/#flex-shrink-property */
    flex: none;
  }
</style>
