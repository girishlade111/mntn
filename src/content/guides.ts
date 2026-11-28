import type { GuideSectionData } from '../types/mntn';

export const GUIDE_SECTIONS: GuideSectionData[] = [
  {
    id: 'guide-01',
    number: '01',
    eyebrow: 'GEt Started',
    title: 'What level of \u00a0hiker are you?',
    body: [
      'Determining what level of hiker you are can be an important tool when planning future hikes. This hiking level guide will help you plan hikes according to different hike ratings set by various websites like All Trails and Modern Hiker. What type of hiker are you - novice, moderate, advanced moderate, expert, or expert backpacker?'
    ],
    imageWebp: '/assets/editorial/hiker-on-mountain-trail.webp',
    imagePng: '/assets/editorial/hiker-on-mountain-trail.png',
    imageAlt: 'Lone backpacker walking along a grassy mountain ridge toward distant alpine peaks under a clear sky',
    imagePosition: 'right',
    imageVariantClass: '_01',
    readMoreLabel: 'read more',
    readMoreHref: '#guide-01',
    order: 1,
    anchorId: 'guide-01'
  },
  {
    id: 'guide-02',
    number: '02',
    eyebrow: 'Hiking Essentials',
    title: 'Picking the right Hiking Gear!',
    body: [
      'The nice thing about beginning hiking is that you don\u2019t really need any special gear, you can probably get away with things you already have.',
      'Let\u2019s start with clothing. A typical mistake hiking beginners make is wearing jeans and regular clothes, which will get heavy and chafe wif they get sweaty or wet.'
    ],
    imageWebp: '/assets/editorial/alpine-rocky-ridge.webp',
    imagePng: '/assets/editorial/alpine-rocky-ridge.png',
    imageAlt: 'Rocky alpine mountain ridge surrounded by clouds and distant evergreen valleys',
    imagePosition: 'left',
    readMoreLabel: 'read more',
    readMoreHref: '#guide-02',
    order: 2,
    anchorId: 'guide-02'
  },
  {
    id: 'guide-03',
    number: '03',
    eyebrow: 'where you go is the key',
    title: 'Understand Your Map & Timing',
    body: [
      'To start, print out the hiking guide and map. If it\u2019s raining, throw them in a Zip-Lock bag. Read over the guide, study the map, and have a good idea of what to expect. I like to know what my next landmark is as I hike. For example, I\u2019ll read the guide and know that say, in a mile, I make a right turn at the junction..'
    ],
    imageWebp: '/assets/editorial/compass-mountain-navigation.webp',
    imagePng: '/assets/editorial/compass-mountain-navigation.png',
    imageAlt: 'Hand holding a black magnetic compass overlooking layered green mountain ridges and a cloudy sky',
    imagePosition: 'right',
    readMoreLabel: 'read more',
    readMoreHref: '#guide-03',
    order: 3,
    anchorId: 'guide-03'
  }
];
