# Segmented selection

ElSegmented uses native block sizing with a themed border and dividers. Intrinsic segment
widths allow local scrolling. The native selection indicator, selected fill and disabled
fill remain in use.

Use `docs/guides/segmented-selection.md` in the installed Core package for composition and
keyboard behavior.

## Segment colors

UiSegmentedSelect requires `input.segmented-select.v2`, which includes
per-item colors. This backend also declares `input.segmented-select.v1`
for applications that explicitly require the earlier contract.

Set `color` on individual entry items using the same theme roles as UiButton.
Omitting `color` has the same effect as specifying `primary` in every state,
including hover and validation.

ElSegmented has a single moving indicator. The selected segment supplies
its background and disabled background tokens. Each enabled, unselected label
uses its role’s light-9 shade for the native hover background. As with buttons, secondary uses the native info
palette. The group border continues to indicate validation errors.

In forced colors, the selected label has an inset system highlight outline
inside the moving indicator's focus ring. Small horizontal segments reserve
5 px above and below each label to keep both outlines clear of the text.
This can make the row taller than the native small control. Disabled labels
use the system text color for unavailable controls and retain the outline
when selected.

<a id="ordinary-field-label-integration"></a>

## Field alignment

Each radio is anchored inside its own segment for focus reveal. The strip retains native
beside-label sizing.
