# Typography and fonts

## Native font stack

Import `@uninterface/backend/font.css` before `@uninterface/backend/style.css`
for the recommended setup. This selects installed fonts without adding font
assets or requests. The Element Plus theme stack starts with Helvetica Neue and Helvetica, followed by PingFang SC, Hiragino Sans GB, Microsoft YaHei (including its localized name), Arial and sans-serif. The adapter applies that stack to document text as well as controls.

For Simplified Chinese (`zh-Hans`, `zh-CN`, `zh-SG`), PingFang SC, Hiragino
Sans GB and Microsoft YaHei keep their priority over installed Noto Sans CJK SC.
Explicit Traditional Chinese, Hong Kong, Japanese and Korean tags put Noto
Sans CJK TC, HK, JP or KR ahead of the toolkit’s Simplified Chinese candidates.
Use the content `lang`, including on teleported surfaces whose language differs
from the document. The browser continues down the stack when a face is unavailable.

Set `--uninterface-font-family` to supply the application's full font priority
list. It takes precedence over the selected preset and can be scoped by language.

## Default font set

For the optional web font set, import `@uninterface/backend/font-cdn.css` for
CDN delivery or `@uninterface/backend/font-bundled.css` for local assets. If
upgrading an application that used `font.css` to load web fonts, switch that
import to `font-cdn.css` to keep CDN delivery.

Element Plus’s supplied set uses **Inter Variable** with Noto Sans SC/TC fallbacks.

## Licenses and versions

- [inter license](font-licenses/inter.txt): `@fontsource-variable/inter` 5.3.0, SIL Open Font License 1.1.
- [noto-sans-sc license](font-licenses/noto-sans-sc.txt): `@fontsource-variable/noto-sans-sc` 5.3.1, SIL Open Font License 1.1.
- [noto-sans-tc license](font-licenses/noto-sans-tc.txt): `@fontsource-variable/noto-sans-tc` 5.3.1, SIL Open Font License 1.1.

<a id="setup-select-fonts-then-load-backend-styles"></a>
<a id="network-delivery"></a>
<a id="bundled-delivery"></a>
<a id="system-or-application-owned-fonts"></a>
<a id="language-weights-and-loading"></a>
<a id="verification-and-responsibility"></a>

## Font setup

See `docs/guides/typography.md` in the installed Core package for font
imports, network and bundled delivery, CSP, and application-owned fonts.
