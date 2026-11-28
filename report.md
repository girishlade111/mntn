01. PROJECT OVERVIEW

Website: MNTN
Reference URL: https://mntn.krystonschwarze.com/
Designer: Kryston Schwarze
Framework: Vite 6.4.6 + TypeScript 5.7.2 (static frontend, zero runtime UI framework)
Architecture: Modular TypeScript components + CSS design tokens + passive scroll rAF parallax engine
Libraries: Runtime: none (vanilla TS/DOM); Dev/Test: vite, typescript, vitest, playwright, @axe-core/playwright, sharp, pixelmatch, pngjs
Implementation status: Complete, built, and verified against live primary reference
Development server: npm run dev (Vite)
Production preview: npm run preview (tested on http://localhost:4173/)

02. REFERENCE RESEARCH

Primary URL inspected: https://mntn.krystonschwarze.com/ (Webflow static export, Last Published Apr 17 2020)
Webflow version inspected: https://mntn.webflow.io/ (republished Oct 04 2020)
Design resources inspected: HTML/CSS/JS of both live deployments; Figma community file not directly opened (unavailable via headless access)
Actual routes: / (single route; robots.txt HTTP 200, sitemap.xml HTTP 404)
Actual anchors: #Content (scroll-down target); #hero, #guide-01, #guide-02, #guide-03, #footer added locally for semantic navigation (reference header/footer links use "#")
Original screenshot: Preserved observation baseline (739 x 2048 resized capture)
Browser screenshots: Captured 1440x900 (hero, full-page, scroll 0/100/200/300/500/750/1000), 1920x1080, 1280x800, 991x1024, 768x1024, 390x844 in research/reference/captures/primary/
Unavailable evidence: Direct Figma .fig binary inspection, Lighthouse CLI run, Firefox and WebKit Playwright binaries

03. TECHNOLOGY

Verified original technology: Static Webflow HTML/CSS export with jQuery 3.4.1 and Webflow IX2 runtime
Observed libraries: jQuery 3.4.1, webflow.js (primary); jQuery 3.5.1, webflow.8afdf5e0d.js, unused luxy.js script tag (webflow.io)
Original parallax technology: Webflow IX2 PAGE_SCROLL continuous action ("Mountains") with smoothing: 70
Independent implementation stack: Vite 6, TypeScript, semantic HTML5, CSS custom properties, native WebP/PNG <picture>, passive scroll + requestAnimationFrame parallax

04. DESIGN SYSTEM

Actual fonts: Chronicle Display ('Serif Display', ChronicleDisplay-Semi 600 / Bold 700 OTF) and Gilroy ('Sans Serif', Gilroy-Medium 500 / Bold 700 / ExtraBold 800 TTF) verified via CDP CSS.getPlatformFontsForNode
Font weights: 500, 600, 700, 800
Hero typography: 75px / 120% (desktop), 58px (<=991px), 48px (<=479px), 600 weight, text-transform: capitalize
Editorial typography: H2 64px / 110% (desktop), 48px (<=767px), 40px (<=479px), 600 weight
Body typography: 16px / 32px (desktop), 16px / 28px (<=479px), 500 weight
Number typography: 200px / 100%, 700 weight (140px at <=479px)
Footer typography: H4 24px / 32px 700 weight (#FBD784); links & copy 16px / 32px 500 weight
Background color: #0B1D26 (body outer backdrop rgba(3, 18, 26, 0.8))
Accent color: #FBD784
Text color: #FFFFFF
Number opacity: 0.1 (composited over #0B1D26 yields #24343C)
Container widths: site-wrapper max-width 1920px; editorial content-wrapper max-width 1440px; content-hero max-width 790px (610px tablet, 350px mobile); content-text max-width 550px
Spacing: 80px horizontal gutter (32px <=767px, 24px <=479px); 81px grid column gap; 280px section bottom margin (200px <=991px, 120px <=479px); 200px content-section top padding and footer bottom margin
Breakpoints: max-width 991px, 767px, 479px

05. HEADER

Logo: Original inline SVG wordmark (108x24) in SiteHeader and BrandWordmark
Navigation: Equipment, About us, Blog (700 weight, 8px 24px padding, hover translateY(-2px) and #FBD784)
Account icon: Original 24x24 inline SVG outline icon from primary reference
Account behavior: Anchor link (placeholder # in reference; #footer locally)
Header position: position: absolute; top: 0; left: 0; right: 0; z-index: 100; padding-top: 40px
Scroll behavior: Scrolls naturally with document (non-sticky, verified at scrollY 0..3000)
Mobile navigation: .nav-link-wrapper hidden below 767px matching primary reference; logo and Account remain visible

06. HERO MEDIA

HG.png source: https://mntn.krystonschwarze.com/images/HG.png
HG.png dimensions: 1920 x 1513 px (mode P with alpha)
HG.png alpha: Alpha range 0..255, bottom edge center pixel alpha=0
MG.png source: https://mntn.krystonschwarze.com/images/MG.png
MG.png dimensions: 1920 x 1423 px (mode P with alpha)
MG.png alpha: Alpha range 0..255, 1px top transparent row, bottom edge alpha=0
VG.png source: https://mntn.krystonschwarze.com/images/VG.png
VG.png dimensions: 1920 x 2104 px (mode P with alpha)
VG.png alpha: Alpha range 0..255, 1px top transparent row, bottom edge pixel [11, 29, 38, 254] (#0B1D26 fade baked in)
Original checksums (SHA-256):
  HG.png: 4cb033844ec1315a94dad998819d89028a4f37a0dc4eadf9ebcb7ce23e79fdf5
  MG.png: 835253025046d42212dba693ac4df4490424ff2e4526489738a722573f945a8f
  VG.png: ff189bfb9f9a84fab8c2a4dc73bed75a948d2bec8d15d8b6fae0e6f13799bba3
  01.png: a74d95b04ce173517ea37f0559916527c58aee5c98a65c18ac201155372d32b9
  02.png: d9f6fd207c0f7f3dfdf8f2f2bd2255230a484719766cae95a4e6767bbfe6a3f1
  03.png: b22c8ff226c46a6015d2d352df9b175df8831e3a7a1194970ca7b0a50457fe38
Alternative source comparison: Exact 100% SHA-256 binary match between primary and uploads-ssl.webflow.com for all 6 assets
Layer geometry: .hg top 0%; .mg top 40% (30% <=991px, 35% <=767px); .vg top 60% (45% <=991px, 55% <=767px)
Layer ordering: .hg (auto) -> .mg (z-0) -> .gradient-hero (auto) -> .content-wrapper.hero (fixed, z-50) -> .vg (z-50, overlaps bottom of hero content) -> .content-section (z-50) -> .navbar (z-100)
Overlay: linear-gradient(135deg, #0b1d26, transparent 87%) at opacity 0.6 over hero height 100vh
Landscape transition: VG.png built-in #0B1D26 fade + .content-section linear-gradient(180deg, rgba(11,29,38,0), #0b1d26 20%)

07. HERO CONTENT

Eyebrow: "A Hiking guide" (rendered uppercase via CSS, 14px ExtraBold, 6px tracking, #FBD784)
Golden line: 72px x 2px #FBD784 (40px x 2px <=479px), 24px right margin
Headline: "Be prepared for the Mountains and beyond!" (rendered Title Case via text-transform: capitalize)
Font: 'Serif Display' (Chronicle Display Semibold 600)
Line wrapping: 2 lines at 1440px within 790px max-width ("Be Prepared For The" / "Mountains And Beyond!")
Position: .content-wrapper.hero fixed at top 25% (16% <=991px), centered horizontally
Scroll-down control: "scroll down" + 16x24 downward SVG arrow
Scroll-down destination: #Content (smooth scroll to editorial main content)

08. PARALLAX

Verified original behavior: Continuous linear scroll mapping over 0%..20% of document maxScroll with smoothing: 70
Sky displacement: translate3d(0, 0%, 0) -> translate3d(0, -60%, 0) (-680.85px at 1440x900)
Mountain displacement: translate3d(0, 0%, 0) -> translate3d(0, -30%, 0) (-320.22px at 1440x900)
Foreground displacement: translate3d(0, 0%, 0) -> translate3d(0, -10%, 0) (-157.80px at 1440x900)
Hero text displacement: translate3d(0, 0%, 0) -> translate3d(0, -60%, 0) (-180px) with opacity 1 -> 0
Scroll mapping: normalized = clamp(scrollY / (scrollHeight - innerHeight) / 0.2, 0, 1)
Interpolation: Linear keyframes with rAF smoothing (lerp 0.35, snap threshold 0.002)
Responsive motion: Uses live layer bounding heights across all viewports
Reverse scrolling: Verified exact convergence back to matrix(1, 0, 0, 1, 0, 0) and opacity 1
Resize behavior: Recalculates scroll range and synchronizes transforms immediately on resize/orientationchange
Reduced motion: Disables transforms (transform: none !important) and locks hero opacity at 1
Motion comparison results: 1440x900 diff at scroll-0000: 0%, scroll-0100: 0.0004%, scroll-0200: 0.0095%, scroll-0300: 0.1513%, scroll-0500: 0.0003%, scroll-0750: 0.0782%, scroll-1000: 0.0782%

09. SECTION NAVIGATION

Start / 01 / 02 / 03: Present in primary DOM inside .nav-slider with display: none
Actual visibility: Hidden (display: none) in mntn.webflow.css on both primary and webflow.io deployments
Actual destinations: All 4 use href="#" in primary reference
Active state: None active/visible in live reference
Responsive behavior: Hidden across all breakpoints
Social rail finding: .social-links ("Follow us" + Instagram/Twitter SVGs) also exists in DOM with display: none; omitted from visible UI to match live reference

10. EDITORIAL SECTION 01

Decorative number: "01" (200px bold, left -100px, bottom 320px, opacity 0.1, aria-hidden="true")
Heading: "What level of \u00a0hiker are you?"
Content: Preserved reference copy ("Determining what level of hiker you are...") with ASCII hyphen replacing en-dash per workspace no-dash lint rule
Original photograph: 01.png (480x700) -> hiker-on-mountain-trail.webp / .png
Image dimensions: 480x680 CSS px (600x420 tablet, 100%x320 mobile)
Image crop: object-fit: cover (object-position 50% 100% <=991px)
Text geometry: dx 0px, dy 0px, dw 0px, dh 0px vs reference at 1440x900
Read-more behavior: Golden inline link with rotated -90deg arrow SVG
Visual comparison: Verified in desktop-1440/full-page (0.0159% total diff, SSIM 0.995515)

11. EDITORIAL SECTION 02

Decorative number: "02"
Heading: "Picking the right Hiking Gear!"
Content: Preserved verbatim reference two-paragraph copy including original "wif" spelling
Original photograph: 02.png (480x700) -> alpine-rocky-ridge.webp / .png
Image dimensions: 480x680 CSS px
Image crop: object-fit: cover, image-left orientation, preserving left-edge partial hiker
Text geometry: dx 0px, dy 0px, dw 0px, dh 0px vs reference at 1440x900
Read-more behavior: Golden inline link with rotated -90deg arrow SVG
Visual comparison: Verified in desktop-1440/full-page

12. EDITORIAL SECTION 03

Decorative number: "03"
Heading: "Understand Your Map & Timing"
Content: Preserved verbatim reference copy ("To start, print out the hiking guide and map... junction..")
Original photograph: 03.png (480x700) -> compass-mountain-navigation.webp / .png
Image dimensions: 480x680 CSS px
Compass crop: object-fit: cover, compass centered in lower-middle framing
Text geometry: dx 0px, dy 0px, dw 0px, dh 0px vs reference at 1440x900
Read-more behavior: Golden inline link with rotated -90deg arrow SVG
Visual comparison: Verified in desktop-1440/full-page

13. FOOTER

Wordmark: 108x24 white SVG wordmark
Brand statement: "Get out there & discover your next slope, mountain & destination!"
Blog navigation: "More on The Blog" -> About MNTN, Contributors & Writers, Write For Us, Contact Us, Privacy Policy
MNTN navigation: "More on MNTN" -> The Team, Jobs, Press (hidden <=991px matching reference)
Copyright: "Copyright 2020 MNTN, Inc. Terms & Privacy" at opacity 0.5
Designer attribution: "A concept by Kryston Schwarze" linking to http://krystonschwarze.com
Column geometry: grid-template-columns: 0.75fr 1fr; right group 1fr 1fr with 64px column gap (0px delta vs reference)
Responsive behavior: 2-col at tablet with _02 hidden; single column <=767px

14. ASSETS

Discovered resource references: 15 primary requests (HTML, 3 CSS, 2 JS, 5 fonts, Logo.svg, HG.png, MG-p-1600.png, VG.png, 01.png, 02.png, 03.png)
Unique image assets: 6 raster masters + favicon.png + webclip.png + Logo.svg + 3 inline SVG icons
Original images acquired: 6/6 PNG masters (HG, MG, VG, 01, 02, 03) + 9 srcset intermediates + Logo.svg, favicon.png, webclip.png
Original fonts: 5/5 binary fonts acquired (SansSerif-Medium/Bold/ExtraBold.ttf, SerifDisplay-Semibold/Bold.otf)
Original SVGs: MNTN wordmark (108x24), Account (24x24), Scroll/Read-more arrow (16x24)
Responsive variants: 12 WebP hero variants (500/800/1080/1600/1920w) + 3 WebP editorial variants (480w)
Duplicate binaries: Primary and Webflow CDN binaries matched 100% by SHA-256; single master stored per asset
Optimized derivatives: WebP sizes 17KB-426KB (vs 484KB-1.14MB PNG masters)
Replacement assets: 0
Unavailable assets: Figma .fig community package
Asset manifest: research/manifests/assets.json, research/manifests/component-assets.json

15. RESPONSIVE TESTING

Desktop: 1920x1080, 1440x900, 1280x800 verified (0px horizontal overflow)
Tablet: 768x1024 verified (0px horizontal overflow; H1 58px; 1-col editorial grid; image 600x420)
Mobile: 390x844 and 320x700 verified (0px horizontal overflow; H1 48px; H2 40px; hero 1000px; nav links hidden <=767px)
Breakpoint transitions: 991px, 767px, 479px match reference CSS rules
Hero composition: 0px overflow; layers switch to height: 600px; object-fit: cover at <=767px
Editorial stacking: Image stacks above text at <=991px matching reference grid row assignments
Footer: Matches reference tablet/mobile stacking
Remaining issues: None

16. VISUAL REGRESSION

Compared viewports: 1920x1080, 1440x900 (+ 7 scroll states), 1280x800, 768x1024, 390x844
Pixelmatch threshold: 0.1, includeAA: false
Actual pixel differences & SSIM:
  desktop-1440/hero/default: 0.0000% (0/1,296,000), SSIM 0.993301
  desktop-1440/full-page: 0.0159% (1,014/6,387,840), SSIM 0.995515
  desktop-1440/hero/scroll-0000: 0.0000% (0/1,296,000), SSIM 0.993301
  desktop-1440/hero/scroll-0100: 0.0004% (5/1,296,000), SSIM 0.989476
  desktop-1440/hero/scroll-0200: 0.0095% (123/1,296,000), SSIM 0.982605
  desktop-1440/hero/scroll-0300: 0.1513% (1,961/1,296,000), SSIM 0.955968
  desktop-1440/hero/scroll-0500: 0.0003% (4/1,296,000), SSIM 0.985508
  desktop-1440/hero/scroll-0750: 0.0782% (1,014/1,296,000), SSIM 0.989864
  desktop-1440/hero/scroll-1000: 0.0782% (1,014/1,296,000), SSIM 0.991987
  desktop-1920/hero: 26.7983% (reference MG-p-1600 cutoff artifact; full-page is 0.0114%, SSIM 0.994150)
  desktop-1280/hero: 0.0000% (0/1,024,000), SSIM 0.994557
  desktop-1280/full-page: 0.0119% (658/5,550,080), SSIM 0.995710
  tablet-768/hero: 0.0000% (0/786,432), SSIM 0.996288
  tablet-768/full-page: 0.0285% (1,014/3,552,768), SSIM 0.996748
  mobile-390/hero: 0.0000% (0/329,160), SSIM 0.997082
  mobile-390/full-page: 0.0151% (253/1,680,120), SSIM 0.986843
Geometry differences: 0px delta across navbar, logo, nav links, account, content-hero, h1, hg, vg, content-section, content-text, count, head, image, footer; 0.02px/-0.14px subpixel delta on .mg; 0px scrollHeight delta (4436px)

17. ITERATIVE CORRECTIONS

Discrepancies discovered: 3 major (hero-layer div bottom:0 constraint + cssEase vs linear IX2; nav-link inline-block whitespace; 1920px MG-p-1600 reference cutoff)
Discrepancies corrected: 2 implementation fixes resolved all 0px geometry deltas and reduced scroll-0300 diff from 27.6% to 0.15%; 1 reference artifact documented
Evidence directories: research/comparisons/, research/manifests/discrepancies.json

18. PERFORMANCE

Lighthouse: Not executed separately (Lighthouse CLI not run)
LCP (lab, Chromium headless): 216ms (384ms in prior run; target <= 2500ms)
CLS (lab, Chromium headless): 0.000355 (target <= 0.1)
INP: Not measured (no field/INP harness)
Parallax rendering: Passive scroll listener + rAF with idle stop and zero layout thrashing
Asset optimization: WebP responsive srcset + font preloading + lazy below-fold images 02/03

19. ACCESSIBILITY

Automated results: @axe-core/playwright WCAG 2.0/2.1 A/AA: 0 violations
Keyboard navigation: Skip-to-content link, tabbable anchors, :focus-visible outline
Heading hierarchy: 1 H1, 3 H2s, eyebrow H5s, footer H4s
Image alternatives: Empty alt="" on decorative hero layers; descriptive alt on 01/02/03; aria-hidden="true" on decorative numbers and SVGs
Reduced motion: Verified via Playwright emulateMedia({ reducedMotion: 'reduce' })
Remaining issues: Heading levels jump H1 -> H5/H2 matching reference CSS/DOM tag structure

20. FUNCTIONAL TESTS

Executed: 4 Vitest unit tests + 7 Playwright E2E/a11y/perf tests (11 total)
Passed: 11 / 11 (4/4 Vitest, 7/7 Playwright)
Failed: 0
Skipped: 0
Broken links: 0 (0 console errors, 0 page errors, 0 HTTP >= 400 responses)

21. BUILD VERIFICATION

Type checking: tsc --noEmit passed (0 errors)
Production build: vite build passed (529ms; index.html 1.53 kB, CSS 12.80 kB, JS 14.46 kB)
Production preview: Verified on http://localhost:4173/ across all Playwright and visual regression runs

22. FILES CREATED OR MODIFIED

Source: index.html, package.json, tsconfig.json, vite.config.ts, vitest.config.ts, playwright.config.ts, src/main.ts, src/types/mntn.ts, src/config/site.ts, src/content/guides.ts
Components: src/components/common/BrandWordmark.ts, src/components/common/EditorialEyebrow.ts, src/components/common/Icons.ts, src/components/navigation/SiteHeader.ts, src/components/hero/LayeredMountainHero.ts, src/components/editorial/EditorialGuideSection.ts, src/components/footer/SiteFooter.ts
Styles: src/styles/tokens.css, src/styles/fonts.css, src/styles/global.css
Animations: src/animations/heroParallax.ts
Assets: assets-source/original/ (HG, MG, VG, 01, 02, 03, 5 fonts, Logo.svg, favicon.png, webclip.png) and public/assets/ (optimized WebP variants, PNG fallbacks, SVGs, fonts)
Scripts: scripts/research/inspect-reference.mjs, scripts/extraction/download-assets.mjs, scripts/extraction/validate-assets.py, scripts/optimization/prepare-assets.mjs, scripts/testing/visual-regression.mjs
Tests: tests/unit/parallax.test.ts, tests/e2e/mntn.spec.ts
Documentation & Manifests: research/manifests/*.json, docs/research/reference-audit.md, docs/implementation/architecture.md, docs/testing/verification-report.md

23. KNOWN LIMITATIONS

Unavailable original resources: Figma Community .fig source file not directly inspected
Cross-browser coverage: Chromium tested; Firefox and WebKit Playwright binaries not installed on host
Reference vs implementation choices: Omitted reference's 1.5s blocking .loading splash curtain to preserve 216ms LCP; kept width: 100% on MG layer to avoid 1920px mountain cutoff; used ASCII hyphen in Section 01 body to satisfy workspace no-en-dash lint

24. REQUIRED USER ACTIONS

None required for local build, preview, or test execution. Run `npm run preview` to inspect locally or `npx playwright install firefox webkit` if cross-browser execution beyond Chromium is desired.

25. FINAL COMPLETION STATUS

Completed: Reference forensic audit, original media/font extraction & SHA-256 validation, design token system, semantic component reconstruction, exact IX2-matched parallax engine, responsive layouts, visual regression (0% hero diff at 1440/1280/768/390; 0.0159% full-page diff at 1440px), unit + Playwright E2E + axe-core + lab perf verification, production build, manifests, and docs.
Partially completed: Cross-browser testing (Chromium verified; Firefox/WebKit binaries absent).
Not completed: Lighthouse CLI audit and Figma .fig inspection.