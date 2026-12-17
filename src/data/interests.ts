// Mindset, anime and sport shown in the Off the Clock panel.
// Entries marked DRAFT have placeholder wording: replace with your own.

export interface AnimePick {
  id: string;
  title: string;
  /** What it taught you / why it stays with you. */
  meaning: string;
  /** Path under /public, e.g. '/anime/blue-lock.webp'. */
  poster: string;
  mustWatch?: boolean;
}

export interface SportPick {
  id: string;
  name: string;
  role: string;
  motto: string;
  /** Path under /public. */
  logo?: string;
  /** Text mark used when there is no logo. */
  mark?: string;
}

export const MINDSET = {
  label: 'Kaiser mentality · the blue rose',
  source: 'Michael Kaiser · Blue Lock',
  quote:
    'The blue rose represents the impossible made possible: thriving against all odds and proving that even what the world calls unattainable can become reality.',
} as const;

export const ANIME_PICKS: readonly AnimePick[] = [
  {
    id: 'vinland-saga',
    title: 'Vinland Saga',
    mustWatch: true,
    meaning:
      'True strength is having the power to hurt others and choosing not to. A person without enemies is the ultimate ideal.',
    poster: '/anime/vinland-saga.webp',
  },
  {
    id: 'blue-lock',
    title: 'Blue Lock',
    meaning: 'Improve every single match. Ego is fuel.',
    poster: '/anime/blue-lock.webp',
  },
  {
    id: 'berserk',
    title: 'Berserk',
    meaning: 'No matter how cruel life becomes, never surrender your identity, dreams, or will to survive.',
    poster: '/anime/berserk.webp',
  },
  {
    id: 'jujutsu-kaisen',
    title: 'Jujutsu Kaisen',
    meaning:
      "Strength doesn't define your humanity. What you choose to protect, and the legacy you leave behind, does.",
    poster: '/anime/jujutsu-kaisen.webp',
  },
  {
    id: 'attack-on-titan',
    title: 'Attack on Titan',
    meaning: 'Keep moving forward, whatever the cost.', // DRAFT
    poster: '/anime/attack-on-titan.webp',
  },
  {
    id: 'black-clover',
    title: 'Black Clover',
    meaning: 'Zero magic to start. I started with zero code.',
    poster: '/anime/black-clover.webp',
  },
  {
    id: 'record-of-ragnarok',
    title: 'Record of Ragnarok',
    meaning: 'Humans vs gods. Underdogs still fight.', // DRAFT
    poster: '/anime/record-of-ragnarok.webp',
  },
  {
    id: 'dragon-ball-z',
    title: 'Dragon Ball Z',
    meaning: 'Every limit is the start of a new training arc.', // DRAFT
    poster: '/anime/dragon-ball-z.webp',
  },
  {
    id: 'naruto',
    title: 'Naruto',
    meaning: 'No one believed in him. He outworked them all.', // DRAFT
    poster: '/anime/naruto.webp',
  },
];

export const SPORT_PICKS: readonly SportPick[] = [
  { id: 'real-madrid', name: 'Real Madrid', role: 'Favourite club', motto: 'Hala Madrid', logo: '/logos/real-madrid.webp' },
  { id: 'rcb', name: 'Royal Challengers Bengaluru', role: 'IPL', motto: 'Play Bold', logo: '/logos/rcb.webp' },
  { id: 'cr7', name: 'Cristiano Ronaldo', role: 'Idol', motto: 'Talent without hard work is nothing', mark: 'CR7' },
];
