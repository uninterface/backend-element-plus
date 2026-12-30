# Uninterface Element Plus backend

This adapter supplies Element Plus widgets and its compiled document reset. The [required
Vite hook](docs/setup.md#configure-vite) configures native field and popup integration.

## Start here

[Application setup](docs/setup.md) covers the installation alias and toolkit configuration.
Use the [documentation index](docs/README.md) to find the adapter guides.

## Presentation defaults

See [native presentation](docs/presentation.md) and [strategy support](docs/strategies.md)
for this adapter’s defaults.

## Document styles and theme

See [native HTML](docs/native-html.md) for document-wide effects,
[typography](docs/typography.md) for the supplied font set, and
[customization](docs/customization.md) for theme inputs.

## Limits and compatibility

Check the [capability manifest](capabilities.json) against your application requirements.
See the [light-mode contrast
limits](docs/presentation.md#known-light-mode-editor-contrast-limitation) and [table
hydration limit](docs/collections.md#server-rendering-and-hydration).

## License

Uninterface source is available under the [MIT License](LICENSE).

## Tabs and workspace documents

This backend uses ElTabs and ElTabPane with browser scrolling on horizontal tracks for `tabs.v1`.
This backend also declares `tabs.v2`. Require both versions for automatic
activation, programmatic focus, focus observation, a picker, closure or
application-defined menus. Set
`presentation="picker"` on `UiTabs` for a native single-choice selector. Supply localized text in each declaration’s `aria-label`
or each provider descriptor’s `label`. Picker options use plain text and
the browser controls the popup. The active content is a named region.

With `tabs.v2`, a closing provider gives each eligible tab an ElButton
for direct closure. Delete acts on the focused tab. The picker close button
acts on the confirmed selection.

For a menu, supply a `context-menu` function returning
ordered `{ key, label, disabled? }` entries for each tab key and a localized
`actions-label`. Handle `context-action` with the tab and command keys.
Right-click, touch and hold, or use Shift+F10 on a tab to target it without
selecting it. The picker ellipsis targets the active tab. Only application
entries appear. An empty list omits the menu for that tab. Direct closure
works independently. Escape returns focus to the trigger.
