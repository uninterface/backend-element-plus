<script setup lang="ts">
  import {
    useUiZView,
    type UiLinkViewProps,
  } from '@uninterface/uninterface/backend'
  import { useGlobalConfig, useNamespace } from 'element-plus'
  useUiZView()

  const props = defineProps<UiLinkViewProps>()
  const ns = useNamespace('link')
  const config = useGlobalConfig('link')
  const linkType = () =>
    (props.color === 'secondary' ? 'info' : props.color) ??
    config.value?.type ??
    'default'

  // ElLink inserts a span around the default slot. Render the slot directly
  // in the anchor so it can contain flow content such as a card.
  // https://html.spec.whatwg.org/multipage/text-level-semantics.html#the-a-element
</script>
<template>
  <a
    :href="href"
    :aria-current="current ? 'page' : undefined"
    :aria-disabled="disabled || undefined"
    :tabindex="disabled ? 0 : undefined"
    :class="
      unstyled
        ? 'unstyled-link'
        : [
            'styled-link',
            ns.b(),
            ns.m(linkType()),
            ns.is('disabled', disabled),
            ns.is('hover-underline', !disabled),
          ]
    "
  >
    <slot
      v-if="unstyled"
      name="icon"
    />
    <slot />
    <slot
      v-if="!unstyled"
      name="icon"
    />
  </a>
</template>

<style scoped>
  .unstyled-link {
    display: block;
    color: inherit;
    text-decoration: none;
  }
  .unstyled-link:hover,
  .unstyled-link:active {
    color: inherit;
    text-decoration: none;
  }
  :is(.styled-link, .unstyled-link):focus-visible {
    outline: 2px solid var(--el-color-primary);
    outline-offset: var(--element-contained-focus-offset, 2px);
  }
  @media (forced-colors: active) {
    :is(.styled-link, .unstyled-link):focus-visible {
      outline-color: Highlight;
    }
  }
  :is(.styled-link, .unstyled-link):focus-visible:has(
      [data-ui-card-link-focus-visible]
    ) {
    outline: none;
  }
  .unstyled-link[aria-disabled='true'] {
    cursor: not-allowed;
  }
</style>
