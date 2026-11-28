import { escapeHtml } from './BrandWordmark';

export function renderEditorialEyebrow(text: string): string {
  return `<div class="tagline">
  <div class="tagline-line" aria-hidden="true"></div>
  <h5 class="heading-tagline">${escapeHtml(text)}</h5>
</div>`;
}
