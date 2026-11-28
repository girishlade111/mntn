import type { GuideSectionData } from '../../types/mntn';
import { escapeHtml } from '../common/BrandWordmark';
import { renderEditorialEyebrow } from '../common/EditorialEyebrow';
import { renderArrowIcon } from '../common/Icons';

export function renderEditorialGuideSection(guide: GuideSectionData): string {
  const isImageLeft = guide.imagePosition === 'left';
  const textColClass = isImageLeft ? 'content-text content-text--right' : 'content-text';
  const photoWrapClass = isImageLeft ? 'guide-photo-wrap--left' : 'guide-photo-wrap--right';
  const imageClass = guide.imageVariantClass ? `image ${guide.imageVariantClass}` : 'image';
  const loadingAttr = guide.order === 1 ? 'eager' : 'lazy';

  const paragraphs = guide.body.map((p) => escapeHtml(p)).join('<br>');

  return `<section id="${escapeHtml(guide.anchorId)}" class="content-wrapper content" aria-labelledby="${escapeHtml(guide.id)}-heading">
  <div class="grid">
    <div class="${textColClass}">
      <div class="count" aria-hidden="true">${escapeHtml(guide.number)}</div>
      ${renderEditorialEyebrow(guide.eyebrow)}
      <h2 id="${escapeHtml(guide.id)}-heading" class="head">${escapeHtml(guide.title)}</h2>
      <p>${paragraphs}</p>
      <a href="${escapeHtml(guide.readMoreHref)}" class="link-to hero more">
        <span>${escapeHtml(guide.readMoreLabel)}</span>
        ${renderArrowIcon('right')}
      </a>
    </div>
    <picture class="${photoWrapClass}">
      <source type="image/webp" srcset="${escapeHtml(guide.imageWebp)}">
      <img src="${escapeHtml(guide.imagePng)}" alt="${escapeHtml(guide.imageAlt)}" width="480" height="700" loading="${loadingAttr}" decoding="async" class="${imageClass}">
    </picture>
  </div>
</section>`;
}
