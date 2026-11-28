import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execSync } from 'node:child_process';

const ROOT = process.cwd();

const ASSETS = [
  {
    id: 'hg',
    name: 'Sky / Horizon Layer (HG.png)',
    primaryUrl: 'https://mntn.krystonschwarze.com/images/HG.png',
    webflowUrl: 'https://uploads-ssl.webflow.com/5e2d678660dc1a91f8ef1b43/5e2ef69177e46b5af0a934d3_HG.png',
    masterPath: 'assets-source/original/hero/HG.png',
    webflowPath: 'research/reference/webflow-images/HG.png',
    variants: [
      { w: 500, primary: 'https://mntn.krystonschwarze.com/images/HG-p-500.png', dest: 'assets-source/original/hero/HG-p-500.png' },
      { w: 800, primary: 'https://mntn.krystonschwarze.com/images/HG-p-800.png', dest: 'assets-source/original/hero/HG-p-800.png' },
      { w: 1080, primary: 'https://mntn.krystonschwarze.com/images/HG-p-1080.png', dest: 'assets-source/original/hero/HG-p-1080.png' }
    ]
  },
  {
    id: 'mg',
    name: 'Mountain Middle Ground Layer (MG.png)',
    primaryUrl: 'https://mntn.krystonschwarze.com/images/MG.png',
    webflowUrl: 'https://uploads-ssl.webflow.com/5e2d678660dc1a91f8ef1b43/5e2efe3612d935f25afe0047_MG.png',
    masterPath: 'assets-source/original/hero/MG.png',
    webflowPath: 'research/reference/webflow-images/MG.png',
    variants: [
      { w: 500, primary: 'https://mntn.krystonschwarze.com/images/MG-p-500.png', dest: 'assets-source/original/hero/MG-p-500.png' },
      { w: 800, primary: 'https://mntn.krystonschwarze.com/images/MG-p-800.png', dest: 'assets-source/original/hero/MG-p-800.png' },
      { w: 1080, primary: 'https://mntn.krystonschwarze.com/images/MG-p-1080.png', dest: 'assets-source/original/hero/MG-p-1080.png' },
      { w: 1600, primary: 'https://mntn.krystonschwarze.com/images/MG-p-1600.png', dest: 'assets-source/original/hero/MG-p-1600.png' }
    ]
  },
  {
    id: 'vg',
    name: 'Foreground Ridge & Hiker Layer (VG.png)',
    primaryUrl: 'https://mntn.krystonschwarze.com/images/VG.png',
    webflowUrl: 'https://uploads-ssl.webflow.com/5e2d678660dc1a91f8ef1b43/5e5153232c16e86a280a22be_VG.png',
    masterPath: 'assets-source/original/hero/VG.png',
    webflowPath: 'research/reference/webflow-images/VG.png',
    variants: [
      { w: 500, primary: 'https://mntn.krystonschwarze.com/images/VG-p-500.png', dest: 'assets-source/original/hero/VG-p-500.png' },
      { w: 800, primary: 'https://mntn.krystonschwarze.com/images/VG-p-800.png', dest: 'assets-source/original/hero/VG-p-800.png' }
    ]
  },
  {
    id: '01',
    name: 'Editorial Image 01 (Backpacker on Trail)',
    primaryUrl: 'https://mntn.krystonschwarze.com/images/01.png',
    webflowUrl: 'https://uploads-ssl.webflow.com/5e2d678660dc1a91f8ef1b43/5e4fa26c899edf65a8ca751f_01.png',
    masterPath: 'assets-source/original/editorial/01.png',
    webflowPath: 'research/reference/webflow-images/01.png',
    variants: []
  },
  {
    id: '02',
    name: 'Editorial Image 02 (Alpine Rocky Ridge)',
    primaryUrl: 'https://mntn.krystonschwarze.com/images/02.png',
    webflowUrl: 'https://uploads-ssl.webflow.com/5e2d678660dc1a91f8ef1b43/5e4fa26bdca002456c51bb08_02.png',
    masterPath: 'assets-source/original/editorial/02.png',
    webflowPath: 'research/reference/webflow-images/02.png',
    variants: []
  },
  {
    id: '03',
    name: 'Editorial Image 03 (Compass Navigation)',
    primaryUrl: 'https://mntn.krystonschwarze.com/images/03.png',
    webflowUrl: 'https://uploads-ssl.webflow.com/5e2d678660dc1a91f8ef1b43/5e4fa26bdca00251ac51bb06_03.png',
    masterPath: 'assets-source/original/editorial/03.png',
    webflowPath: 'research/reference/webflow-images/03.png',
    variants: []
  }
];

