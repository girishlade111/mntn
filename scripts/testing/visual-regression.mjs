import fs from 'node:fs';
import path from 'node:path';
import { execSync, spawn } from 'node:child_process';
import { chromium } from 'playwright';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';
import sharp from 'sharp';

const ROOT = process.cwd();
const REF_DIR = path.join(ROOT, 'research/reference/captures/primary');
const COMP_DIR = path.join(ROOT, 'research/comparisons');

function ensureDir(p) {
  fs.mkdirSync(p, { recursive: true });
}

function computeSSIM(bufA, bufB, width, height) {
  // Grayscale luminance SSIM over 8x8 blocks (Wang et al. 2004)
  const C1 = (0.01 * 255) ** 2;
  const C2 = (0.03 * 255) ** 2;
  const lumA = new Float64Array(width * height);
  const lumB = new Float64Array(width * height);
  for (let i = 0; i < width * height; i++) {
    const idx = i * 4;
    lumA[i] = 0.299 * bufA[idx] + 0.587 * bufA[idx + 1] + 0.114 * bufA[idx + 2];
    lumB[i] = 0.299 * bufB[idx] + 0.587 * bufB[idx + 1] + 0.114 * bufB[idx + 2];
  }

  let ssimSum = 0;
  let blocks = 0;
  for (let y = 0; y <= height - 8; y += 8) {
    for (let x = 0; x <= width - 8; x += 8) {
      let meanA = 0;
      let meanB = 0;
      for (let dy = 0; dy < 8; dy++) {
        for (let dx = 0; dx < 8; dx++) {
          const p = (y + dy) * width + (x + dx);
          meanA += lumA[p];
          meanB += lumB[p];
        }
      }
      meanA /= 64;
      meanB /= 64;

      let varA = 0;
      let varB = 0;
      let cov = 0;
      for (let dy = 0; dy < 8; dy++) {
        for (let dx = 0; dx < 8; dx++) {
          const p = (y + dy) * width + (x + dx);
          const da = lumA[p] - meanA;
          const db = lumB[p] - meanB;
          varA += da * da;
          varB += db * db;
          cov += da * db;
        }
      }
      varA /= 63;
      varB /= 63;
      cov /= 63;

      const ssim =
        ((2 * meanA * meanB + C1) * (2 * cov + C2)) /
        ((meanA * meanA + meanB * meanB + C1) * (varA + varB + C2));
      ssimSum += ssim;
      blocks++;
    }
  }
  return blocks > 0 ? ssimSum / blocks : 0;
}

async function compareImages(refPath, implPath, outDir) {
  ensureDir(outDir);
  fs.copyFileSync(refPath, path.join(outDir, 'reference.png'));
  fs.copyFileSync(implPath, path.join(outDir, 'implementation.png'));

  const refPng = PNG.sync.read(fs.readFileSync(refPath));
  const implPng = PNG.sync.read(fs.readFileSync(implPath));

  const w = Math.min(refPng.width, implPng.width);
  const h = Math.min(refPng.height, implPng.height);

  // Crop both to common (w, h) if slight height difference
  const cropBuffer = (png) => {
    if (png.width === w && png.height === h) return png.data;
    const out = Buffer.alloc(w * h * 4);
    for (let y = 0; y < h; y++) {
      const srcOff = y * png.width * 4;
      png.data.copy(out, y * w * 4, srcOff, srcOff + w * 4);
    }
    return out;
  };

  const bufA = cropBuffer(refPng);
  const bufB = cropBuffer(implPng);
  const diffPng = new PNG({ width: w, height: h });

  const diffPixels = pixelmatch(bufA, bufB, diffPng.data, w, h, {
    threshold: 0.1,
    includeAA: false
  });
  const totalPixels = w * h;
  const diffPercent = (diffPixels / totalPixels) * 100;
  const ssim = computeSSIM(bufA, bufB, w, h);

  fs.writeFileSync(path.join(outDir, 'difference.png'), PNG.sync.write(diffPng));

  // Side-by-side & 50% overlay via sharp
  const refSharp = await sharp(bufA, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer();
  const implSharp = await sharp(bufB, { raw: { width: w, height: h, channels: 4 } }).png().toBuffer();

  await sharp({
    create: { width: w * 2, height: h, channels: 4, background: { r: 11, g: 29, b: 38, alpha: 1 } }
  })
    .composite([
      { input: refSharp, left: 0, top: 0 },
      { input: implSharp, left: w, top: 0 }
    ])
    .png()
    .toFile(path.join(outDir, 'side-by-side.png'));

  // 50/50 alpha blend overlay
  const overlayBuf = Buffer.alloc(w * h * 4);
  for (let i = 0; i < w * h * 4; i += 4) {
    overlayBuf[i] = Math.round((bufA[i] + bufB[i]) / 2);
    overlayBuf[i + 1] = Math.round((bufA[i + 1] + bufB[i + 1]) / 2);
    overlayBuf[i + 2] = Math.round((bufA[i + 2] + bufB[i + 2]) / 2);
    overlayBuf[i + 3] = 255;
  }
  await sharp(overlayBuf, { raw: { width: w, height: h, channels: 4 } })
    .png()
    .toFile(path.join(outDir, 'overlay.png'));

  const metrics = {
    referenceDimensions: { width: refPng.width, height: refPng.height },
    implementationDimensions: { width: implPng.width, height: implPng.height },
    comparedDimensions: { width: w, height: h },
    pixelmatchThreshold: 0.1,
    diffPixels,
    totalPixels,
    diffPercent: Number(diffPercent.toFixed(4)),
    ssim: Number(ssim.toFixed(6))
  };
  fs.writeFileSync(path.join(outDir, 'metrics.json'), JSON.stringify(metrics, null, 2));
  return metrics;
}

async function waitForPreview(url, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`Preview server did not start on ${url}`);
}

