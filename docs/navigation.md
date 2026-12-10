# Navigation menus in Element Plus

ElMenu uses in-flow branches for tree mode and native poppers for flyout modes. Icon-rail
flyouts support hover and click/touch. Each floating level scrolls in its own viewport-bounded native popup.

For navigation modes, the `end` slot and current-location behavior, see
`docs/guides/navigation-menus.md` in the installed Core package.

## Native width and rail

Horizontal menus use click opening and fill the offer. Vertical modes size to content.
Native ellipsis is disabled for the recursive menu. The adapter keeps the toolkit’s
collision behavior, including incomplete RTL mirroring.

The icon rail defaults to `4.5rem` wide with `18px` icons. For Core versions
that expose the `measurements` option, see **Theme measurements** in the
corresponding Core guide index for application overrides.

## Vertical navbar

Horizontal navbars use `--el-menu-horizontal-height` as a minimum and wrap
navigation entries when the offered width is too narrow for a single row.
Side navbars stack groups and use `--el-menu-base-level-padding` on both axes. [Navbar row
sizing](customization.md#navbar-row-sizing)
