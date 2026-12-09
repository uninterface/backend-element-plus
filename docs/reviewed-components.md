<a id="component-presentation"></a>

# Native editor and file presentation

The installed Core package’s `docs/guides/temporal-inputs.md` and `docs/guides/files.md`
cover shared editing and upload behavior.

## Temporal editors

Scalar editors pair ElInput with native calendar or time panels behind a leading button.
Bounded date and datetime ranges use one ElDatePickerPanel. Native calendar and time
candidate selection retains toolkit presentation. One-sided ranges use a scalar editor.

## Suggestions and native controls

Suggestions use ElPopover, ElScrollbar and native autocomplete styling. The actual input
receives the combobox role through ElInput’s containerRole. Tooltips and
calendar/suggestion arrows follow [the native popup
settings](customization.md#calendar-suggestion-and-submenu-arrows).

## Concise upload states

File Clear uses Element Plus’s clear-icon treatment and CircleClose. The upload boundary
uses native ElInput wrapper tokens, with UploadFilled artwork, ElProgress and ElButton.

## Image-only preview

ElImage supplies contain/fill handling. The adapter uses a contained broken-image glyph in
place of the native error text.

<a id="upload-minimum-size-audit"></a>

## Upload size checks

The upload region needs at least 14rem inline and 10rem block. Compact / regular / large
use 10rem / 12rem / 18rem block sizes. Use Core’s files guide for placement and acceptance.

## Transfer failure and retry presentation

Transfer feedback uses the native danger foreground and native button actions. The bounded
region uses a single concise error line.

## Keyboard switch integration

Keyboard activation on the ElSwitch input is coordinated before the browser’s checkbox
default action to keep a single toggle request.
