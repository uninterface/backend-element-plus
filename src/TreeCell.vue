<script setup lang="ts">
  import { ElIcon } from 'element-plus'
  import { ArrowRight, Loading } from '@element-plus/icons-vue'
  // Mirror ElTable's treeCellPrefix in the declared hierarchy column. Its
  // native child store always inserts the prefix in the first default column.
  defineProps<{
    depth: number
    label: string
    expanded: boolean
    branch: boolean
    disabled: boolean
    current: boolean
    busy: boolean
  }>()
  defineEmits<{ toggle: [] }>()
</script>
<template>
  <div
    data-ui-move-node
    class="element-plus-tree-cell"
    :style="{ '--element-plus-tree-level': depth - 1 }"
    :aria-current="current || undefined"
    :aria-busy="busy || undefined"
  >
    <button
      v-if="branch"
      data-ui-tree-disclosure
      :aria-expanded="expanded"
      :aria-label="label"
      :disabled="disabled"
      @click.stop="$emit('toggle')"
      type="button"
      class="el-table__expand-icon"
      :class="{
        'el-table__expand-icon--expanded': expanded,
        'is-disabled': disabled,
      }"
    >
      <ElIcon
        :class="{ 'is-loading': busy }"
        aria-hidden="true"
      >
        <Loading v-if="busy" />
        <ArrowRight v-else />
      </ElIcon>
    </button>
    <span
      v-else
      class="element-plus-tree-branch-space"
    >
      <span class="element-visually-hidden">{{ label }}</span>
    </span>

    <slot />
  </div>
</template>
