import { test, expect } from '@playwright/test'
import { createUiTest } from '@uninterface/testing/playwright'
import type { Locator, Page } from '@playwright/test'
import { uiTestAdapter } from './index'
import type { mount as mountProgress } from './fixtures/progress-bar'
import type { mount as mountSurfaces } from './fixtures/disabled-surfaces'
import { build } from './fixture-build.mjs'
import { createBrowserFixture } from '@uninterface/testing/fixture-build'
import type { send } from './fixtures/feedback-actions'

const openProgress = createBrowserFixture(
  build,
  new URL('./fixtures/progress-bar.ts', import.meta.url),
)
const openSurfaces = createBrowserFixture(
  build,
  new URL('./fixtures/disabled-surfaces.ts', import.meta.url),
)
const openFeedback = createBrowserFixture(
  build,
  new URL('./fixtures/feedback-actions.ts', import.meta.url),
)
const openContentInsets = createBrowserFixture(
  build,
  new URL('./fixtures/content-insets.ts', import.meta.url),
)
const openBadges = createBrowserFixture(
  build,
  new URL('./fixtures/badge-sizes.ts', import.meta.url),
)

type ProgressPage = Window & {
  Fixture: { mount: typeof mountProgress }
  fixture: Awaited<ReturnType<typeof mountProgress>>
}
type SurfacesPage = Window & {
  Fixture: { mount: typeof mountSurfaces }
  fixture: Awaited<ReturnType<typeof mountSurfaces>>
}

function badgeGeometry(badge: Locator) {
  return badge.evaluate((node) => {
    const { height, width } = node.getBoundingClientRect()
    const { paddingInlineStart } = getComputedStyle(node)
    return { height, width, paddingInlineStart }
  })
}

test('badge size follows the strategy while preserving caller data attributes', async ({
  page,
}) => {
  await openBadges(page)
  const reference = page.getByTestId('reference')
  const authored = page.getByTestId('authored')
  await expect(authored).toHaveAttribute('data-badge-size', 'small')
  const ordinary = await badgeGeometry(reference)
  expect(await badgeGeometry(authored)).toEqual(ordinary)

  await page.getByRole('button', { name: 'Use large' }).click()
  const large = await badgeGeometry(reference)
  expect(large.height).toBeGreaterThan(ordinary.height)
  expect(await badgeGeometry(authored)).toEqual(large)
  await expect(authored).toHaveAttribute('data-badge-size', 'small')

  await page.getByRole('button', { name: 'Use configured size' }).click()
  expect(await badgeGeometry(authored)).toEqual(ordinary)
  await expect(authored).toHaveAttribute('data-badge-size', 'small')
})

for (const size of ['small', 'large']) {
  test(`badge keeps the configured ${size} size when the field strategy is blocked`, async ({
    page,
  }) => {
    await openBadges(page, { size })
    const ordinaryField = page.getByTestId('ordinary-field')
    const sizedField = page.getByTestId('strategy-sized-field')
    await expect(ordinaryField).toHaveText('Waiting')
    const configured = await badgeGeometry(ordinaryField)
    const zero = await badgeGeometry(page.getByTestId('explicit-zero'))
    expect(configured.paddingInlineStart).not.toBe(zero.paddingInlineStart)
    expect(await badgeGeometry(sizedField)).toEqual(configured)
  })
}

for (const [formSize, size] of [
  ['small', 'large'],
  ['large', 'small'],
] as const) {
  test(`a blocked badge keeps the native form's ${formSize} size over the global ${size} size`, async ({
    page,
  }) => {
    await openBadges(page, { formSize, size })
    const badge = page.getByTestId('native-form-badge')
    const toggle = page.getByRole('button', {
      name: 'Toggle field size strategy',
    })
    const field = page.getByTestId('native-form').locator('.el-form-item')
    const appliedSize = new RegExp(`el-form-item--${size}\\b`)
    await expect(badge).toHaveText('Waiting')
    const original = await badgeGeometry(badge)
    const global = await badgeGeometry(page.getByTestId('reference'))
    expect(original.paddingInlineStart).not.toBe(global.paddingInlineStart)

    await toggle.click()
    await expect(field).toHaveClass(appliedSize)
    expect(await badgeGeometry(badge)).toEqual(original)

    await toggle.click()
    await expect(field).not.toHaveClass(appliedSize)
    expect(await badgeGeometry(badge)).toEqual(original)
  })
}

test('spacious content supports independent theme padding shorthands', async ({
  page,
}) => {
  await openContentInsets(page)
  const ordinary = page.getByTestId('ordinary')
  const spacious = page.getByTestId('spacious')
  const region = page.getByRole('region', { name: 'Spacious scroll region' })

  await page.addStyleTag({ content: ':root { font-size: 16px; }' })
  await expect(ordinary).toHaveCSS('padding', '20px')
  await expect(spacious).toHaveCSS('padding', '28px')
  await expect(region).toHaveCSS('padding', '28px')

  await page.addStyleTag({
    content: ':root { --el-main-padding: 20px 32px; }',
  })
  await expect(ordinary).toHaveCSS('padding', '20px 32px')
  await expect(spacious).toHaveCSS('padding', '28px')
  await expect(region).toHaveCSS('padding', '28px')

  for (const [normal, larger] of [
    ['20px 32px', '28px 40px'],
    ['16px 24px 32px 40px', '24px 32px 40px 48px'],
  ]) {
    await page.addStyleTag({
      content: `:root {
        --el-main-padding: ${normal};
        --element-content-padding-spacious: ${larger};
      }`,
    })
    await expect(ordinary).toHaveCSS('padding', normal)
    await expect(spacious).toHaveCSS('padding', larger)
    await expect(region).toHaveCSS('padding', larger)
    await expect(region).toHaveCSS('height', '220px')
    await expect(region).toHaveCSS('overflow-y', 'auto')
  }
})

