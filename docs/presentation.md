# Element Plus presentation and native integration

[Application setup](setup.md) · [Customization](customization.md) · [Documentation
index](README.md)

<a id="color-mode"></a>

## Document baseline

The stylesheet includes the full Element Plus component CSS and compiled document reset.
Text controls and teleported popups inherit document typography. Body margins are left to
the application. [Reset attribution](../THIRD-PARTY-NOTICES.md)

See [native HTML](native-html.md), [font delivery](typography.md), and [color
mode](setup.md#color-mode) for document-wide effects.

### Native text presentation

Text uses `--el-font-size-*`. Muted text uses `--el-text-color-regular`.

<a id="content-wrapping-in-narrow-regions"></a>

### Content insets

Ordinary insets use `--el-main-padding` and spacious insets use
`--element-content-padding-spacious`. Both accept CSS padding shorthand.
See the [paired override example](customization.md#content-insets) and Core’s
`docs/guides/layout-framing.md#horizontal-text-wrapping`.

<a id="feature-mapping"></a>
<a id="presentation-policies"></a>
<a id="field-spacing-in-layouts"></a>
<a id="checkboxes-radio-choices-and-switches"></a>
<a id="text-editing-modes"></a>

## Fields and controls

Fields use ElFormItem. Help and below-field errors can coexist. Direct children of forms and
layouts use the container’s spacing. Set `--el-form-item-margin-bottom` on the form to
override its gap. The native Form controls required-marker placement, with a prefix by
default.

See [strategy support](strategies.md#field-presentation) for selectable field and label
treatments, and [native editors and files](reviewed-components.md) for temporal and file
input behavior.

<a id="button-presentation-preferences"></a>
<a id="neutral-buttons"></a>
<a id="button-announcement-containment"></a>

### Buttons

`UiButtonGroup` uses ElButtonGroup with mirrored horizontal edges for RTL. Supply a localized `aria-label` for the group. Its buttons keep independent focus, loading and activation. Both orientations support mixed actions and toggles. The group owns button widths and scrolls locally if its contents exceed the available width.

`UiToggleButton` uses ElButton with a default resting surface and a semantic type plus `.is-active` when pressed. A separate keyboard focus ring remains visible. This preserves button semantics and keyboard activation without a checkbox field. Read-only indicators keep their state visible and skip Tab navigation.

On icon-only actions and toggles, the native ElButton loading icon replaces the
artwork while preserving the button’s dimensions and alignment with adjacent content.

Filled uses native type styling, soft uses native plain, and outline has a transparent
resting background. Neutral uses default ElButton styling with semantic interaction colors.
Secondary and info both map to native info. See [notice
actions](selection-feedback-panels.md#notice-action-alignment) for that component’s
text-button treatment.

<a id="input-styled-controls"></a>

### Shared input frames

Frames use the ElInput surface and size tokens. The number editor follows the centered Input
Number treatment and keeps the localized text draft.

[Native theme setup](customization.md)

## Cards and hierarchy

Cards use ElCard’s native shadow modes. Colored regions use semantic palette variables. The
footer retains native separator width and color. Muted footer text uses
`--el-text-color-secondary` and `--el-font-size-small`.

See `docs/guides/cards.md` in Core for the portable card profile.

<a id="layout-separators"></a>
<a id="region-framing"></a>
<a id="compound-control-baseline-alignment"></a>
<a id="avatars"></a>

## Layout and navigation

Region dividers use `--el-border-color-darker` at Start–Main and `--el-border-color` at
Main–End. Raised edges use `--el-box-shadow-light` and CSS size container queries.

See `docs/guides/layout-framing.md` and `docs/guides/field-alignment.md` in the Core package
for region behavior and baseline alignment.

<a id="vertical-navbar-adaptation"></a>
<a id="context-menu-viewport-changes"></a>

### Navigation

Command branches and horizontal navigation open on click. Each command popup sizes to
its content, up to the viewport width minus 16px. On narrow screens, a submenu can
open above or below its trigger or overlap its parent. Horizontal navigation leaves
native ellipsis disabled. Native submenu collision handling provides limited mirroring in
RTL. See [navigation](navigation.md) for mode-specific behavior.

<a id="context-menu-host-focus"></a>
<a id="reusable-focus-presentation"></a>

### Focus

Keyboard navigation can land on a disabled popup command or submenu. An inset
outline marks focus while the text stays muted. In forced colors the outline uses
the system highlight color. Enter and Space leave disabled commands inactive.

For a theme outline on custom targets and context-menu hosts, see
`docs/api/functions/useUiFocusPresentation.md` in the Core package. See [tabs and
collapsibles](selection-feedback-panels.md#tabs-and-collapsibles) for focus in revealed
content.

<a id="inline-table-alignment"></a>
<a id="native-arrows-in-composed-pickers-and-suggestions"></a>
<a id="infinite-table-continuation"></a>
<a id="infinite-continuation-content"></a>
<a id="progress-bars"></a>
<a id="inline-trees"></a>

## Other component defaults

A field directly in a table cell uses table insets. ElSelect uses the toolkit locale for
loading text and announcements, including an enclosing ElConfigProvider’s locale. Escape
closes an expanded picker first; from a collapsed picker it can reach the enclosing overlay.
Switch thumb travel follows logical direction.

Calendar and suggestion popups show the native Popover arrow. Command and navigation
submenus are arrowless. See [popup arrows](customization.md#calendar-suggestion-and-submenu-arrows)
and [table hydration limits](collections.md#server-rendering-and-hydration).
The tree ignores the native `draggable` attribute.

[Native continuation](collections.md#continuation-status) · [Progress](progress.md)

<a id="pinned-integration-details"></a>

## Verification and limits

Use the [native comparison fixture](examples/NativeReference.vue) with your application when
checking focus, menu placement, narrow layouts, and contrast.
The [testing guide](testing.md#run-the-backends-native-tests) has the commands.
See the [capability manifest](../capabilities.json) for declared support and
[contract adaptations](contract-adaptations.md) for additional native differences.

### Known light-mode editor contrast limitation

The default light palette falls below WCAG AA’s 4.5:1 threshold for
normal text in the following measured states.

| Presentation | Foreground / background | Measured contrast |
| --- | --- | --- |
| Active navigation | `#409eff` / `#ffffff` | 2.78:1 |
| Primary filled button | `#ffffff` / `#409eff` | 2.78:1 |
| Danger native plain (soft) button | `#f56c6c` / `#fef0f0` | 2.61:1 |
| Field helper text | `#909399` / `#ffffff` | 3.07:1 |

Load these optional overrides after the backend stylesheet to darken the
tokens involved in the measured states.

```css
:root:not(.dark) {
  --el-color-primary: #1d6db5;
  --el-color-danger: #b42323;
  --el-text-color-secondary: #606266;
}
```

These variables affect other components. Derived shades use separate CSS
variables. Verify contrast across affected workflows, interaction states,
and both modes. [Element Plus theme customization](https://element-plus.org/en-US/guide/theming.html)
