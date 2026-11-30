<script setup lang="ts">
  import {
    useUiZView,
    type UiIndicatorViewProps,
  } from '@uninterface/uninterface/backend'
  // ElBadge renders a div. Keep its native badge styles on a phrasing root so
  // the same view is valid within text and links.
  defineProps<UiIndicatorViewProps>()
  useUiZView()
</script>

<template>
  <span
    v-if="placement || marker"
    class="el-badge indicator"
    data-ui-indicator
    :data-placement="placement"
  >
    <slot name="host" />
    <span
      v-if="marker"
      class="el-badge__content indicator-mark"
      :class="{ 'is-dot': marker.kind === 'dot' }"
      :style="{
        '--el-badge-bg-color':
          color === 'secondary'
            ? 'var(--el-text-color-secondary)'
            : color && `var(--el-color-${color})`,
      }"
      :data-kind="marker.kind"
      aria-hidden="true"
    >
      <bdi
        v-if="marker.kind === 'count'"
        dir="ltr"
      >
        {{ marker.text }}
      </bdi>
    </span>
    <span
      v-if="label"
      :id="descriptionId"
      :hidden="Boolean(placement)"
      class="indicator-label"
    >
      {{ label }}
    </span>
  </span>
</template>

<style scoped>
  .indicator {
    --indicator-direction: 1;
    position: relative;
    display: inline-flex;
    align-items: center;
    vertical-align: middle;
  }
  .indicator-label {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  .indicator-mark {
    --indicator-inset: 0px;
    flex: none;
    pointer-events: none;
  }
  .indicator-mark[data-kind='dot'] {
    /* Move the dot into the corner far enough to meet a rounded host. */
    --indicator-inset: 12.5%;
  }
  .indicator[data-placement] > .indicator-mark {
    position: absolute;
    inset: auto;
    transform: translate(
      calc(var(--indicator-x) * var(--indicator-direction, 1)),
      var(--indicator-y)
    );
  }
  .indicator:dir(rtl) {
    --indicator-direction: -1;
  }
  .indicator[data-placement^='top-'] > .indicator-mark {
    inset-block-start: var(--indicator-inset);
    --indicator-y: -50%;
  }
  .indicator[data-placement^='bottom-'] > .indicator-mark {
    inset-block-end: var(--indicator-inset);
    --indicator-y: 50%;
  }
  .indicator[data-placement$='-start'] > .indicator-mark {
    inset-inline-start: var(--indicator-inset);
    --indicator-x: -50%;
  }
  .indicator[data-placement$='-end'] > .indicator-mark {
    inset-inline-end: var(--indicator-inset);
    --indicator-x: 50%;
  }
  .indicator-mark {
    box-sizing: border-box;
    min-inline-size: var(--el-badge-size);
    line-height: 1;
  }
  .indicator-mark[data-kind='dot'] {
    min-inline-size: 0;
    border: 0;
  }
  .indicator[data-placement] > .indicator-mark {
    box-shadow: 0 0 0 1px var(--el-bg-color);
  }
</style>
