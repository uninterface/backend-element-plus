<script setup lang="ts">
  import {
    UiButtonGroupHost,
    useUiZView,
    type UiButtonGroupViewProps,
  } from '@uninterface/uninterface/backend'
  import { ElButtonGroup } from 'element-plus'

  defineProps<UiButtonGroupViewProps>()
  useUiZView()
</script>
<template>
  <UiButtonGroupHost class="element-button-group">
    <ElButtonGroup :direction="orientation">
      <slot />
    </ElButtonGroup>
  </UiButtonGroupHost>
</template>
