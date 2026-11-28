import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();

function ensureDir(dir) {
  fs.mkdirSync(path.join(ROOT, dir), { recursive: true });
}

function copyFile(srcRel, destRel) {
  const src = path.join(ROOT, srcRel);
  const dest = path.join(ROOT, destRel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(src, dest);
}

async function main() {
  ensureDir('public/assets/hero');
  ensureDir('public/assets/editorial');
  ensureDir('public/assets/brand');
  ensureDir('public/assets/fonts');
  ensureDir('public/assets/icons');

  // 1. Copy original fonts
  for (const f of fs.readdirSync(path.join(ROOT, 'assets-source/original/fonts'))) {
    copyFile(`assets-source/original/fonts/${f}`, `public/assets/fonts/${f}`);
  }

  // 2. Copy original brand assets
  for (const f of fs.readdirSync(path.join(ROOT, 'assets-source/original/brand'))) {
    copyFile(`assets-source/original/brand/${f}`, `public/assets/brand/${f}`);
  }

  // Exact inline SVG wordmark from primary reference
  const mntnWordmarkSvg = `<svg width="108" height="24" viewBox="0 0 108 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <g clip-path="url(#clip0)">
    <path d="M0.96 23H9.856V22.552C6.656 22.136 5.696 20.792 5.696 17.56V2.872H5.888L14.208 23.032H15.36L22.816 2.872H22.976V20.728C22.976 22.008 22.176 22.456 19.904 22.552V23H30.944V22.552C28.256 22.456 27.616 21.944 27.616 20.728V2.968C27.616 1.752 28.256 1.208 30.944 1.112V0.695999H22.784L16.736 17.144H16.576L9.984 0.695999H0.96V1.112C3.712 1.176 4.896 2.648 4.896 4.568V17.56C4.896 20.792 3.968 22.168 0.96 22.552V23Z" fill="currentColor"/>
    <path d="M52.128 23.352H53.664V6.104C53.664 2.936 54.528 1.56 57.536 1.112V0.695999H48.448V1.112C51.68 1.496 52.864 2.936 52.864 6.104V16.728H52.832L40.512 0.695999H32.96V1.112C35.712 1.24 36.896 2.872 36.896 4.824V17.56C36.896 20.792 35.968 22.168 32.96 22.552V23H41.984V22.552C38.72 22.2 37.696 20.792 37.696 17.56V4.728H37.728L52.128 23.352Z" fill="currentColor"/>
    <path d="M63.6 23H75.696V22.552C72.848 22.488 71.984 21.944 71.984 20.728V1.272H72.752C75.216 1.272 77.136 3.736 79.376 8.088L79.856 8.024L79.696 0.695999H59.568L59.376 8.024L59.856 8.088C62.128 3.64 64.08 1.272 66.512 1.272H67.312V20.728C67.312 21.944 66.416 22.488 63.6 22.552V23Z" fill="currentColor"/>
    <path d="M102.128 23.352H103.664V6.104C103.664 2.936 104.528 1.56 107.536 1.112V0.695999H98.448V1.112C101.68 1.496 102.864 2.936 102.864 6.104V16.728H102.832L90.512 0.695999H82.96V1.112C85.712 1.24 86.896 2.872 86.896 4.824V17.56C86.896 20.792 85.968 22.168 82.96 22.552V23H91.984V22.552C88.72 22.2 87.696 20.792 87.696 17.56V4.728H87.728L102.128 23.352Z" fill="currentColor"/>
  </g>
  <defs>
    <clipPath id="clip0">
      <rect width="108" height="24" fill="white"/>
    </clipPath>
  </defs>
</svg>
`;
  fs.writeFileSync(path.join(ROOT, 'public/assets/brand/mntn-logo.svg'), mntnWordmarkSvg);

  // Exact SVG icons extracted from primary reference
  const accountSvg = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path fill-rule="evenodd" clip-rule="evenodd" d="M12 14C14.2091 14 16 12.2091 16 10C16 7.79086 14.2091 6 12 6C9.79086 6 8 7.79086 8 10C8 12.2091 9.79086 14 12 14ZM12 12C13.1046 12 14 11.1046 14 10C14 8.89543 13.1046 8 12 8C10.8954 8 10 8.89543 10 10C10 11.1046 10.8954 12 12 12Z" fill="currentColor"/>
  <path fill-rule="evenodd" clip-rule="evenodd" d="M17.9261 20.0557C20.397 18.235 22 15.3047 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 15.3047 3.60301 18.235 6.07388 20.0557C6.11934 20.0892 6.16509 20.1223 6.21112 20.1551C6.65997 20.4742 7.1363 20.7573 7.63587 21C8.95464 21.6407 10.4354 22 12 22C13.5646 22 15.0454 21.6407 16.3641 21C16.3909 20.987 16.4177 20.9738 16.4443 20.9606C16.9657 20.7015 17.4613 20.3982 17.9261 20.0557ZM17.2287 18.055C18.926 16.588 20 14.4194 20 12C20 7.58172 16.4183 4 12 4C7.58172 4 4 7.58172 4 12C4 14.4194 5.07401 16.588 6.77128 18.055C7.80066 16.2313 9.75654 15 12 15C14.2435 15 16.1993 16.2313 17.2287 18.055ZM15.5567 19.1679C14.8921 17.8803 13.5488 17 12 17C10.4512 17 9.10792 17.8803 8.44332 19.1679C9.51467 19.7005 10.7224 20 12 20C13.2776 20 14.4853 19.7005 15.5567 19.1679Z" fill="currentColor"/>
</svg>
`;
  const arrowDownSvg = `<svg width="16" height="24" viewBox="0 0 16 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M16 16L14.59 14.59L9 20.17V0H7V20.17L1.42 14.58L0 16L8 24L16 16Z" fill="currentColor"/>
</svg>
`;
  const arrowRightSvg = `<svg width="24" height="16" viewBox="0 0 24 16" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M16 0L14.59 1.41L20.17 7H0V9H20.17L14.58 14.58L16 16L24 8L16 0Z" fill="currentColor"/>
</svg>
`;
  fs.writeFileSync(path.join(ROOT, 'public/assets/icons/account.svg'), accountSvg);
  fs.writeFileSync(path.join(ROOT, 'public/assets/icons/arrow-down.svg'), arrowDownSvg);
  fs.writeFileSync(path.join(ROOT, 'public/assets/icons/arrow-right.svg'), arrowRightSvg);

  // 3. Hero images: preserve PNG + generate responsive WebP variants with alpha preserved
  const heroDefs = [
    { src: 'assets-source/original/hero/HG.png', base: 'sky-hg', widths: [500, 800, 1080, 1920] },
    { src: 'assets-source/original/hero/MG.png', base: 'mountains-mg', widths: [500, 800, 1080, 1600, 1920] },
    { src: 'assets-source/original/hero/VG.png', base: 'foreground-vg', widths: [500, 800, 1920] }
  ];

  const optimizationReport = [];
  for (const h of heroDefs) {
    const srcAbs = path.join(ROOT, h.src);
    const pngDest = `public/assets/hero/${h.base}.png`;
    copyFile(h.src, pngDest);
    const meta = await sharp(srcAbs).metadata();
    const variants = [];
    for (const w of h.widths) {
      const outRel = `public/assets/hero/${h.base}-${w}.webp`;
      const outAbs = path.join(ROOT, outRel);
      const pipeline = w < meta.width ? sharp(srcAbs).resize({ width: w }) : sharp(srcAbs);
      await pipeline.webp({ quality: 92, alphaQuality: 100, effort: 5 }).toFile(outAbs);
      variants.push({ width: w, path: outRel, bytes: fs.statSync(outAbs).size });
    }
    optimizationReport.push({ id: h.base, pngBytes: fs.statSync(srcAbs).size, variants });
  }

  // 4. Editorial images: preserve PNG + generate WebP
  const edDefs = [
    { src: 'assets-source/original/editorial/01.png', base: 'hiker-on-mountain-trail' },
    { src: 'assets-source/original/editorial/02.png', base: 'alpine-rocky-ridge' },
    { src: 'assets-source/original/editorial/03.png', base: 'compass-mountain-navigation' }
  ];
  for (const e of edDefs) {
    const srcAbs = path.join(ROOT, e.src);
    const pngDest = `public/assets/editorial/${e.base}.png`;
    copyFile(e.src, pngDest);
    const webpRel = `public/assets/editorial/${e.base}.webp`;
    const webpAbs = path.join(ROOT, webpRel);
    await sharp(srcAbs).webp({ quality: 92, effort: 5 }).toFile(webpAbs);
    optimizationReport.push({
      id: e.base,
      pngBytes: fs.statSync(srcAbs).size,
      variants: [{ width: 480, path: webpRel, bytes: fs.statSync(webpAbs).size }]
    });
  }

  fs.writeFileSync(
    path.join(ROOT, 'research/manifests/optimization-report.json'),
    JSON.stringify(optimizationReport, null, 2)
  );
  console.log('Prepared all assets in public/assets/');
  console.log(JSON.stringify(optimizationReport, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
