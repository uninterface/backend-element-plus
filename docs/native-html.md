# Native HTML content defaults

Core’s `docs/guides/native-html.md` defines the shared element set, wrapping and ownership.
The adapter declares `native.content.v1`.

## Setup and ownership

Load the stylesheet from [backend setup](setup.md). The document baseline applies to
ordinary content and teleported surfaces.

The existing Element document stylesheet owns heading sizes, paragraph rhythm, link colors
and thematic rules. Ranks h4–h6 retain its equal-size treatment. Their semantic ranks remain
intact. The adapter underlines content links and adds keyboard borders, highlight surfaces
and long-line wrapping using Element tokens (`--el-color-primary`, `--el-border-color`,
`--el-text-color-primary`, `--el-color-warning-light-7`).

## Customization and limits

Use the [native theme inputs](customization.md) and the [supplied font set](typography.md).

## Verification

Use the installed Core guide’s `docs/guides/native-html.md#observable-acceptance` with your
application theme.
