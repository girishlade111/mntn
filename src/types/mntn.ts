export interface NavLinkItem {
  label: string;
  href: string;
  ariaLabel?: string;
}

export interface FooterLinkGroupData {
  id: string;
  heading: string;
  variantClass?: string;
  links: NavLinkItem[];
}

export interface GuideSectionData {
  id: string;
  number: '01' | '02' | '03';
  eyebrow: string;
  title: string;
  body: string[];
  imageWebp: string;
  imagePng: string;
  imageAlt: string;
  imagePosition: 'left' | 'right';
  imageVariantClass?: string;
  readMoreLabel: string;
  readMoreHref: string;
  order: number;
  anchorId: string;
}

export interface HeroLayerSource {
  id: 'hg' | 'mg' | 'vg';
  className: string;
  pngSrc: string;
  webpSrcSet: string;
  sizes: string;
  width: number;
  height: number;
}
