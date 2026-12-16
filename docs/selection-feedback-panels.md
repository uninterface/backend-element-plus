# Selection, feedback and panels

## Single-select display slots

ElSelect uses its native label slot for selected content. ElOption’s default slot presents
options. Rich rows can grow for descriptions.

## Multiple selection

ElSelect multiple uses collapsed tags and collapse-tags-tooltip. Custom selected content
appears in the tags and their collapse tooltip. The native clear affordance is
keyboard-operable. See `docs/guides/multiple-selection.md` in the installed Core package
for composition and clearing rules.

## Inline feedback and record details

Badges use native ElTag light by default. Filled, soft and outline map to dark, light and
plain. Indicators use Element badge styling on a phrasing element. Core’s
`docs/guides/feedback-and-details.md` covers badge, notice and record-detail semantics.

## Tabs and collapsibles

Tabs use ElTabs native headers, indicators and overflow. Collapsibles use ElCollapse with
its native arrow and transition. See `docs/guides/panels.md` in Core for expansion,
lifetime and focus.

## Collapsible color

Collapsible color requests retain the native ElCollapse appearance.

<a id="notice-dismissal-and-presentation"></a>

## Notice presentation

Notices use ElAlert styling on a rich-block surface. Default and soft use the native light
effect, filled uses dark, and outline uses themed borders. These effect names are
independent of application color mode. The native icon size variables are
`--el-alert-icon-size` and `--el-alert-icon-large-size`. See
`docs/guides/feedback-and-details.md#controlled-dismissal` in Core for dismissal.

### Notice action alignment

Direct text actions use native ElButton link colors and no horizontal inset. With an icon,
the actions remain aligned in the adjacent content column.

<a id="toast-and-notification-focus"></a>

## Toast and notification targets

Both targets support `feedback.floating.v2`. The viewport follows the active
managed modal in the application by default. A managed dialog or native
popover opened inside a delivery delays transfer to a newer modal for the
whole target. If the host closes first, the target and its open interaction
return together to the previous modal or page. A covering modal alone does
not pause expiry. Set `presentation: 'local'` at target creation to keep the
original overlay destination. In both modes the creating scope owns the
deliveries and their lifetime.

The adapter renders native Message and Notification components in the application’s flow.
Notifications retain side entry and fade exit, mirrored in RTL. A named native close button
and primary-color outline integrate with the managed viewport. Core’s
`docs/guides/toasts-and-notifications.md` covers delivery configuration, focus and timer
policy.

## Scrolling content and focus clearance

Modal padding moves with body content inside the scroll boundary. See
`docs/guides/scrolling-content.md` in Core for scroll ownership.

## Verification and limits

Use [backend testing](testing.md) for native checks. Verify the rendered appearance with
your application’s theme and locale.
