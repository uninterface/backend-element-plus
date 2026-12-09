<a id="verification"></a>

# Presentation strategies

Use `docs/guides/strategies.md` in the installed Core package for shared values, agreement
and scope.

## Control size

Editors and buttons use small for −2 and −1, default for 0, and large for 1 and 2.
ElFormItem’s native size reaches the editor and label. An ElTag without an agreed size can
inherit native form or global size.

## Field presentation

ElFormItem maps above to top, beside-far to left and beside-near to right. Unqualified
beside follows the native Form’s alignment and otherwise uses beside-near. Floating falls
back to ordinary placement. Required annotations follow `require-asterisk-position`, which
defaults to prefix. Omitted feedback respects native `show-message`. Explicit `show`
restores a visible treatment. Below feedback preserves the native inline-message modifier.
Help can coexist with errors and tooltip feedback uses ElTooltip.

### Checkable-control labels

Control-aligned feedback starts at the native control area. Flushed descriptions align with
native label text.

## Layout density

Element Plus peer spacing is independent of native component size and content inset tokens.
See `docs/guides/layout-density.md` in Core for application composition.

<a id="hierarchy"></a>

## Card presentation

See [native card treatment](presentation.md#cards-and-hierarchy) and Core’s
`docs/guides/cards.md` for hierarchy and customization.

## Button width

Full-width actions stretch the native ElButton and its host.

## Docked drawer motion

See the [native drawer guide](floating-panels.md#drawer-boundary-and-depth) and Core’s
`docs/guides/floating-panels.md`.