async function main() {
  const previewProc = spawn('npx', ['vite', 'preview', '--port', '4173', '--strictPort'], {
    cwd: ROOT,
    shell: true,
    stdio: 'pipe'
  });

  const url = 'http://localhost:4173/';
  try {
    await waitForPreview(url);
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1
    });
    const page = await context.newPage();

    await page.goto(url, { waitUntil: 'networkidle' });
    // Scroll briefly down and back to trigger lazy image decoding for full-page captures
    await page.evaluate(() => window.scrollTo({ top: 2500, behavior: 'instant' }));
    await page.waitForTimeout(200);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.evaluate(async () => {
      await document.fonts.ready;
      const imgs = Array.from(document.images);
      imgs.forEach((img) => {
        img.loading = 'eager';
      });
      await Promise.all(
        imgs.map((img) =>
          img.complete
            ? img.decode
              ? img.decode().catch(() => {})
              : Promise.resolve()
            : new Promise((r) => {
                img.addEventListener('load', r, { once: true });
                img.addEventListener('error', r, { once: true });
              })
        )
      );
    });
    await page.waitForTimeout(500);

    const tmpDir = path.join(COMP_DIR, '_tmp');
    ensureDir(tmpDir);

    const report = {};

    // 1. Desktop 1440 hero & full-page
    await page.screenshot({ path: path.join(tmpDir, 'd1440-hero.png'), fullPage: false });
    await page.screenshot({ path: path.join(tmpDir, 'd1440-full.png'), fullPage: true });
    report['desktop-1440/hero/default'] = await compareImages(
      path.join(REF_DIR, 'desktop-1440-hero.png'),
      path.join(tmpDir, 'd1440-hero.png'),
      path.join(COMP_DIR, 'desktop-1440/hero/default')
    );
    report['desktop-1440/full-page'] = await compareImages(
      path.join(REF_DIR, 'desktop-1440-full.png'),
      path.join(tmpDir, 'd1440-full.png'),
      path.join(COMP_DIR, 'desktop-1440/full-page')
    );

    // 2. Parallax scroll states at 1440x900
    for (const sy of [0, 100, 200, 300, 500, 750, 1000]) {
      await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), sy);
      await page.waitForTimeout(450);
      const tag = `scroll-${String(sy).padStart(4, '0')}`;
      const implShot = path.join(tmpDir, `${tag}.png`);
      await page.screenshot({ path: implShot });
      report[`desktop-1440/hero/${tag}`] = await compareImages(
        path.join(REF_DIR, 'scroll-states', `${tag}.png`),
        implShot,
        path.join(COMP_DIR, `desktop-1440/hero/${tag}`)
      );
    }

    // 3. Responsive viewports
    const vps = [
      { key: 'desktop-1920', w: 1920, h: 1080 },
      { key: 'desktop-1280', w: 1280, h: 800 },
      { key: 'tablet-768', w: 768, h: 1024 },
      { key: 'mobile-390', w: 390, h: 844 }
    ];
    for (const vp of vps) {
      await page.setViewportSize({ width: vp.w, height: vp.h });
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
      await page.waitForTimeout(300);
      const hShot = path.join(tmpDir, `${vp.key}-hero.png`);
      const fShot = path.join(tmpDir, `${vp.key}-full.png`);
      await page.screenshot({ path: hShot, fullPage: false });
      await page.screenshot({ path: fShot, fullPage: true });
      report[`${vp.key}/hero`] = await compareImages(
        path.join(REF_DIR, `${vp.key}-hero.png`),
        hShot,
        path.join(COMP_DIR, `${vp.key}/hero`)
      );
      report[`${vp.key}/full-page`] = await compareImages(
        path.join(REF_DIR, `${vp.key}-full.png`),
        fShot,
        path.join(COMP_DIR, `${vp.key}/full-page`)
      );
    }

    // 4. Geometry comparison at 1440x900
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.waitForTimeout(250);
    const implGeom = await page.evaluate(() => {
      const sels = [
        '.navbar',
        '.logo',
        '.nav-link.nav',
        '.account',
        '.content-hero',
        '.h1-title',
        '.hg',
        '.mg',
        '.vg',
        '.content-section',
        '.content-text',
        '.count',
        '.head',
        '.image',
        '.footer',
        '.grid.footer',
        '.footer-left',
        '.footer-right'
      ];
      const out = {};
      for (const s of sels) {
        out[s] = Array.from(document.querySelectorAll(s)).map((el) => {
          const r = el.getBoundingClientRect();
          return { x: r.x, y: r.y + window.scrollY, width: r.width, height: r.height };
        });
      }
      return { scrollHeight: document.documentElement.scrollHeight, elements: out };
    });

    const refGeom = JSON.parse(fs.readFileSync(path.join(REF_DIR, 'styles-geometry.json'), 'utf8'));
    const geomDiff = {
      scrollHeightRef: refGeom.scrollHeight,
      scrollHeightImpl: implGeom.scrollHeight,
      scrollHeightDeltaPx: implGeom.scrollHeight - refGeom.scrollHeight,
      selectors: {}
    };
    for (const [sel, implArr] of Object.entries(implGeom.elements)) {
      const refSel = sel === '.image' ? '.image._01' : sel;
      const refArr = refGeom.elements[refSel] || [];
      geomDiff.selectors[sel] = implArr.map((im, i) => {
        const rf = refArr[i]?.rect;
        if (!rf) return { index: i, impl: im, ref: null };
        return {
          index: i,
          dx: Number((im.x - rf.x).toFixed(2)),
          dy: Number((im.y - rf.docY).toFixed(2)),
          dw: Number((im.width - rf.width).toFixed(2)),
          dh: Number((im.height - rf.height).toFixed(2))
        };
      });
    }

    fs.writeFileSync(path.join(COMP_DIR, 'summary-metrics.json'), JSON.stringify(report, null, 2));
    fs.writeFileSync(path.join(COMP_DIR, 'geometry-diff.json'), JSON.stringify(geomDiff, null, 2));

    console.log('=== VISUAL REGRESSION SUMMARY ===');
    for (const [k, v] of Object.entries(report)) {
      console.log(`${k}: SSIM=${v.ssim}, diff=${v.diffPercent}% (${v.diffPixels}/${v.totalPixels})`);
    }
    console.log(`scrollHeight delta: ${geomDiff.scrollHeightDeltaPx}px (ref=${geomDiff.scrollHeightRef}, impl=${geomDiff.scrollHeightImpl})`);

    await browser.close();
  } finally {
    if (previewProc.pid) {
      try {
        if (process.platform === 'win32') {
          execSync(`taskkill /pid ${previewProc.pid} /T /F`, { stdio: 'ignore' });
        } else {
          previewProc.kill('SIGTERM');
        }
      } catch {
        // ignore
      }
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
