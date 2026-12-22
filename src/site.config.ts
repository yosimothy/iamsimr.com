// One place for the facts about the site. Edit these and every page updates.
const TAGLINE = 'Field notes, ramblings & half-baked thoughts';

export const SITE = {
  name: 'Sim',
  title: `Sim. — ${TAGLINE}`,
  description: 'Field notes on project cars, dad life, and the things I build at work and at home.',
  email: 'hey@iamsimr.com',
  github: 'https://github.com/yosimothy',
  footer: ['SIM.LOG // REV 3.0', 'NO ENDLESS SCROLL.'],
};

// The photo at the top of the log. Save a new one over public/hero.jpg to change it.
// Any photo works: it's cropped to 16:7 and shown in black and white.
export const HERO = {
  src: '/hero.jpg',
  alt: 'Looking down the length of a steel bridge from underneath, above a wooded valley.',
  caption: TAGLINE,
  spinning: 'The Fall Off — J. Cole',
};

export const POSTS_PER_PAGE = 4;

export const TAGS = ['garage', 'work', 'dad life', 'note to self'] as const;
export type Tag = (typeof TAGS)[number];

// Tags with their own page. Anything else links back to the log.
export const SECTIONS = {
  garage: {
    label: 'Filter // Garage',
    title: 'Garage Notes',
    desc: 'A 2008 BMW 135i, a 2021 M5 Competition waiting its turn, and the things I tinker with around the house.',
  },
  work: {
    label: 'Filter // Work',
    title: 'Work & Industry',
    desc: 'Things I build, how they fit together, and where I think software is headed.',
  },
} satisfies Partial<Record<Tag, { label: string; title: string; desc: string }>>;
export type Section = keyof typeof SECTIONS;

export const NAV = [
  { label: 'Log', href: '/' },
  { label: 'Garage', href: '/garage/' },
  { label: 'Work', href: '/work/' },
  { label: 'Info', href: '/info/' },
];
