# Modal presentation

This adapter requires browser `HTMLDialogElement.showModal()` support. The installed Core
package’s `docs/guides/modals.md` covers width, scrolling, focus and dismissal.
Compare your theme using the [native modal reference](examples/NativeReference.vue).

## Modal surface and action placement

The modal uses Element’s dialog typography, surface and top offset, with native dialog-fade
classes and the `el-dialog__headerbtn` close affordance. The adapter keeps the native action
gap while allowing wrapping.

<a id="shared-modal-width"></a>

See `docs/guides/modals.md#responsive-width` in Core for width options.

## Content-owned scrolling

The native body adapts Element Dialog’s document-scrolling defaults to a bounded modal body.
Header and footer stay outside the body allocation. See `docs/api/components/UiModal.md` in
Core for selecting the scroll owner.
