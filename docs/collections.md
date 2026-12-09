# Collection presentation

This page describes native presentation and integration limits. For supported list and table
capabilities, see the [manifest](../capabilities.json). Column geometry and creation-row
placement are in [table columns](table-columns.md).

<a id="business-summaries-and-action-variants"></a>

## Shared collection presentation

Use `docs/guides/collection-views.md` in the installed Core package for shared behavior,
and `docs/api/backend/collections.md` for the view contract.

## Pagination

The adapter uses ElPagination, standalone ElSelect and inline ElFormItem/ElInput.
Native-styled first and last controls remain available outside the numbered window. Source
availability controls their enabled state. Native clamp emissions do not start
reconciliation.

<a id="space-aware-footer-allocation"></a>

## Collection footer

The default order is info, size, paginator, jumper, following the native complete-pagination
example. Native small sizing and a pager count of five apply when the paginator gets less
than its preferred width.

## Compact jumper and validation feedback

The inline jumper uses ElFormItem and ElInput. ElTooltip keeps its native arrow and wraps
long feedback to the viewport. Below-field feedback uses the form item’s message layout.

See `docs/api/components/UiPaginatorJumper.md` in Core for the shared feedback strategy.

## Height and scrolling

For full height the native ElScrollbar viewport owns both axes. Native header pinning uses
ElTable’s auto layout. @scroll on UiTable or UiCollectionView attaches to the outer
collection surface. Full-height inner row scroll events stay on ElScrollbar. In content
height the outer surface receives horizontal scroll events when enabled.

## Empty presentation

ElEmpty supplies the native message, artwork and action layout. ElTable has a native empty
slot.

## Read failure placement

Initial and replacement failures appear in ElTable’s empty slot. Append placement in
infinite mode uses the trailing body. Other append-placement failures use ElTable’s native
append slot. See `docs/guides/lists.md` in Core for read recovery.

## Continuation status

The trailing body holds continuation before the ElTable summary. Pending and complete
messages use `--el-text-color-secondary`. See [table server
rendering](#server-rendering-and-hydration) for the client-mount requirement. See
`docs/guides/collection-views.md#infinite-continuation-content` in Core for slots and retry.

<a id="table-sort-priority"></a>

## Header sorting

ElTableColumn uses `sortable="custom"`. The adapter projects accepted multi-sort state onto
the native columns, preserving the native caret and keyboard trigger. The label can wrap
beside the caret while the caret retains its width.

## Header filtering

The native dropdown accepts option lists. Business filter editors such as a range form use
ElPopover with a compact header trigger. See `docs/guides/column-filtering.md` in Core for
setup, applied state and query ownership.

<a id="collection-header"></a>
<a id="shared-filter-editors"></a>
<a id="built-in-filter-presentations"></a>
<a id="reusable-query-panels"></a>
<a id="sort-priority-header-layout-and-badge-editors"></a>

## Collection header and query controls

The Core package’s `docs/guides/collection-header.md` and
`docs/guides/collection-panels.md` cover responsive headers and query controls.

## Header keyboard order

The resize separator follows the native sort caret in focus order, including after client
mount when the native caret is present.

<a id="direct-sort-badge-reordering"></a>
<a id="criterion-badge-height"></a>

## Criterion badges

Criterion tags retain the native tag size and can grow for wrapped labels. See Core’s
`docs/api/backend/collection-presentation.md#useuicollectionbadgereorder` for the reorder
contract.

## Card-grid width preferences

Cards use a 20rem preferred minimum and a 25rem maximum by default. To change those defaults
with application CSS, set `--ui-collection-card-default-min` and
`--ui-collection-card-default-max` on `.element-collection-cards` after the backend
stylesheet. Keep the bounds positive and ordered. See
`docs/guides/collection-views.md#card-grid-width-preferences` in Core for per-collection
options and single-column stretching.

## Summary layout and bounded scrolling

ElTable retains its native summary. The adapter aligns and merges the summary label cells
because the native footer renderer exposes no per-cell span hook.

## Server rendering and hydration

With the Element Plus backend, `UiTable` and `UiCollectionView` in table
mode omit column headers, record cells and editors, summary values, and the table’s
accessible name from the initial server HTML. The browser creates this content after
mounting.

If your SSR application can defer table content until JavaScript runs, use a client-only
boundary. Render the same placeholder on the server and during initial hydration, then mount
the table view in the browser. Keep the business control outside the view boundary. Your
application supplies the placeholder.

<a id="editable-collection-focus"></a>

See Core’s `docs/guides/collection-editors.md` for editable collection focus.