test('progress colors use the native semantic palette', async ({ page }) => {
  await openProgress(page)
  await page.evaluate(async () => {
    const surface = window as unknown as ProgressPage
    surface.fixture = await surface.Fixture.mount()
  })
  const ui = createUiTest(page, uiTestAdapter)
  const bar = page.locator('#standalone')
  for (const color of [
    'primary',
    'success',
    'danger',
    'warning',
    'info',
    'secondary',
  ] as const) {
    await page.evaluate(async (color) => {
      const { fixture } = window as unknown as ProgressPage
      fixture.color.value = color
      await fixture.tick()
    }, color)
    const token =
      color === 'secondary'
        ? '--el-text-color-secondary'
        : '--el-color-' + color
    const expected = await bar.evaluate(
      (root, cssColor) => {
        const sample = document.createElement('span')
        sample.style.backgroundColor = cssColor
        root.append(sample)
        const paint = getComputedStyle(sample).backgroundColor
        sample.remove()
        return paint
      },
      'var(' + token + ')',
    )
    expect(
      await ui
        .progressBar(bar)
        .fill.evaluate((node) => getComputedStyle(node).backgroundColor),
    ).toBe(expected)
  }
})

async function focusedPaint(
  page: Page,
  name: 'frame' | 'upload',
  surface: Locator,
) {
  expect(
    await page.evaluate(
      (name) => (window as unknown as SurfacesPage).fixture.focus(name),
      name,
    ),
  ).toBe(true)
  await page.evaluate(async () => {
    await (window as unknown as SurfacesPage).fixture.flush()
    for (const animation of document.getAnimations())
      if (Number.isFinite(animation.effect?.getComputedTiming().endTime))
        animation.finish()
  })
  return measureSurfacePaint(surface)
}

test('upload and input frame use coordinated native focus paint', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await openSurfaces(page)
  await page.evaluate(async () => {
    const surface = window as unknown as SurfacesPage
    surface.fixture = await surface.Fixture.mount()
  })
  const ui = createUiTest(page, uiTestAdapter)
  const frameRoot = page.locator('[data-surface=frame] [data-ui-input-frame]')
  const uploadRoot = page.locator(
    '[data-surface=upload] [data-ui-upload-region]',
  )
  const frameSurface = ui.inputFrame(frameRoot).surface
  for (const mode of ['light', 'dark'] as const)
    for (const retained of [false, true]) {
      await page.evaluate(
        async ({ mode, retained }) => {
          const { fixture } = window as unknown as SurfacesPage
          fixture.mode(mode)
          await fixture.retained(retained)
        },
        { mode, retained },
      )
      const frame = await focusedPaint(page, 'frame', frameSurface)
      const upload = await focusedPaint(
        page,
        'upload',
        (await ui.uploadRegion(uploadRoot)).surface,
      )
      expect(frame.boxShadow).toContain(upload.borderColor)
    }
})

test('native upload chooser switches its focus treatment during recovery', async ({
  page,
}) => {
  await openSurfaces(page)
  await page.evaluate(async () => {
    const surface = window as unknown as SurfacesPage
    surface.fixture = await surface.Fixture.mount()
  })
  const host = page.locator('[data-surface=upload]')
  const region = host.locator('[data-ui-upload-region]')
  const ui = createUiTest(page, uiTestAdapter)
  for (const mode of ['light', 'dark'] as const)
    for (const recovery of [false, true]) {
      await page.evaluate(
        async ({ mode, recovery }) => {
          const { fixture } = window as unknown as SurfacesPage
          fixture.mode(mode)
          await fixture.retained(false)
          if (recovery) await fixture.reject()
        },
        { mode, recovery },
      )
      const { chooser } = await ui.uploadRegion(region)
      await host.locator('[data-before]').focus()
      await page.keyboard.press('Tab')
      await expect(chooser).toBeFocused()
      if (recovery) {
        await expect(chooser).toHaveCSS('outline-style', 'solid')
        await expect(chooser).toHaveClass(/el-button/)
      } else {
        await expect(chooser).toHaveCSS('outline-style', 'none')
        await expect(region).toHaveAttribute('data-upload-phase', 'ready')
        expect(
          await region.evaluate((node) => node.matches(':focus-within')),
        ).toBe(true)
      }
      await page.emulateMedia({ forcedColors: 'active' })
      await expect(recovery ? chooser : region).toHaveCSS(
        'outline-style',
        'solid',
      )
      await page.emulateMedia({ forcedColors: 'none' })
    }
})

test('feedback footer uses its native action direction', async ({ page }) => {
  await openFeedback(page)
  for (const kind of ['toast', 'notification'] as const) {
    await page.evaluate((kind) => {
      return (
        window as unknown as { Fixture: { send: typeof send } }
      ).Fixture.send(kind)
    }, kind)
    await expect(page.locator('[data-ui-footer-actions]')).toHaveCSS(
      'flex-direction',
      'row-reverse',
    )
  }
})

/** Report actual surface paint after the fixture's normal focus transition. */
function measureSurfacePaint(surface: Locator) {
  return surface.evaluate((element) => {
    const style = getComputedStyle(element)
    return {
      tag: element.tagName,
      classes: element.className,
      backgroundColor: style.backgroundColor,
      color: style.color,
      borderColor: style.borderColor,
      opacity: style.opacity,
      outlineColor: style.outlineColor,
      outlineStyle: style.outlineStyle,
      outlineWidth: style.outlineWidth,
      outlineOffset: style.outlineOffset,
      boxShadow: style.boxShadow,
    }
  })
}
