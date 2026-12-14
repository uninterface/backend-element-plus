# Element Plus contract adaptations

Use [presentation](presentation.md) for adapter defaults and limitations. The installed
Core package’s `docs/api/backend/README.md` describes the shared adapter contracts.

<a id="native-size-and-field-label-support"></a>

## Fields, controls and strategies

See [strategy support](strategies.md) for native sizing and labels, [segmented
selection](segmented-selection.md) for its field treatment, and [native
editors](reviewed-components.md) for file and temporal differences.

For text inputs, native input and change listeners attach to the actual input or textarea.
This preserves DOM event payloads under ElInput.

## Collections and navigation

[Collections](collections.md) covers native pagination, scrolling and table hydration.
[Navigation](navigation.md) describes the available native menu treatments.

<a id="collapsible-color"></a>
<a id="notice-variants"></a>
<a id="multiple-selection"></a>
<a id="floating-feedback-integration"></a>

## Feedback, surfaces and stacking

The native popup and input identity patches are installed through the required [Vite
hook](setup.md#configure-vite).

See [selection, feedback and panels](selection-feedback-panels.md) for multi-select,
collapsibles, notices, toasts and notifications.

<a id="icons-and-default-appearance"></a>
<a id="default-font-families"></a>

## Temporal and locale adaptation

Use [editor and file presentation](reviewed-components.md) and [application
setup](setup.md#localization-and-icons) for native locale and icon integration. See
[typography](typography.md#default-font-set) for the supplied fonts.

<a id="upload-allocation"></a>
<a id="upload-integration"></a>

## Support and native defaults

Check the [capability manifest](../capabilities.json) for declared support and [upload
allocation](reviewed-components.md#upload-size-checks) for the package’s size requirements.

## Checkable label and description alignment

Element Plus uses native checkable controls with a description column aligned under the
first label line. See [checkable field strategies](strategies.md#checkable-control-labels).

## Linear layout sizing

This adapter declares `layout.division.v2` and retains v1. Use a matching Core
package with the `layoutGridTracks` backend helper. Horizontal scroll rows
protect the intrinsic minimum of actions while letting messages wrap. Choose
`preferred` when preserving intrinsic width takes priority over fitting the row.
Allow scrolling if it overflows. Vertical intrinsic tracks keep their height.
See the installed Core package's `docs/api/components/UiLayout.md` for the
allocation rules and the keyed control example in `docs/guides/responsive-layouts.md`.
