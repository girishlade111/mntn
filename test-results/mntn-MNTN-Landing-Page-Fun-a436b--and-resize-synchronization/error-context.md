# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: mntn.spec.ts >> MNTN Landing Page Functional, Accessibility & Performance Suite >> verifies parallax forward, reverse, and resize synchronization
- Location: tests\e2e\mntn.spec.ts:81:3

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 0
Received: 0.00100921
```

# Page snapshot

```yaml
- generic [ref=e2]:
  - link "Skip to content" [ref=e3] [cursor=pointer]:
    - /url: "#Content"
  - generic [ref=e4]:
    - region "Introduction" [ref=e5]:
      - generic [ref=e7]:
        - link "MNTN Home" [ref=e8] [cursor=pointer]:
          - /url: "#hero"
        - navigation "Primary navigation" [ref=e16]:
          - link "Equipment" [ref=e17] [cursor=pointer]:
            - /url: "#guide-02"
          - link "About us" [ref=e18] [cursor=pointer]:
            - /url: "#guide-01"
          - link "Blog" [ref=e19] [cursor=pointer]:
            - /url: "#guide-03"
        - link "Account" [ref=e21] [cursor=pointer]:
          - /url: "#footer"
      - generic [ref=e28]:
        - heading "A Hiking guide" [level=5] [ref=e31]
        - heading "Be prepared for the Mountains and beyond!" [level=1] [ref=e32]
        - link "scroll down" [ref=e33] [cursor=pointer]:
          - /url: "#Content"
    - main [ref=e38]:
      - region "What level of hiker are you?" [ref=e39]:
        - generic [ref=e40]:
          - generic [ref=e41]:
            - generic [aria-hidden]: "01"
            - heading "GEt Started" [level=5] [ref=e44]
            - heading "What level of hiker are you?" [level=2] [ref=e45]
            - paragraph [ref=e46]: Determining what level of hiker you are can be an important tool when planning future hikes. This hiking level guide will help you plan hikes according to different hike ratings set by various websites like All Trails and Modern Hiker. What type of hiker are you - novice, moderate, advanced moderate, expert, or expert backpacker?
            - link "read more" [ref=e47] [cursor=pointer]:
              - /url: "#guide-01"
          - img "Lone backpacker walking along a grassy mountain ridge toward distant alpine peaks under a clear sky" [ref=e53]
      - region "Picking the right Hiking Gear!" [ref=e54]:
        - generic [ref=e55]:
          - generic [ref=e56]:
            - generic [aria-hidden]: "02"
            - heading "Hiking Essentials" [level=5] [ref=e59]
            - heading "Picking the right Hiking Gear!" [level=2] [ref=e60]
            - paragraph [ref=e61]: The nice thing about beginning hiking is that you don’t really need any special gear, you can probably get away with things you already have.Let’s start with clothing. A typical mistake hiking beginners make is wearing jeans and regular clothes, which will get heavy and chafe wif they get sweaty or wet.
            - link "read more" [ref=e62] [cursor=pointer]:
              - /url: "#guide-02"
          - img "Rocky alpine mountain ridge surrounded by clouds and distant evergreen valleys" [ref=e68]
      - region "Understand Your Map & Timing" [ref=e69]:
        - generic [ref=e70]:
          - generic [ref=e71]:
            - generic [aria-hidden]: "03"
            - heading "where you go is the key" [level=5] [ref=e74]
            - heading "Understand Your Map & Timing" [level=2] [ref=e75]
            - paragraph [ref=e76]: To start, print out the hiking guide and map. If it’s raining, throw them in a Zip-Lock bag. Read over the guide, study the map, and have a good idea of what to expect. I like to know what my next landmark is as I hike. For example, I’ll read the guide and know that say, in a mile, I make a right turn at the junction..
            - link "read more" [ref=e77] [cursor=pointer]:
              - /url: "#guide-03"
          - img "Hand holding a black magnetic compass overlooking layered green mountain ridges and a cloudy sky" [ref=e83]
    - contentinfo [ref=e84]:
      - generic [ref=e86]:
        - generic [ref=e87]:
          - generic [ref=e88]:
            - link "MNTN Back to top" [ref=e89] [cursor=pointer]:
              - /url: "#hero"
            - generic [ref=e97]: Get out there & discover your next slope, mountain & destination!
          - generic [ref=e98]:
            - text: Copyright 2020 MNTN, Inc. Terms & Privacy A concept by
            - link "Kryston Schwarze" [ref=e99] [cursor=pointer]:
              - /url: http://krystonschwarze.com
        - generic [ref=e101]:
          - generic [ref=e102]:
            - heading "More on The Blog" [level=4] [ref=e103]
            - link "About MNTN" [ref=e104] [cursor=pointer]:
              - /url: "#guide-01"
            - link "Contributors & Writers" [ref=e105] [cursor=pointer]:
              - /url: "#guide-01"
            - link "Write For Us" [ref=e106] [cursor=pointer]:
              - /url: "#guide-02"
            - link "Contact Us" [ref=e107] [cursor=pointer]:
              - /url: "#guide-03"
            - link "Privacy Policy" [ref=e108] [cursor=pointer]:
              - /url: "#footer"
          - generic [ref=e109]:
            - heading "More on MNTN" [level=4] [ref=e110]
            - link "The Team" [ref=e111] [cursor=pointer]:
              - /url: "#guide-01"
            - link "Jobs" [ref=e112] [cursor=pointer]:
              - /url: "#guide-02"
            - link "Press" [ref=e113] [cursor=pointer]:
              - /url: "#guide-03"
