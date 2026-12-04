import { expect, test, type Locator } from '@playwright/test'
import { createBrowserFixture } from '@uninterface/testing/fixture-build'
import { build } from './fixture-build.mjs'

const openFixture = createBrowserFixture(
  build,
  new URL('./fixtures/number-input.ts', import.meta.url),
)

async function relativeBounds(target: Locator, surface: Locator) {
  const bounds = (await target.boundingBox())!
  const origin = (await surface.boundingBox())!
  return {
    x: bounds.x - origin.x,
    y: bounds.y - origin.y,
    width: bounds.width,
    height: bounds.height,
  }
}

async function expectNativeBounds(
  target: Locator,
  surface: Locator,
  native: Locator,
  nativeSurface: Locator,
) {
  const actual = await relativeBounds(target, surface)
  const reference = await relativeBounds(native, nativeSurface)
  for (const dimension of ['x', 'y', 'width', 'height'] as const)
    expect(actual[dimension], dimension).toBeCloseTo(reference[dimension], 1)
}

async function settledShadow(surface: Locator) {
  return surface.evaluate(async (node) => {
    await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()))
    await Promise.allSettled(
      node.getAnimations().map((animation) => animation.finished),
    )
    return getComputedStyle(node).boxShadow
  })
}

for (const size of ['small', 'default', 'large', 'dark at maximum']) {
  test(`Element Plus number layouts match native action and glyph placement at ${size}`, async ({
    page,
  }) => {
    const atMax = size === 'dark at maximum'
    await openFixture(
      page,
      atMax ? { size: 'default', mode: 'dark', atMax: 'true' } : { size },
    )
    if (atMax) await expect(page.locator('html')).toHaveClass(/dark/)

    for (const variant of ['stack', 'split']) {
      const section = page.getByTestId(variant)
      const surface = section.getByRole('group', { name: 'Quantity' })
      const reference = section.getByTestId('native')
      const nativeSurface = reference.locator('.el-input__wrapper')
      const nativeEditor = reference.getByRole('spinbutton')
      const editor = surface.getByRole('spinbutton')
      await expect(editor).toHaveValue('2')
      await expect(editor).toHaveCSS('text-align', 'center')
      await expectNativeBounds(surface, surface, nativeSurface, nativeSurface)
      await expectNativeBounds(editor, surface, nativeEditor, nativeSurface)

      for (const [direction, name] of [
        ['increase', 'Increase value'],
        ['decrease', 'Decrease value'],
      ]) {
        const action = surface.getByRole('button', { name })
        const native = reference.locator(`.el-input-number__${direction}`)
        const icon = action.locator('svg')
        const nativeIcon = native.locator('svg')
        if (atMax && direction === 'increase')
          await expect(action).toBeDisabled()
        await expect(icon.locator('path').first()).toHaveAttribute(
          'd',
          (await nativeIcon.locator('path').first().getAttribute('d'))!,
        )
        for (const property of ['backgroundColor', 'color'] as const) {
          await expect(action).toHaveCSS(
            property === 'backgroundColor' ? 'background-color' : 'color',
            await native.evaluate(
              (item, property) => getComputedStyle(item)[property],
              property,
            ),
          )
        }
        await expectNativeBounds(action, surface, native, nativeSurface)
        await expectNativeBounds(icon, surface, nativeIcon, nativeSurface)
      }

      await reference.locator('.el-input-number__decrease').hover()
      const nativeHover = await settledShadow(nativeSurface)
      await surface.getByRole('button', { name: 'Decrease value' }).hover()
      await expect(surface).toHaveCSS('box-shadow', nativeHover)

      await page.mouse.move(0, 0)
      await nativeEditor.focus()
      const nativeFocus = await settledShadow(nativeSurface)
      await editor.focus()
      await expect(surface).toHaveCSS('box-shadow', nativeFocus)
      await editor.blur()
    }
  })
}
