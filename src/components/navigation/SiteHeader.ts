import { SITE_CONFIG } from '../../config/site';
import { escapeHtml, renderBrandWordmark } from '../common/BrandWordmark';
import { renderAccountIcon } from '../common/Icons';

export function renderSiteHeader(): string {
  const navItems = SITE_CONFIG.navLinks
    .map(
      (item) => `<a href="${escapeHtml(item.href)}" class="nav-link nav">${escapeHtml(item.label)}</a>`
    )
    .join('\n');

  return `<header class="navbar">
  <div class="content-wrapper nav">
    <a href="#hero" class="logo" aria-label="MNTN Home">
      ${renderBrandWordmark()}
    </a>
    <nav class="nav-link-wrapper" aria-label="Primary navigation">
      ${navItems}
    </nav>
    <div class="account">
      <a href="${escapeHtml(SITE_CONFIG.accountLink.href)}" class="link-to hero">
        ${renderAccountIcon()}
        <span>${escapeHtml(SITE_CONFIG.accountLink.label)}</span>
      </a>
    </div>
  </div>
</header>`;
}
