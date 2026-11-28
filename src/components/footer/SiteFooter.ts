import { SITE_CONFIG } from '../../config/site';
import type { FooterLinkGroupData } from '../../types/mntn';
import { escapeHtml, renderBrandWordmark } from '../common/BrandWordmark';

function renderFooterLinkGroup(group: FooterLinkGroupData): string {
  const cls = group.variantClass ? `footer-links ${group.variantClass}` : 'footer-links';
  const linksHtml = group.links
    .map(
      (link) =>
        `<a href="${escapeHtml(link.href)}" class="footer-link">${escapeHtml(link.label)}</a>`
    )
    .join('');

  return `<div class="${cls}">
  <h4>${escapeHtml(group.heading)}</h4>
  ${linksHtml}
</div>`;
}

export function renderSiteFooter(): string {
  const groupsHtml = SITE_CONFIG.footer.linkGroups.map(renderFooterLinkGroup).join('');

  return `<footer id="footer" class="footer">
  <div class="content-wrapper content footer">
    <div class="grid footer">
      <div class="footer-left">
        <div class="top">
          <a href="#hero" class="logo footer" aria-label="MNTN Back to top">
            ${renderBrandWordmark()}
          </a>
          <div class="footer-text">${escapeHtml(SITE_CONFIG.footer.statement)}</div>
        </div>
        <div class="copyright">
          ${escapeHtml(SITE_CONFIG.footer.copyright)}<br>
          ${escapeHtml(SITE_CONFIG.footer.attributionPrefix)}<a href="${escapeHtml(SITE_CONFIG.footer.designerUrl)}" target="_blank" rel="noopener noreferrer" class="author">${escapeHtml(SITE_CONFIG.footer.designerName)}</a>
        </div>
      </div>
      <div class="footer-right">
        <div class="links">
          ${groupsHtml}
        </div>
      </div>
    </div>
  </div>
</footer>`;
}
