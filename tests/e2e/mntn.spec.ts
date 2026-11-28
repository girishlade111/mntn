import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('MNTN Landing Page Functional, Accessibility & Performance Suite', () => {
  test('renders without console/network errors and loads all fonts and images', async ({ page }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    const failedResponses: string[] = [];

    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => pageErrors.push(err.message));
    page.on('response', (res) => {
      if (res.status() >= 400) failedResponses.push(`${res.status()} ${res.url()}`);
    });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });

    await page.evaluate(async () => {
      await document.fonts.ready;
      for (const img of Array.from(document.images)) {
        img.loading = 'eager';
      }
      await Promise.all(
        Array.from(document.images).map((img) =>
          img.complete
            ? img.decode().catch(() => {})
            : new Promise((r) => {
                img.addEventListener('load', r, { once: true });
                img.addEventListener('error', r, { once: true });
              })
        )
      );
    });

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
    expect(failedResponses).toEqual([]);

    const imageCount = await page.locator('img').count();
    expect(imageCount).toBe(6);

    const allLoaded = await page.evaluate(() =>
      Array.from(document.images).every((img) => img.complete && img.naturalWidth > 0)
    );
    expect(allLoaded).toBe(true);

    const loadedFonts = await page.evaluate(() =>
      Array.from(document.fonts)
        .filter((f) => f.status === 'loaded')
        .map((f) => `${f.family}:${f.weight}`)
    );
    expect(loadedFonts).toContain('Serif Display:600');
    expect(loadedFonts).toContain('Sans Serif:500');
    expect(loadedFonts).toContain('Sans Serif:700');
    expect(loadedFonts).toContain('Sans Serif:800');
  });

  test('verifies semantic landmarks, headings, navigation, and footer links', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    await expect(page).toHaveTitle('MNTN | Landing Page');
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('h1')).toContainText('Be prepared for the Mountains and beyond!');
    await expect(page.locator('h2')).toHaveCount(3);
    await expect(page.locator('header nav a')).toHaveCount(3);
    await expect(page.locator('footer .footer-link')).toHaveCount(8);
    await expect(page.locator('footer .copyright')).toContainText('Copyright 2020 MNTN, Inc.');
    await expect(page.locator('footer a.author')).toHaveAttribute('href', 'http://krystonschwarze.com');

    // Scroll down link activates and scrolls to #Content
    await page.click('a[data-scroll-down]');
    await page.waitForTimeout(700);
    const scrollAfterClick = await page.evaluate(() => window.scrollY);
    expect(scrollAfterClick).toBeGreaterThan(700);
  });

  test('verifies parallax forward, reverse, and resize synchronization', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    const getState = () =>
      page.evaluate(() => {
        const read = (sel: string) => {
          const el = document.querySelector(sel) as HTMLElement;
          const cs = getComputedStyle(el);
          return { transform: cs.transform, opacity: Number(cs.opacity) };
        };
        return {
          scrollY: window.scrollY,
          hg: read('.hg'),
          mg: read('.mg'),
          vg: read('.vg'),
          hero: read('.content-wrapper.hero')
        };
      });

    const initial = await getState();
    expect(initial.hero.opacity).toBe(1);

    await page.evaluate(() => window.scrollTo({ top: 750, behavior: 'instant' }));
    await page.waitForTimeout(600);
    const scrolled = await getState();
    expect(scrolled.hero.opacity).toBeCloseTo(0, 2);
    expect(scrolled.hg.transform).not.toBe('none');
    expect(scrolled.mg.transform).not.toBe('none');
    expect(scrolled.vg.transform).not.toBe('none');

    // Reverse scroll back to 0 and wait for rAF smoothing to settle
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await expect
      .poll(async () => (await getState()).hg.transform, { timeout: 2000 })
      .toBe('matrix(1, 0, 0, 1, 0, 0)');
    const reversed = await getState();
    expect(reversed.hero.opacity).toBe(1);

    // Resize preserves synchronization
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.waitForTimeout(150);
    const resized = await getState();
    expect(resized.hero.opacity).toBe(1);
  });

  test('respects prefers-reduced-motion: reduce', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    await page.evaluate(() => window.scrollTo({ top: 500, behavior: 'instant' }));
    await page.waitForTimeout(250);

    const state = await page.evaluate(() => {
      const hero = getComputedStyle(document.querySelector('.content-wrapper.hero')!);
      const hg = getComputedStyle(document.querySelector('.hg')!);
      return {
        heroTransform: hero.transform,
        heroOpacity: hero.opacity,
        hgTransform: hg.transform
      };
    });
    expect(state.heroTransform).toBe('none');
    expect(state.heroOpacity).toBe('1');
    expect(state.hgTransform).toBe('none');
  });

  test('has no horizontal overflow across desktop, tablet, and mobile viewports', async ({ page }) => {
    const viewports = [
      { width: 1920, height: 1080 },
      { width: 1440, height: 900 },
      { width: 1280, height: 800 },
      { width: 768, height: 1024 },
      { width: 390, height: 844 },
      { width: 320, height: 700 }
    ];
    await page.goto('/');
    for (const vp of viewports) {
      await page.setViewportSize(vp);
      await page.waitForTimeout(100);
      const overflow = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth
      }));
      expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.innerWidth);
    }
  });

  test('passes axe-core accessibility audit and keyboard focus traversal', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    expect(results.violations).toEqual([]);

    // Keyboard tab reaches skip link and primary nav
    await page.keyboard.press('Tab');
    const firstFocused = await page.evaluate(() => document.activeElement?.className);
    expect(firstFocused).toContain('skip-link');
  });

  test('measures laboratory LCP and CLS within targets', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.addInitScript(() => {
      (window as unknown as Record<string, number>).__cls = 0;
      (window as unknown as Record<string, number>).__lcp = 0;
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries() as Array<PerformanceEntry & { hadRecentInput?: boolean; value?: number }>) {
          if (!entry.hadRecentInput && entry.value) {
            (window as unknown as Record<string, number>).__cls += entry.value;
          }
        }
      }).observe({ type: 'layout-shift', buffered: true });
      new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const last = entries[entries.length - 1];
        if (last) (window as unknown as Record<string, number>).__lcp = last.startTime;
      }).observe({ type: 'largest-contentful-paint', buffered: true });
    });

    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(400);

    const perf = await page.evaluate(() => ({
      cls: (window as unknown as Record<string, number>).__cls,
      lcpMs: (window as unknown as Record<string, number>).__lcp
    }));
    expect(perf.cls).toBeLessThanOrEqual(0.1);
    expect(perf.lcpMs).toBeLessThan(2500);
    console.log('Measured lab performance:', JSON.stringify(perf));
  });
});
