import type { FooterLinkGroupData, HeroLayerSource, NavLinkItem } from '../types/mntn';

export const SITE_CONFIG = {
  name: 'MNTN',
  title: 'MNTN | Landing Page',
  description: 'This is a concept for a blog landing page about hiking and traveling. By Kryston Schwarze.',
  referenceUrl: 'https://mntn.krystonschwarze.com/',
  themeColor: '#0B1D26',
  navLinks: [
    { label: 'Equipment', href: '#guide-02' },
    { label: 'About us', href: '#guide-01' },
    { label: 'Blog', href: '#guide-03' }
  ] satisfies NavLinkItem[],
  accountLink: {
    label: 'Account',
    href: '#footer'
  } satisfies NavLinkItem,
  hero: {
    eyebrow: 'A Hiking guide',
    headline: 'Be prepared for the Mountains and beyond!',
    scrollDownLabel: 'scroll down',
    scrollDownHref: '#Content',
    layers: [
      {
        id: 'hg',
        className: 'hero-layer hg',
        pngSrc: '/assets/hero/sky-hg.png',
        webpSrcSet:
          '/assets/hero/sky-hg-500.webp 500w, /assets/hero/sky-hg-800.webp 800w, /assets/hero/sky-hg-1080.webp 1080w, /assets/hero/sky-hg-1920.webp 1920w',
        sizes: '(max-width: 1920px) 100vw, 1920px',
        width: 1920,
        height: 1513
      },
      {
        id: 'mg',
        className: 'hero-layer mg',
        pngSrc: '/assets/hero/mountains-mg.png',
        webpSrcSet:
          '/assets/hero/mountains-mg-500.webp 500w, /assets/hero/mountains-mg-800.webp 800w, /assets/hero/mountains-mg-1080.webp 1080w, /assets/hero/mountains-mg-1600.webp 1600w, /assets/hero/mountains-mg-1920.webp 1920w',
        sizes: '(max-width: 1920px) 100vw, 1920px',
        width: 1920,
        height: 1423
      },
      {
        id: 'vg',
        className: 'hero-layer vg',
        pngSrc: '/assets/hero/foreground-vg.png',
        webpSrcSet:
          '/assets/hero/foreground-vg-500.webp 500w, /assets/hero/foreground-vg-800.webp 800w, /assets/hero/foreground-vg-1920.webp 1920w',
        sizes: '(max-width: 1920px) 100vw, 1920px',
        width: 1920,
        height: 2104
      }
    ] satisfies HeroLayerSource[]
  },
  footer: {
    statement: 'Get out there & discover your next slope, mountain & destination!',
    copyright: 'Copyright 2020 MNTN, Inc. Terms & Privacy',
    attributionPrefix: 'A concept by ',
    designerName: 'Kryston Schwarze',
    designerUrl: 'http://krystonschwarze.com',
    linkGroups: [
      {
        id: 'blog',
        heading: 'More on The Blog',
        links: [
          { label: 'About MNTN', href: '#guide-01' },
          { label: 'Contributors & Writers', href: '#guide-01' },
          { label: 'Write For Us', href: '#guide-02' },
          { label: 'Contact Us', href: '#guide-03' },
          { label: 'Privacy Policy', href: '#footer' }
        ]
      },
      {
        id: 'mntn',
        heading: 'More on MNTN',
        variantClass: '_02',
        links: [
          { label: 'The Team', href: '#guide-01' },
          { label: 'Jobs', href: '#guide-02' },
          { label: 'Press', href: '#guide-03' }
        ]
      }
    ] satisfies FooterLinkGroupData[]
  }
} as const;
