<script setup lang="ts">
  import {
    useUiZView,
    type UiProgressBarViewProps,
  } from '@uninterface/uninterface/backend'
  import { useUiI18n } from '@uninterface/uninterface'
  import { ElProgress } from 'element-plus'
  useUiZView()
  defineProps<UiProgressBarViewProps>()
  const i18n = useUiI18n()
  const formatPercentage = (percentage: number) =>
    i18n.number(percentage / 100, {
      style: 'percent',
      maximumFractionDigits: 0,
    })
</script>
<template>
  <div
    class="element-plus-progress-bar"
    data-ui-progress-bar
    :data-state="value === null ? 'indeterminate' : 'determinate'"
    role="progressbar"
    :aria-label="label"
    :aria-valuetext="valueText"
    aria-valuemin="0"
    :aria-valuemax="max"
    :aria-valuenow="value ?? undefined"
  >
    <!-- Restart the native width transition without replacing the focused host. -->
    <ElProgress
      :key="value === null ? 'indeterminate' : 'determinate'"
      aria-hidden="true"
      role="presentation"
      type="line"
      :percentage="fraction === null ? 35 : fraction * 100"
      :indeterminate="value === null"
      :show-text="value === null ? false : undefined"
      :format="formatPercentage"
      :color="`var(--el-${color === 'secondary' ? 'text-color-secondary' : `color-${color}`})`"
    />
  </div>
</template>
