# MNTN Verification Report

## Geometry Comparison (`1440x900`)
- Total document height: `4436px` reference vs `4436px` implementation (`0px` delta).
- Header (`.navbar`, `.logo`, `.nav-link.nav`, `.account`): `0px` delta (`dx: 0, dy: 0, dw: 0, dh: 0`).
- Hero layers (`.hg`, `.mg`, `.vg`) & copy (`.content-hero`, `.h1-title`): `0px` delta on `.hg`/`.vg`/copy; `dw: 0.02px, dh: -0.14px` on `.mg`.
- Editorial sections (`.content-section`, `.content-text`, `.count`, `.head`, `.image`): `0px` delta.
- Footer (`.footer`, `.grid.footer`, `.footer-left`, `.footer-right`): `0px` delta.

## Visual Regression (Pixelmatch threshold `0.1`, SSIM 8x8 luminance)
- `desktop-1440/hero/default`: `0%` diff (`0/1296000`), SSIM `0.993301`
- `desktop-1440/full-page`: `0.0159%` diff (`1014/6387840`), SSIM `0.995515`
- `desktop-1440/hero/scroll-0100`: `0.0004%` diff (`5/1296000`), SSIM `0.989476`
- `desktop-1440/hero/scroll-0200`: `0.0095%` diff (`123/1296000`), SSIM `0.982605`
- `desktop-1440/hero/scroll-0300`: `0.1513%` diff (`1961/1296000`), SSIM `0.955968`
- `desktop-1440/hero/scroll-0500`: `0.0003%` diff (`4/1296000`), SSIM `0.985508`
- `desktop-1440/hero/scroll-0750`: `0.0782%` diff (`1014/1296000`), SSIM `0.989864`
- `desktop-1440/hero/scroll-1000`: `0.0782%` diff (`1014/1296000`), SSIM `0.991987`
- `desktop-1920/full-page`: `0.0114%` diff (`1014/8862720`), SSIM `0.994150`
- `desktop-1280/hero`: `0%` diff (`0/1024000`), SSIM `0.994557`
- `desktop-1280/full-page`: `0.0119%` diff (`658/5550080`), SSIM `0.995710`
- `tablet-768/hero`: `0%` diff (`0/786432`), SSIM `0.996288`
- `tablet-768/full-page`: `0.0285%` diff (`1014/3552768`), SSIM `0.996748`
- `mobile-390/hero`: `0%` diff (`0/329160`), SSIM `0.997082`
- `mobile-390/full-page`: `0.0151%` diff (`253/1680120`), SSIM `0.986843`

## Accessibility & Performance (Chromium Headless)
- `axe-core` WCAG 2.0/2.1 A/AA: `0` violations.
- Lab `LCP`: `384ms`; Lab `CLS`: `0.000355`.
