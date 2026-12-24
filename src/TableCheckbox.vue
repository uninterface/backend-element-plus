<script setup lang="ts">
  import { nextTick, useTemplateRef, watchPostEffect } from 'vue'
  import { ElCheckbox } from 'element-plus'

  const props = defineProps<{ modelValue: boolean; indeterminate: boolean }>()
  const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>()
  const checkbox = useTemplateRef<InstanceType<typeof ElCheckbox>>('checkbox')
  function syncInput() {
    const input = checkbox.value?.$el?.querySelector('input')
    if (!input) return
    input.checked = props.modelValue
    input.indeterminate = props.indeterminate
  }
  watchPostEffect(syncInput)
  function request(value: unknown) {
    emit('update:modelValue', value === true)
    // Native activation changes the input even when the owner declines.
    // Read the live props after Vue flushes, including a replacement or unmount.
    void nextTick(syncInput)
  }
</script>
<template>
  <ElCheckbox
    ref="checkbox"
    :model-value="modelValue"
    :indeterminate="indeterminate"
    @update:model-value="request"
  />
</template>
