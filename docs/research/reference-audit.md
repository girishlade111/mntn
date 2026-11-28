# MNTN Reference Forensic Audit

- **Primary Target**: `https://mntn.krystonschwarze.com/` (Webflow static export, published Apr 17 2020).
- **Secondary Reference**: `https://mntn.webflow.io/` (Webflow hosted version, republished Oct 04 2020 with unused `luxy.js` script).
- **Routes**: Single route `/`; all header, editorial `read more`, and footer navigation links resolve to `#` on `/` except the designer attribution (`http://krystonschwarze.com`) and `#Content` scroll-down anchor.
- **Hidden DOM Elements**: Both `.social-links` ("Follow us" + Instagram/Twitter SVGs) and `.nav-slider` (`Start`, `01`, `02`, `03`) exist in the reference HTML but are explicitly set to `display: none` in `mntn.webflow.css`.
- **Fonts**: Verified via CDP `CSS.getPlatformFontsForNode` as `Chronicle Display` (`ChronicleDisplay-Semi`, 600) aliased as `'Serif Display'` and `Gilroy` (`Gilroy-Medium` 500, `Gilroy-Bold` 700, `Gilroy-ExtraBold` 800) aliased as `'Sans Serif'`.
- **Media**: All 6 primary PNGs (`HG.png`, `MG.png`, `VG.png`, `01.png`, `02.png`, `03.png`) are SHA-256 identical between `mntn.krystonschwarze.com` and `uploads-ssl.webflow.com`.
