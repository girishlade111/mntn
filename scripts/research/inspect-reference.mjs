import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'research/reference');

const PRIMARY_URL = 'https://mntn.krystonschwarze.com/';
const WEBFLOW_URL = 'https://mntn.webflow.io/';

function ensureDir(p) {
  fs.mkdirSync(p, { recursive: true });
}

async function waitForPageReady(page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    const imgs = Array.from(document.images);
    await Promise.all(
      imgs.map((img) => {
        if (img.complete) return img.decode ? img.decode().catch(() => {}) : Promise.resolve();
        return new Promise((resolve) => {
          img.addEventListener('load', resolve, { once: true });
          img.addEventListener('error', resolve, { once: true });
        });
      })
    );
  });
  // Wait for Webflow loading curtain (delay 1000ms + duration 500ms)
  await page.waitForTimeout(1800);
}

async function inspectUrl(browser, name, url) {
  const dir = path.join(OUT_DIR, 'captures', name);
  ensureDir(dir);
  ensureDir(path.join(dir, 'scroll-states'));

  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1
  });
  const page = await context.newPage();

  const networkLog = [];
  page.on('response', (res) => {
    const req = res.request();
    networkLog.push({
      requestedUrl: req.url(),
      finalUrl: res.url(),
      resourceType: req.resourceType(),
      httpStatus: res.status(),
      mimeType: res.headers()['content-type'] || '',
      contentLength: Number(res.headers()['content-length'] || 0) || null
    });
  });

  const cdp = await context.newCDPSession(page);
  await cdp.send('DOM.enable');
  await cdp.send('CSS.enable');

  await page.goto(url, { waitUntil: 'load', timeout: 45000 });
  await waitForPageReady(page);

  // Save top & full page at 1440x900
  await page.screenshot({ path: path.join(dir, 'desktop-1440-hero.png'), fullPage: false });
  await page.screenshot({ path: path.join(dir, 'desktop-1440-full.png'), fullPage: true });

  // Inspect fonts via document.fonts + CDP getPlatformFontsForNode
  const fontsSummary = await page.evaluate(() => {
    return Array.from(document.fonts).map((f) => ({
      family: f.family,
      weight: f.weight,
      style: f.style,
      status: f.status
    }));
  });

  const platformFonts = {};
  const selectorsForFonts = [
    '.mntn-logo',
    '.nav-link.nav',
    '.heading-tagline',
    '.h1-title',
    '.count',
    '.head',
    '.content-text p',
    '.link-to.hero.more',
    '.footer-text',
    '.footer-links h4',
    '.footer-link',
    '.copyright'
  ];
  const { root } = await cdp.send('DOM.getDocument', { depth: -1 });
  for (const sel of selectorsForFonts) {
    try {
      const { nodeId } = await cdp.send('DOM.querySelector', { nodeId: root.nodeId, selector: sel });
      if (nodeId) {
        const { fonts } = await cdp.send('CSS.getPlatformFontsForNode', { nodeId });
        platformFonts[sel] = fonts;
      }
    } catch {
      // ignore
    }
  }

  // Extract computed styles & geometry at scrollY = 0
  const stylesAndGeometry = await page.evaluate(() => {
    const selectors = [
      'body',
      '.site-wrapper',
      '.navbar',
      '.content-wrapper.nav',
      '.logo',
      '.nav-link-wrapper',
      '.nav-link.nav',
      '.account',
      '.hero-section',
      '.content-wrapper.hero',
      '.social-links',
      '.nav-slider',
      '.content-hero',
      '.tagline',
      '.tagline-line',
      '.heading-tagline',
      '.h1-title',
      '.link-to.hero',
      '.hg',
      '.mg',
      '.vg',
      '.gradient-hero',
      '.content-section',
      '.content-wrapper.content',
      '.grid',
      '.content-text',
      '.count',
      '.head',
      '.content-text p',
      '.link-to.hero.more',
      '.image._01',
      '.footer',
      '.content-wrapper.content.footer',
      '.grid.footer',
      '.footer-left',
      '.footer-text',
      '.copyright',
      '.author',
      '.footer-right',
      '.links',
      '.footer-links',
      '.footer-links h4',
      '.footer-link'
    ];
    const props = [
      'display', 'position', 'top', 'right', 'bottom', 'left',
      'width', 'height', 'maxWidth', 'marginTop', 'marginRight', 'marginBottom', 'marginLeft',
      'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft',
      'fontFamily', 'fontSize', 'fontWeight', 'lineHeight', 'letterSpacing', 'textTransform',
      'color', 'backgroundColor', 'backgroundImage', 'opacity', 'zIndex',
      'transform', 'transformOrigin', 'objectFit', 'objectPosition',
      'gridTemplateColumns', 'columnGap', 'rowGap', 'alignItems', 'justifyContent', 'justifySelf', 'alignSelf'
    ];
    const out = {};
    for (const sel of selectors) {
      const els = Array.from(document.querySelectorAll(sel));
      if (!els.length) continue;
      out[sel] = els.map((el, i) => {
        const cs = getComputedStyle(el);
        const rect = el.getBoundingClientRect();
        const styleObj = {};
        for (const p of props) styleObj[p] = cs[p];
        return {
          index: i,
          tag: el.tagName.toLowerCase(),
          text: (el.innerText || '').trim().slice(0, 120),
          rect: {
            x: rect.x,
            y: rect.y,
            docY: rect.y + window.scrollY,
            width: rect.width,
            height: rect.height,
            top: rect.top,
            right: rect.right,
            bottom: rect.bottom,
            left: rect.left
          },
          styles: styleObj
        };
      });
    }

    // Link audit
    const links = Array.from(document.querySelectorAll('a')).map((a) => ({
      text: (a.innerText || '').trim(),
      rawHref: a.getAttribute('href'),
      resolvedHref: a.href,
      target: a.getAttribute('target'),
      className: a.className
    }));

    return {
      viewport: { width: window.innerWidth, height: window.innerHeight },
      scrollHeight: document.documentElement.scrollHeight,
      scrollWidth: document.documentElement.scrollWidth,
      elements: out,
      links
    };
  });

  // Sample parallax across scroll positions (allow IX2 smoothing:70 to settle)
  const scrollTargets = [0, 50, 100, 200, 300, 400, 500, 600, 750, 900, 1000, 1200, 1500, 2000, 3000];
  const parallaxSamples = [];
  for (const sy of scrollTargets) {
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), sy);
    await page.waitForTimeout(450);
    const sample = await page.evaluate(() => {
      const getInfo = (sel) => {
        const el = document.querySelector(sel);
        if (!el) return null;
        const cs = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        return {
          transform: cs.transform,
          opacity: cs.opacity,
          top: r.top,
          height: r.height,
          zIndex: cs.zIndex
        };
      };
      return {
        scrollY: window.scrollY,
        innerHeight: window.innerHeight,
        scrollHeight: document.documentElement.scrollHeight,
        hg: getInfo('.hg'),
        mg: getInfo('.mg'),
        vg: getInfo('.vg'),
        heroContentWrapper: getInfo('.content-wrapper.hero'),
        heroContent: getInfo('.content-hero'),
        navbar: getInfo('.navbar'),
        gradientHero: getInfo('.gradient-hero')
      };
    });
    parallaxSamples.push(sample);
    if ([0, 100, 200, 300, 500, 750, 1000].includes(sy)) {
      await page.screenshot({ path: path.join(dir, 'scroll-states', `scroll-${String(sy).padStart(4, '0')}.png`) });
    }
  }

  // Test scroll-down link click
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(150);
  await page.click('a[href="#Content"]');
  await page.waitForTimeout(900);
  const afterScrollDownClick = await page.evaluate(() => ({
    scrollY: window.scrollY,
    hash: window.location.hash
  }));

  // Capture responsive viewports (reset hash and scroll to top first)
  await page.evaluate(() => {
    history.replaceState(null, '', window.location.pathname);
    window.scrollTo({ top: 0, behavior: 'instant' });
  });
  await page.waitForTimeout(450);
  const viewports = [
    { name: 'desktop-1920', width: 1920, height: 1080 },
    { name: 'desktop-1280', width: 1280, height: 800 },
    { name: 'tablet-991', width: 991, height: 1024 },
    { name: 'tablet-768', width: 768, height: 1024 },
    { name: 'mobile-390', width: 390, height: 844 }
  ];
  const responsiveReport = {};
  for (const vp of viewports) {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.waitForTimeout(450);
    await page.screenshot({ path: path.join(dir, `${vp.name}-hero.png`), fullPage: false });
    await page.screenshot({ path: path.join(dir, `${vp.name}-full.png`), fullPage: true });
    responsiveReport[vp.name] = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      scrollHeight: document.documentElement.scrollHeight,
      h1FontSize: getComputedStyle(document.querySelector('.h1-title')).fontSize,
      h2FontSize: getComputedStyle(document.querySelector('.head')).fontSize,
      navLinksVisible: getComputedStyle(document.querySelector('.nav-link-wrapper')).display,
      footer02Visible: getComputedStyle(document.querySelector('.footer-links._02')).display,
      heroSectionHeight: document.querySelector('.hero-section').getBoundingClientRect().height
    }));
  }

  fs.writeFileSync(path.join(dir, 'network.json'), JSON.stringify(networkLog, null, 2));
  fs.writeFileSync(path.join(dir, 'fonts.json'), JSON.stringify({ fontsSummary, platformFonts }, null, 2));
  fs.writeFileSync(path.join(dir, 'styles-geometry.json'), JSON.stringify(stylesAndGeometry, null, 2));
  fs.writeFileSync(path.join(dir, 'parallax-samples.json'), JSON.stringify({ parallaxSamples, afterScrollDownClick }, null, 2));
  fs.writeFileSync(path.join(dir, 'responsive.json'), JSON.stringify(responsiveReport, null, 2));

  await context.close();
  console.log(`Completed forensic capture for ${name}`);
}

async function main() {
  const browser = await chromium.launch({ headless: true });
  try {
    await inspectUrl(browser, 'primary', PRIMARY_URL);
    if (process.argv.includes('--all')) {
      await inspectUrl(browser, 'webflow', WEBFLOW_URL);
    }
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
