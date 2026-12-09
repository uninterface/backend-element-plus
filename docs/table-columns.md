# Table columns

The Core package’s `docs/guides/table-columns.md` covers column declarations, resize keys,
fitting rules and content measurement. ElTableColumn uses numeric widths and native
align/header-align. The adapter supplies shared resize boundaries while ElTable retains one
auto-layout table. Reordering can recreate cell editors because native keys include column
position. Resizing and alignment preserve them. See [collection
presentation](collections.md) for the scroll target, summaries and server rendering.

<a id="selection-allocation"></a>

`docs/api/backend/collections.md#useuitablesizing` in Core describes the selection allocation.

## Creation row

The creation row mounts in the browser in the trailing table body before the summary. It
shares record column widths. Native row dividers separate it from records and the summary
cells own their top border. See [table hydration
limits](collections.md#server-rendering-and-hydration). Core’s
`docs/api/backend/collections.md#table-creation-row-and-useuitableaddrow` describes the
shared creation action and its position relative to supporting footers.
