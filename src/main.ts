import './styles/tokens.css';
import './styles/fonts.css';
import './styles/global.css';

import { GUIDE_SECTIONS } from './content/guides';
import { renderLayeredMountainHero } from './components/hero/LayeredMountainHero';
import { renderEditorialGuideSection } from './components/editorial/EditorialGuideSection';
import { renderSiteFooter } from './components/footer/SiteFooter';
import { initHeroParallax } from './animations/heroParallax';

export function mountApp(root: HTMLElement): () => void {
  const sectionsHtml = GUIDE_SECTIONS.map(renderEditorialGuideSection).join('');

  root.innerHTML = `<a href="#Content" class="skip-link">Skip to content</a>
<div class="site-wrapper">
  ${renderLayeredMountainHero()}
  <main id="Content" class="content-section">
    ${sectionsHtml}
  </main>
  ${renderSiteFooter()}
</div>`;

  const cleanupParallax = initHeroParallax({
    sky: root.querySelector<HTMLElement>('[data-parallax-layer="hg"]'),
    mountains: root.querySelector<HTMLElement>('[data-parallax-layer="mg"]'),
    foreground: root.querySelector<HTMLElement>('[data-parallax-layer="vg"]'),
    heroContent: root.querySelector<HTMLElement>('[data-parallax-hero-content]')
  });

  return () => {
    cleanupParallax();
  };
}

const appRoot = document.getElementById('app');
if (appRoot) {
  mountApp(appRoot);
}
