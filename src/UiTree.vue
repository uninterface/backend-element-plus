<script setup lang="ts" generic="T">
  import { uiNativeAttributes } from '@uninterface/uninterface/backend'
  import {
    useUiTreeView,
    useUiZView,
    type UiTreeViewBinding,
    type UiTreeViewSlots,
    type UiTreeViewNode,
  } from '@uninterface/uninterface/backend'
  import { ElRadio, ElTree, type TreeNodeData } from 'element-plus'
  import { computed, markRaw, nextTick, ref, watchEffect } from 'vue'
  import { useControlSizePresentation } from './controlSize'
  defineOptions({ inheritAttrs: false })
  const props = defineProps<{ binding: UiTreeViewBinding<T> }>()
  defineSlots<UiTreeViewSlots<T>>()
  const { requestedSize } = useControlSizePresentation('UiTree')
  const {
    root,
    uid,
    attributes,
    focus,
    focusIn,
    focusOut,
    click,
    check,
    keydown,
    syncTabStops,
    statusId,
    feedback,
  } = useUiTreeView(() => props.binding)
  defineExpose({ focus })
  useUiZView()
  const native = ref<InstanceType<typeof ElTree>>()
  function treeAttributes(attrs: Record<string, unknown>) {
    const { draggable, ...forwarded } = uiNativeAttributes(attrs, 'root')
    return forwarded
  }
  interface Entry {
    id: string
    title: string
    node?: UiTreeViewNode<T>
    children?: Entry[]
  }
  const nativeKey = (key: string) => 'node:' + key
  function convert(nodes: readonly UiTreeViewNode<T>[]): Entry[] {
    return nodes.map((node) => ({
      id: nativeKey(node.context.key),
      title: node.context.label,
      node,
      children: node.context.expandable
        ? node.children.length
          ? convert(node.children)
          : [{ id: 'pending:' + node.context.key, title: '' }]
        : undefined,
    }))
  }
  // ElRadio forwards tabindex to its label. Only the tree item is a tab stop.
  const vTreeRadio = {
    mounted(label: HTMLElement) {
      const input = label.querySelector('input')
      if (input) input.tabIndex = -1
    },
  }
  const radio = computed(
    () =>
      props.binding.selection === 'single' &&
      props.binding.singleSelectionIndicator === 'radio',
  )
  // ElTree watches data deeply and rebuilds its nodes on draft edits.
  // Core replaces this projection for tree changes. Keep the adapter's
  // snapshot opaque to that watcher without marking business items raw.
  const items = computed(() => markRaw(convert(props.binding.nodes)))
  function syncSelection(tree: InstanceType<typeof ElTree>) {
    // ElTree also changes its current node on click. Only the owner sets current.
    const current = props.binding.visible.find((node) => node.context.current)
    const key = current ? nativeKey(current.context.key) : null
    if (tree.getCurrentKey() !== key) tree.setCurrentKey(key, false)
    // Keep strict native checking so the shared hierarchy owns lazy cascades.
    function apply(entries: Entry[]) {
      for (const entry of entries) {
        const context = entry.node?.context
        if (context) {
          tree
            .getNode(entry.id)
            ?.setChecked(
              context.indeterminate ? 'half' : context.selected,
              false,
            )
        }
        if (entry.children) apply(entry.children)
      }
    }
    apply(items.value)
  }
  watchEffect(() => {
    const tree = native.value
    const entries = items.value
    if (!tree) return
    void nextTick(() => {
      function apply(entries: Entry[]) {
        for (const entry of entries) {
          if (!entry.node) continue
          const node = tree!.getNode(entry.id)
          if (node && node.expanded !== entry.node.context.expanded) {
            if (entry.node.context.expanded) node.expand()
            else node.collapse()
          }
          if (entry.children) apply(entry.children)
        }
      }
      apply(entries)
      syncSelection(tree)
      // ElTree mounts the descendants on its own render after opening a node.
      void nextTick(syncTabStops)
    })
  })
  function expand(data: Entry, open: boolean) {
    if (data.node) props.binding.toggle(data.node.context.key, open)
  }
  function handleAction(data: Entry, action: (key: string) => void) {
    if (data.node) action(data.node.context.key)
    void nextTick(() => {
      if (native.value) syncSelection(native.value)
    })
  }
</script>
<template>
  <div
    ref="root"
    class="element-plus-tree"
    @focusin="focusIn"
    @focusout="focusOut"
    @keydown.capture="keydown"
    @click.capture="click"
  >
    <div
      v-if="binding.empty"
      class="element-plus-tree-empty"
    >
      <slot name="empty" />
    </div>
    <div
      v-for="status in feedback"
      :key="status.key ?? ''"
      class="element-plus-tree-status"
    >
      <slot
        name="feedback"
        :id="statusId(status.key)"
        :status="status"
      />
    </div>
    <ElTree
      ref="native"
      v-bind="{ ...treeAttributes($attrs), ...attributes }"
      :data-size="requestedSize"
      :data="items"
      :props="{
        label: 'title',
        class: (data: TreeNodeData) =>
          data.node ? '' : 'element-plus-tree-placeholder',
        disabled: (data: TreeNodeData) =>
          props.binding.readonly ||
          !data.node?.context.selectable ||
          data.node.context.disabled,
      }"
      node-key="id"
      check-strictly
      :expand-on-click-node="false"
      :check-on-click-leaf="false"
      highlight-current
      :show-checkbox="binding.selection !== 'none' && !radio"
      :style="{ '--element-tree-indent': ($attrs.indent ?? 18) + 'px' }"
      @node-expand="(data) => expand(data, true)"
      @node-collapse="(data) => expand(data, false)"
      @node-click="(data) => handleAction(data, binding.activate)"
      @check="(data) => handleAction(data, binding.choose)"
    >
      <template #default="{ data }">
        <template v-if="data.node">
          <span
            :data-ui-tree-key="data.node.context.key"
            class="element-plus-tree-content"
          >
            <ElRadio
              v-if="radio"
              v-tree-radio
              data-ui-tree-check
              aria-hidden="true"
              :value="true"
              :model-value="data.node.context.selected"
              :disabled="
                !data.node.context.selectable ||
                binding.readonly ||
                data.node.context.disabled
              "
              @mousedown.prevent
              @click.stop
              @update:model-value="check(data.node.context.key)"
            />

            <span
              v-if="$slots.icon"
              aria-hidden="true"
              class="element-plus-tree-icon"
            >
              <slot
                name="icon"
                :item="data.node.item"
                :context="data.node.context"
              />
            </span>
            <span class="element-plus-tree-line">
              <span class="element-plus-tree-label">
                <slot
                  :item="data.node.item"
                  :context="data.node.context"
                >
                  {{ data.node.context.label }}
                </slot>
              </span>
              <slot
                v-if="data.node.loading"
                name="loading"
                :id="statusId(data.node.context.key)"
              />
              <span
                v-if="$slots.end"
                :id="uid + '-end-' + encodeURIComponent(data.node.context.key)"
                class="element-plus-tree-end"
              >
                <slot
                  name="end"
                  :item="data.node.item"
                  :context="data.node.context"
                />
              </span>
              <slot
                name="actions"
                :item="data.node.item"
                :context="data.node.context"
              />
            </span>
            <slot
              name="description"
              :item="data.node.item"
              :context="data.node.context"
            />
          </span>
        </template>
      </template>
      <template #empty><span /></template>
    </ElTree>
  </div>
</template>
