# Set up the Element Plus backend

Follow these adapter steps alongside Core’s shared application setup.

## Requirements

This adapter supplies Element Plus 2.14.7. Its build hook requires Vite `^7.3.7 || ~8.1.6 || ~8.2.4 || ^8.3.3` with a compatible `@vitejs/plugin-vue`.

## Select the backend

Install the adapter under the name `@uninterface/backend`.

```sh
npm install @uninterface/uninterface@^0.1.0 @uninterface/backend@npm:@uninterface/backend-element-plus@2.14.0
```

For other releases, select a Core version within the adapter’s peer range.
See [package build](package-build.md) for a source checkout.

For the common Vue steps, use [Core 0.1.0 Getting Started](https://github.com/uninterface/uninterface/blob/v0.1.0/docs/getting-started.md).
After installing, use the version shipped at
`node_modules/@uninterface/uninterface/docs/getting-started.md`.

## Configure Vite

Import the backend hook from the installed adapter.

```ts
import backendPlugins from '@uninterface/backend/vite'
```

Invoke `backendPlugins()` after `vue()` in the Vite `plugins` array. Set
`resolve.dedupe` to `['vue', '@uninterface/uninterface']`.

The hook applies guarded native field identity and popup integration. Leave dependency optimization enabled for Element Plus and Day.js, including when the backend is linked from a local build.

## Initialize the application

Continue at **Initialize the application** in the installed Core guide.
Use the typography imports below for this adapter.
The stylesheet includes Element Plus component styles, the compiled document reset, and opt-in `.dark` variables. It styles document typography, native content and teleported popups. The reset leaves body margins and ships as compiled CSS, so the application can use it without Sass.

Core installs the adapter’s Element Plus integration. Keep the adapter’s component imports and provider as the owners of its views.

<a id="typography-fonts-first-backend-styles-second"></a>

## Typography

Import this adapter’s native font stack before its backend stylesheet:

```ts
import '@uninterface/backend/font.css'
import '@uninterface/backend/style.css'
```

For CDN or local delivery, use an [optional web font entry](typography.md#default-font-set)
in place of `font.css`. See the [native font stack](typography.md#native-font-stack)
for the family order and application override.

## Check the assembled application

Run the example under **Use semantic components** in the installed Core getting-started
guide.

## Scope and verification

Use the [capability manifest](../capabilities.json) to check application
requirements. See [backend presentation](presentation.md) for limits and
[testing](testing.md) for backend test setup.

## Localization and icons

The adapter loads native Element Plus messages for the supported locales, including Arabic on demand. Some native strings may remain untranslated. Use the Core `backend` setup option to extend the integration for additional native locale resources.

### Common icon assets

The adapter includes Element Plus icons and its own SVGs. See the [third-party notices](../THIRD-PARTY-NOTICES.md) and [asset sources](icon-licenses/SOURCES.md). Use Core’s
`docs/guides/localization-and-icons.md` for application messages and icon
overrides.

## Color mode

The document selector is the native `light` or `dark` class. Use the
`colorMode` option in Core’s `docs/guides/color-mode.md` to manage it. For
SSR, emit the selector for the resolved initial mode before hydration.

## Server rendering and identity

Use the Core application-isolation guide for the shared SSR procedure. Emit the native tooltip host `#el-popper-container-<idPrefix>` with its Vue teleport output and empty anchors before hydration. Native input IDs use the Vue application prefix. The verified editing baseline covers text and multiline fields, checkbox, form actions, icons, locale and appearance. Open overlays and general selection remain outside that baseline. See [table SSR limits](collections.md#server-rendering-and-hydration).

## Customize presentation

See [customization](customization.md) for supported overrides and their
limits, [strategy support](strategies.md) for supported presentation
preferences, and [native HTML](native-html.md) for the document baseline.