async function downloadFile(url, destRel) {
  const dest = path.join(ROOT, destRel);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  const res = await fetch(url, { redirect: 'follow' });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${url}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(dest, buf);
  const sha256 = crypto.createHash('sha256').update(buf).digest('hex');
  return {
    url,
    finalUrl: res.url,
    status: res.status,
    mimeType: res.headers.get('content-type') || 'unknown',
    bytes: buf.length,
    sha256
  };
}

async function main() {
  const results = [];
  for (const asset of ASSETS) {
    const primary = await downloadFile(asset.primaryUrl, asset.masterPath);
    const webflow = await downloadFile(asset.webflowUrl, asset.webflowPath);
    const variantResults = [];
    for (const v of asset.variants) {
      try {
        const vr = await downloadFile(v.primary, v.dest);
        variantResults.push({ width: v.w, dest: v.dest, ...vr });
      } catch (err) {
        variantResults.push({ width: v.w, dest: v.dest, error: String(err) });
      }
    }
    results.push({
      id: asset.id,
      name: asset.name,
      masterPath: asset.masterPath,
      primary,
      webflow,
      exactBinaryMatch: primary.sha256 === webflow.sha256,
      variants: variantResults
    });
    console.log(`[${asset.id}] primary=${primary.bytes}B (${primary.sha256.slice(0, 12)}) webflow=${webflow.bytes}B match=${primary.sha256 === webflow.sha256}`);
  }

  // Inspect PNG dimensions & alpha channels via Python Pillow
  const pyCheck = `
import json, os
from PIL import Image
items = ${JSON.stringify(results.map(r => ({ id: r.id, master: r.masterPath, webflow: 'research/reference/webflow-images/' + path.basename(r.masterPath) })))}
out = {}
for it in items:
    info = {}
    for key in ['master', 'webflow']:
        p = it[key]
        im = Image.open(p)
        has_alpha = im.mode in ('RGBA', 'LA') or (im.mode == 'P' and 'transparency' in im.info)
        alpha_bounds = None
        min_a = None
        max_a = None
        transparent_rows_top = 0
        transparent_rows_bottom = 0
        if has_alpha:
            rgba = im.convert('RGBA')
            alpha = rgba.getchannel('A')
            alpha_bounds = alpha.getbbox()
            ext = alpha.getextrema()
            min_a, max_a = ext[0], ext[1]
            if alpha_bounds:
                transparent_rows_top = alpha_bounds[1]
                transparent_rows_bottom = im.height - alpha_bounds[3]
        info[key] = {
            'width': im.width,
            'height': im.height,
            'mode': im.mode,
            'format': im.format,
            'hasAlpha': has_alpha,
            'alphaExtrema': [min_a, max_a],
            'alphaBounds': alpha_bounds,
            'transparentRowsTop': transparent_rows_top,
            'transparentRowsBottom': transparent_rows_bottom,
            'iccProfile': bool(im.info.get('icc_profile'))
        }
    out[it['id']] = info
print(json.dumps(out))
`;
  const pyOut = execSync(`python -c ${JSON.stringify(pyCheck)}`, { encoding: 'utf8' });
  const imageMeta = JSON.parse(pyOut);

  for (const r of results) {
    r.imageMeta = imageMeta[r.id];
  }

  fs.mkdirSync(path.join(ROOT, 'research/manifests'), { recursive: true });
  fs.writeFileSync(
    path.join(ROOT, 'research/manifests/source-comparison.json'),
    JSON.stringify(results, null, 2)
  );
  console.log('Saved research/manifests/source-comparison.json');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
