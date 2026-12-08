// States where AssetLift Lending does NOT lend. Owner decision Dec 7, 2026:
// Arizona and Utah removed from the lending footprint (joins AK, ND, SD, VT).
// Anything filtered by these slugs drops out of STATES, CITIES, generated
// pages and the sitemap; their old URLs redirect (see next.config.ts).
export interface NonLendingState {
  name: string;
  abbreviation: string;
  slug: string;
}

export const NON_LENDING_STATES: NonLendingState[] = [
  { name: 'Alaska', abbreviation: 'AK', slug: 'alaska' },
  { name: 'Arizona', abbreviation: 'AZ', slug: 'arizona' },
  { name: 'North Dakota', abbreviation: 'ND', slug: 'north-dakota' },
  { name: 'South Dakota', abbreviation: 'SD', slug: 'south-dakota' },
  { name: 'Utah', abbreviation: 'UT', slug: 'utah' },
  { name: 'Vermont', abbreviation: 'VT', slug: 'vermont' },
];

export const NON_LENDING_STATE_SLUGS = new Set(NON_LENDING_STATES.map((s) => s.slug));

// States removed from the footprint after their pages were live; their URLs
// are redirected rather than left to 404.
export const REMOVED_STATE_SLUGS = ['arizona', 'utah'] as const;

export const REMOVED_BLOG_SLUGS = [
  'real-estate-investor-guide-arizona',
  'real-estate-investor-guide-utah',
  'fix-and-flip-loans-in-arizona',
  'dscr-loans-in-arizona',
  'fix-and-flip-loans-phoenix-az',
  'bridge-loans-phoenix-az',
  'dscr-loans-phoenix-az',
] as const;

export const REMOVED_CITY_BLOG_SLUGS = [
  'hard-money-loans-phoenix-az',
  'hard-money-loans-tucson-az',
  'hard-money-loans-mesa-az',
  'hard-money-loans-scottsdale-az',
  'hard-money-loans-chandler-az',
  'hard-money-loans-salt-lake-city-ut',
] as const;
