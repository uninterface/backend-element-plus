# Floating launchers, docking and resizing

Use [application setup](setup.md). The installed Core guide `docs/guides/floating-panels.md`
covers composition, safe-area positioning, docking, and resize behavior.

## Native integration

The panel uses Element-themed surfaces. The launcher and resize tools use ElButton and a
native range input.

## Application customization

Use [native theme customization](customization.md) for the surface. The installed Core
floating-panels guide covers changing launcher clearance.

## Limits and verification

Use [native tests](testing.md) to check this adapter. Core’s floating-panels guide covers
viewport bounds and shared acceptance.

## Drawer boundary and depth

The docking frame and teleported surface use `--el-border-color-light` and
`--el-box-shadow-light`. Set those variables at the application root to reach both.
