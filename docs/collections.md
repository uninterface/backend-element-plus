# Collection presentation

This page describes native presentation and integration limits. For supported list and table
capabilities, see the [manifest](../capabilities.json). Column geometry and creation-row
placement are in [table columns](table-columns.md).

This adapter provides `list.view.v3`, `table.view.v3` and `collection.view.v3`.
Flat lists, tables and cards default to checkboxes for Single selection.
Use `single-selection-indicator="radio"` to retain the choice on a repeat
press. A separate Single table selection column has a visually hidden
heading. Only Multiple offers a bulk checkbox.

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

The Element Plus backend does not support server rendering of table content for
`UiTable` or `UiCollectionView` in table mode. Native `ElTableColumn` components
register their columns when they mount in the browser. The initial server HTML
omits column headers, record cells and editors, summary values, and the table’s
accessible name. The browser creates the content and applies the name after mounting.

If your SSR application can defer table content until JavaScript runs, use a client-only
boundary. Render the same placeholder on the server and during initial hydration, then mount
the table view in the browser. Keep the business control outside the view boundary. Your
application supplies the placeholder.

<a id="editable-collection-focus"></a>

See Core’s `docs/guides/collection-editors.md` for editable collection focus.

## Hierarchical collections

Use a Core tree binding with `UiTree`, `UiTreeTable` or `UiTreeCollectionView`.
This adapter provides `tree.inline.v2`, `tree.table.v1` and `tree.collection.v1`.
A tree table renders Core's visible rows in a table with a disclosure button
in the hierarchy cell. Tab reaches controls in document order. On the inline
tree use the arrow keys to browse, Space to select and Enter to invoke the
label. A separate disclosure remains available when the label activates a
business action. Use the actions slot for interactive commands.

ElTree rows grow to contain descriptions and editors. ElTable keeps the
leading selection column. The hierarchy cell uses the table's ArrowRight
and Loading icons even when another data column comes first. Core supplies
the visible sequence so an empty or failed lazy read can still be retried
without a second child cache.

Single selection uses ElRadio in ElTree and ElTable. The tree item keeps
keyboard focus and exposes its selected state.
Use `single-selection-indicator="checkbox"` to allow clearing a single
choice by pressing it again. Flat lists and tables default to checkboxes.

Expansion, loading and selection follow the shared control. Supply one
hierarchy column, or designate a hierarchy field in the collection view.
The collection view falls back to its title field. The other layouts are
`tree`, `tree-inline`, `tree-popover` and `tree-modal`. A change of layout
can unmount an editor. Keep drafts in the business component by record key.
Tree pagination is outside this API. For flat cursor pages the existing
paginator borrows the routes computed by Core's `list.control.v2`.

## Manual ordering and sort priority

This adapter provides `collection.reorder.v1`. It attaches the same six-dot grip to list items, card and file entries, table rows, vertical sort rules and the ElTree node content. In trees and tree tables, the node label beside the grip also starts a drag. The optional move menu uses this adapter’s button and menu controls. Set `menu: true` to group it with row actions. For files, use `move-menu`. An accent line previews an insertion gap. A tinted node denotes a transfer into that parent. ElTree’s native draggable mutation is disabled so the application can reject a transfer before the order changes.

Manual ordering is off by default. Set `reorder` on the collection and supply the application’s move policy. File sequences use `v-model:files` and a mode. A multi-sort panel includes the grip and move menu when two or more criteria are active. See `docs/guides/collection-reordering.md` in Core for keyboard commands, touch gestures and source requirements.

## Return to the same record

This adapter provides `collection.reading-position.v1` for connected
lists, tables and cards. Use a bounded, full-height collection for
automatic vertical recovery. With a Core version providing
`control.restoration.v1`, pass the owner's keyed connector to the list
factory. Keep the same binding across table and card presentations.
Test Back with enough rows to scroll, including a missing record and a
narrow layout. Scroll with the wheel or PageDown during lookup and
loading. If the list has a lifetime, deactivate it before the reply.
Try Back with a Vue `KeepAlive` table and with a newly mounted view.
Let the lifetime and view return in each order. Once both are active
and rows are measurable, check the visible key and offset below the
header, including after another remount. A reset to the top must never
replace the saved position. New input stops correction. Recovery leaves
focus alone and needs no read for an already accepted window. A later
explicit replay can use a saved position again. For cached visits report
successful router pushes to the history adapter subscription. Window
scroll remains with the router.

## Record context menus

This adapter supports `collection.context-menu.v1` with `menu.v2`.
In a list, table, card view, tree or tree table, render a popup `UiMenu`
in `#contextMenu` with an entry control and a record-specific accessible
name. Omit its host. The ElButton and menu surface provide the visible
More action and the same commands on right-click, Shift+F10, the Context
Menu key and touch and hold on passive content. Use a synchronous `v-if`
to omit the menu. Opening loads idle entries and leaves selection intact.
The optional `fieldKey` identifies a declared field. More opens record
commands. A condition that excludes a particular field consumes that
request without loading. Other fields and More remain available. To
suppress an otherwise empty card footer, put the condition on the direct
slot content. Native controls and nested menus keep their own interaction.

On a draggable item or tree label, hold and release to open the menu.
Moving after the hold starts a drag. On a menu-only target the menu
opens during the hold and stays open on release. In both cases, Escape
or replacing the target can interrupt the press even before the hold
begins. Lifting after that interruption leaves the record untouched.
A new tap works immediately. Touch behavior also depends on platform
text selection and system gestures.

With `#contextMenu`, leave `reorder.menu` off. Adding a second menu
after mounting reports a configuration error and keeps the existing
menu choice. To offer moves in your own menu, include entries from
`moveCommands.entries` and forward chosen move keys to
`moveCommands.activate`. Use the same commands in record actions
when a record omits its menu.