```

# Test source

```ts
  7   |     const pageErrors: string[] = [];
  8   |     const failedResponses: string[] = [];
  9   | 
  10  |     page.on('console', (msg) => {
  11  |       if (msg.type() === 'error') consoleErrors.push(msg.text());
  12  |     });
  13  |     page.on('pageerror', (err) => pageErrors.push(err.message));
  14  |     page.on('response', (res) => {
  15  |       if (res.status() >= 400) failedResponses.push(`${res.status()} ${res.url()}`);
  16  |     });
  17  | 
  18  |     await page.setViewportSize({ width: 1440, height: 900 });
  19  |     await page.goto('/', { waitUntil: 'networkidle' });
  20  | 
  21  |     await page.evaluate(async () => {
  22  |       await document.fonts.ready;
  23  |       for (const img of Array.from(document.images)) {
  24  |         img.loading = 'eager';
  25  |       }
  26  |       await Promise.all(
  27  |         Array.from(document.images).map((img) =>
  28  |           img.complete
  29  |             ? img.decode().catch(() => {})
  30  |             : new Promise((r) => {
  31  |                 img.addEventListener('load', r, { once: true });
  32  |                 img.addEventListener('error', r, { once: true });
  33  |               })
  34  |         )
  35  |       );
  36  |     });
  37  | 
  38  |     expect(consoleErrors).toEqual([]);
  39  |     expect(pageErrors).toEqual([]);
  40  |     expect(failedResponses).toEqual([]);
  41  | 
  42  |     const imageCount = await page.locator('img').count();
  43  |     expect(imageCount).toBe(6);
  44  | 
  45  |     const allLoaded = await page.evaluate(() =>
  46  |       Array.from(document.images).every((img) => img.complete && img.naturalWidth > 0)
  47  |     );
  48  |     expect(allLoaded).toBe(true);
  49  | 
  50  |     const loadedFonts = await page.evaluate(() =>
  51  |       Array.from(document.fonts)
  52  |         .filter((f) => f.status === 'loaded')
  53  |         .map((f) => `${f.family}:${f.weight}`)
  54  |     );
  55  |     expect(loadedFonts).toContain('Serif Display:600');
  56  |     expect(loadedFonts).toContain('Sans Serif:500');
  57  |     expect(loadedFonts).toContain('Sans Serif:700');
  58  |     expect(loadedFonts).toContain('Sans Serif:800');
  59  |   });
  60  | 
  61  |   test('verifies semantic landmarks, headings, navigation, and footer links', async ({ page }) => {
  62  |     await page.setViewportSize({ width: 1440, height: 900 });
  63  |     await page.goto('/');
  64  | 
  65  |     await expect(page).toHaveTitle('MNTN | Landing Page');
  66  |     await expect(page.locator('h1')).toHaveCount(1);
  67  |     await expect(page.locator('h1')).toContainText('Be prepared for the Mountains and beyond!');
  68  |     await expect(page.locator('h2')).toHaveCount(3);
  69  |     await expect(page.locator('header nav a')).toHaveCount(3);
  70  |     await expect(page.locator('footer .footer-link')).toHaveCount(8);
  71  |     await expect(page.locator('footer .copyright')).toContainText('Copyright 2020 MNTN, Inc.');
  72  |     await expect(page.locator('footer a.author')).toHaveAttribute('href', 'http://krystonschwarze.com');
  73  | 
  74  |     // Scroll down link activates and scrolls to #Content
  75  |     await page.click('a[data-scroll-down]');
  76  |     await page.waitForTimeout(700);
  77  |     const scrollAfterClick = await page.evaluate(() => window.scrollY);
  78  |     expect(scrollAfterClick).toBeGreaterThan(700);
  79  |   });
  80  | 
  81  |   test('verifies parallax forward, reverse, and resize synchronization', async ({ page }) => {
  82  |     await page.setViewportSize({ width: 1440, height: 900 });
  83  |     await page.goto('/');
  84  | 
  85  |     const getState = () =>
  86  |       page.evaluate(() => {
  87  |         const read = (sel: string) => {
  88  |           const el = document.querySelector(sel) as HTMLElement;
  89  |           const cs = getComputedStyle(el);
  90  |           return { transform: cs.transform, opacity: Number(cs.opacity) };
  91  |         };
  92  |         return {
  93  |           scrollY: window.scrollY,
  94  |           hg: read('.hg'),
  95  |           mg: read('.mg'),
  96  |           vg: read('.vg'),
  97  |           hero: read('.content-wrapper.hero')
  98  |         };
  99  |       });
  100 | 
  101 |     const initial = await getState();
  102 |     expect(initial.hero.opacity).toBe(1);
  103 | 
  104 |     await page.evaluate(() => window.scrollTo({ top: 750, behavior: 'instant' }));
  105 |     await page.waitForTimeout(450);
  106 |     const scrolled = await getState();
> 107 |     expect(scrolled.hero.opacity).toBe(0);
      |                                   ^ Error: expect(received).toBe(expected) // Object.is equality
  108 |     expect(scrolled.hg.transform).not.toBe('none');
  109 |     expect(scrolled.mg.transform).not.toBe('none');
  110 |     expect(scrolled.vg.transform).not.toBe('none');
  111 | 
  112 |     // Reverse scroll back to 0
  113 |     await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
  114 |     await page.waitForTimeout(450);
  115 |     const reversed = await getState();
  116 |     expect(reversed.hero.opacity).toBe(1);
  117 |     expect(reversed.hg.transform).toBe('matrix(1, 0, 0, 1, 0, 0)');
  118 | 
  119 |     // Resize preserves synchronization
  120 |     await page.setViewportSize({ width: 1280, height: 800 });
  121 |     await page.waitForTimeout(150);
  122 |     const resized = await getState();
  123 |     expect(resized.hero.opacity).toBe(1);
  124 |   });
  125 | 
  126 |   test('respects prefers-reduced-motion: reduce', async ({ page }) => {
  127 |     await page.emulateMedia({ reducedMotion: 'reduce' });
  128 |     await page.setViewportSize({ width: 1440, height: 900 });
  129 |     await page.goto('/');
  130 | 
  131 |     await page.evaluate(() => window.scrollTo({ top: 500, behavior: 'instant' }));
  132 |     await page.waitForTimeout(250);
  133 | 
  134 |     const state = await page.evaluate(() => {
  135 |       const hero = getComputedStyle(document.querySelector('.content-wrapper.hero')!);
  136 |       const hg = getComputedStyle(document.querySelector('.hg')!);
  137 |       return {
  138 |         heroTransform: hero.transform,
  139 |         heroOpacity: hero.opacity,
  140 |         hgTransform: hg.transform
  141 |       };
  142 |     });
  143 |     expect(state.heroTransform).toBe('none');
  144 |     expect(state.heroOpacity).toBe('1');
  145 |     expect(state.hgTransform).toBe('none');
  146 |   });
  147 | 
  148 |   test('has no horizontal overflow across desktop, tablet, and mobile viewports', async ({ page }) => {
  149 |     const viewports = [
  150 |       { width: 1920, height: 1080 },
  151 |       { width: 1440, height: 900 },
  152 |       { width: 1280, height: 800 },
  153 |       { width: 768, height: 1024 },
  154 |       { width: 390, height: 844 },
  155 |       { width: 320, height: 700 }
  156 |     ];
  157 |     await page.goto('/');
  158 |     for (const vp of viewports) {
  159 |       await page.setViewportSize(vp);
  160 |       await page.waitForTimeout(100);
  161 |       const overflow = await page.evaluate(() => ({
  162 |         scrollWidth: document.documentElement.scrollWidth,
  163 |         innerWidth: window.innerWidth
  164 |       }));
  165 |       expect(overflow.scrollWidth).toBeLessThanOrEqual(overflow.innerWidth);
  166 |     }
  167 |   });
  168 | 
  169 |   test('passes axe-core accessibility audit and keyboard focus traversal', async ({ page }) => {
  170 |     await page.setViewportSize({ width: 1440, height: 900 });
  171 |     await page.goto('/', { waitUntil: 'networkidle' });
  172 | 
  173 |     const results = await new AxeBuilder({ page })
  174 |       .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
  175 |       .analyze();
  176 |     expect(results.violations).toEqual([]);
  177 | 
  178 |     // Keyboard tab reaches skip link and primary nav
  179 |     await page.keyboard.press('Tab');
  180 |     const firstFocused = await page.evaluate(() => document.activeElement?.className);
  181 |     expect(firstFocused).toContain('skip-link');
  182 |   });
  183 | 
  184 |   test('measures laboratory LCP and CLS within targets', async ({ page }) => {
  185 |     await page.setViewportSize({ width: 1440, height: 900 });
  186 |     await page.addInitScript(() => {
  187 |       (window as unknown as Record<string, number>).__cls = 0;
  188 |       (window as unknown as Record<string, number>).__lcp = 0;
  189 |       new PerformanceObserver((list) => {
  190 |         for (const entry of list.getEntries() as Array<PerformanceEntry & { hadRecentInput?: boolean; value?: number }>) {
  191 |           if (!entry.hadRecentInput && entry.value) {
  192 |             (window as unknown as Record<string, number>).__cls += entry.value;
  193 |           }
  194 |         }
  195 |       }).observe({ type: 'layout-shift', buffered: true });
  196 |       new PerformanceObserver((list) => {
  197 |         const entries = list.getEntries();
  198 |         const last = entries[entries.length - 1];
  199 |         if (last) (window as unknown as Record<string, number>).__lcp = last.startTime;
  200 |       }).observe({ type: 'largest-contentful-paint', buffered: true });
  201 |     });
  202 | 
  203 |     await page.goto('/', { waitUntil: 'networkidle' });
  204 |     await page.waitForTimeout(400);
  205 | 
  206 |     const perf = await page.evaluate(() => ({
  207 |       cls: (window as unknown as Record<string, number>).__cls,
```