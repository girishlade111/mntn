import { SITE_CONFIG } from '../../config/site';
import { escapeHtml } from '../common/BrandWordmark';
import { renderEditorialEyebrow } from '../common/EditorialEyebrow';
import { renderArrowIcon } from '../common/Icons';
import { renderSiteHeader } from '../navigation/SiteHeader';

export function renderLayeredMountainHero(): string {
  const layersHtml = SITE_CONFIG.hero.layers
    .map((layer) => {
      const fetchPriority = layer.id === 'hg' ? ' fetchpriority="high"' : '';
      return `<div class="${layer.className}" data-parallax-layer="${layer.id}">
  <picture>
    <source type="image/webp" srcset="${escapeHtml(layer.webpSrcSet)}" sizes="${escapeHtml(layer.sizes)}">
    <img src="${escapeHtml(layer.pngSrc)}" alt="" width="${layer.width}" height="${layer.height}" decoding="async"${fetchPriority}>
  </picture>
</div>`;
    })
    .join('');

  return `<section id="hero" class="hero-section" aria-label="Introduction">
  ${renderSiteHeader()}
  <div class="content-wrapper hero" data-parallax-hero-content>
    <div class="content-hero">
      ${renderEditorialEyebrow(SITE_CONFIG.hero.eyebrow)}
      <h1 class="h1-title">${escapeHtml(SITE_CONFIG.hero.headline)}</h1>
      <a href="${escapeHtml(SITE_CONFIG.hero.scrollDownHref)}" class="link-to hero" data-scroll-down>
        <span>${escapeHtml(SITE_CONFIG.hero.scrollDownLabel)}</span>
        ${renderArrowIcon('down')}
      </a>
    </div>
  </div>
  ${layersHtml}
  <div class="gradient-hero" aria-hidden="true"></div>
</section>`;
}
