<script setup lang="ts">
  import { useUiZView } from '@uninterface/uninterface/backend'
  useUiZView()
  import {
    useUiCollectionFooterNavigation,
    useUiCollectionFooterCompact,
  } from '@uninterface/uninterface/backend'
  const footerCompact = useUiCollectionFooterCompact()

  import { computed } from 'vue'
  import {
    DArrowLeft,
    DArrowRight,
    ArrowLeft,
    ArrowRight,
  } from '@element-plus/icons-vue'
  import { ElIcon, ElPagination } from 'element-plus'
  import type { UiPaginatorViewProps } from '@uninterface/uninterface/backend'
  const props = defineProps<UiPaginatorViewProps>()
  const footerWidth = useUiCollectionFooterNavigation(
    () => (4 + Math.min(props.pageCount ?? 1, 7)) * 2 + 1,
    () => (4 + Math.min(props.pageCount ?? 1, 7)) * 1.5 + 1,
  )
  const compact = computed(() => footerCompact?.value ?? false)
  const numbered = computed(
    () =>
      props.page !== undefined &&
      props.pageCount !== undefined &&
      props.pageCount > 0 &&
      props.page <= props.pageCount &&
      props.canJump,
  )
</script>
<template>
  <nav
    class="element-paginator"
    :data-compact="compact ? '' : undefined"
    :aria-label="label"
    :aria-busy="pending"
  >
    <div
      class="el-pagination"
      :class="{ 'el-pagination--small': compact }"
    >
      <button
        class="btn-prev"
        type="button"
        :aria-label="firstLabel"
        :disabled="!canFirst"
        @click="first"
      >
        <ElIcon class="element-paginator-direction"><DArrowLeft /></ElIcon>
      </button>
      <ElPagination
        v-if="numbered"
        :size="compact ? 'small' : undefined"
        :pager-count="compact ? 5 : 7"
        :current-page="page"
        :page-count="pageCount"
        :page-size="acceptedPageSize"
        :disabled="pending"
        layout="prev, pager, next"
        @update:current-page="goTo"
      />
      <template v-else>
        <button
          class="btn-prev"
          type="button"
          :disabled="!canPrevious"
          :aria-label="previousLabel"
          @click="previous"
        >
          <ElIcon class="element-paginator-direction"><ArrowLeft /></ElIcon>
        </button>
        <span
          v-if="pageLabel"
          :aria-label="pageLabel"
        >
          {{ compact ? page : pageLabel }}
        </span>
        <button
          class="btn-next"
          type="button"
          :disabled="!canNext"
          :aria-label="nextLabel"
          @click="next"
        >
          <ElIcon class="element-paginator-direction"><ArrowRight /></ElIcon>
        </button>
      </template>
      <button
        class="btn-next"
        type="button"
        :aria-label="lastLabel"
        :disabled="!canLast"
        @click="last"
      >
        <ElIcon class="element-paginator-direction"><DArrowRight /></ElIcon>
      </button>
    </div>
  </nav>
</template>
