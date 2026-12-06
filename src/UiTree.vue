<script setup lang="ts" generic="T">
  import { uiNativeAttributes } from '@uninterface/uninterface/backend'
  import {
    useUiTreeView,
    useUiZView,
    type UiTreeViewBinding,
    type UiTreeViewSlots,
    type UiTreeViewNode,
  } from '@uninterface/uninterface/backend'
  import { ElTree, type TreeNodeData } from 'element-plus'
  import { computed, nextTick, ref, watchEffect } from 'vue'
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
  const items = computed(() => convert(props.binding.nodes))
  const checked = computed(() => {
    const keys: string[] = []
    function visit(entries: readonly UiTreeViewNode<T>[]) {
      for (const entry of entries) {
        if (entry.context.selected) keys.push(nativeKey(entry.context.key))
        visit(entry.children)
      }
    }
    visit(props.binding.nodes)
    return keys
  })
  function syncSelection(tree: InstanceType<typeof ElTree>) {
    if (props.binding.selection === 'single') {
      tree.setCurrentKey(checked.value[0] ?? null, false)
      return
    }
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
      class="ui-tree-empty"
    >
      <slot name="empty" />
    </div>
    <div
      v-for="status in feedback"
      :key="status.key ?? ''"
      class="ui-tree-status"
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
      :highlight-current="binding.selection === 'single'"
      :show-checkbox="binding.selection === 'multiple'"
      @node-expand="(data) => expand(data, true)"
      @node-collapse="(data) => expand(data, false)"
      @node-click="(data) => handleAction(data, binding.activate)"
      @check="(data) => handleAction(data, binding.choose)"
    >
      <template #default="{ data }">
        <template v-if="data.node">
          <span
            :data-ui-tree-key="data.node.context.key"
            class="ui-tree-content"
          >
            <span
              v-if="$slots.icon"
              aria-hidden="true"
              class="ui-tree-icon"
            >
              <slot
                name="icon"
                :item="data.node.item"
                :context="data.node.context"
              />
            </span>
            <span class="ui-tree-label">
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
              class="ui-tree-end"
            >
              <slot
                name="end"
                :item="data.node.item"
                :context="data.node.context"
              />
            </span>
          </span>
        </template>
      </template>
      <template #empty><span /></template>
    </ElTree>
  </div>
</template>
