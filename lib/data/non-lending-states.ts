// States where AssetLift Lending does NOT lend.
// Source: "Owner instruction via Instinct WhatsApp Dec 7, 2026, about 11:19 PM:
// business-purpose loans only; states requiring a license for business-purpose
// lending are out." Removed from the marketing footprint in this change:
// Arizona, California, Minnesota, Nevada, Oregon, Utah. Already excluded:
// Alaska, North Dakota, South Dakota, Vermont. 50 - 10 = 40.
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
  { name: 'California', abbreviation: 'CA', slug: 'california' },
  { name: 'Minnesota', abbreviation: 'MN', slug: 'minnesota' },
  { name: 'Nevada', abbreviation: 'NV', slug: 'nevada' },
  { name: 'North Dakota', abbreviation: 'ND', slug: 'north-dakota' },
  { name: 'Oregon', abbreviation: 'OR', slug: 'oregon' },
  { name: 'South Dakota', abbreviation: 'SD', slug: 'south-dakota' },
  { name: 'Utah', abbreviation: 'UT', slug: 'utah' },
  { name: 'Vermont', abbreviation: 'VT', slug: 'vermont' },
];

export const NON_LENDING_STATE_SLUGS = new Set(NON_LENDING_STATES.map((s) => s.slug));

// Marketed states where DSCR loans on 1-4 family rentals are not offered.
// Pages for these states leave DSCR out of the products they present
// (see /state-disclosures for the state's borrower-scope note).
export const DSCR_EXCLUDED_STATE_SLUGS = new Set<string>(['idaho']);

// States removed from the footprint after their pages were live; their URLs
// are redirected rather than left to 404.
export const REMOVED_STATE_SLUGS = ['arizona', 'utah', 'california', 'minnesota', 'nevada', 'oregon'] as const;

export const REMOVED_BLOG_SLUGS = [
  'real-estate-investor-guide-arizona',
  'real-estate-investor-guide-utah',
  'fix-and-flip-loans-in-arizona',
  'dscr-loans-in-arizona',
  'fix-and-flip-loans-phoenix-az',
  'bridge-loans-phoenix-az',
  'dscr-loans-phoenix-az',
  // California, Minnesota, Nevada, Oregon
  'real-estate-investor-guide-california',
  'real-estate-investor-guide-minnesota',
  'real-estate-investor-guide-nevada',
  'real-estate-investor-guide-oregon',
  'fix-and-flip-loans-in-california',
  'fix-and-flip-loans-in-nevada',
  'dscr-loans-in-california',
  'dscr-loans-in-nevada',
  'fix-and-flip-loans-los-angeles-ca',
  'fix-and-flip-loans-san-diego-ca',
  'fix-and-flip-loans-sacramento-ca',
  'fix-and-flip-loans-las-vegas-nv',
  'fix-and-flip-loans-minneapolis-mn',
  'fix-and-flip-loans-portland-or',
  'dscr-loans-los-angeles-ca',
  'dscr-loans-san-diego-ca',
  'dscr-loans-sacramento-ca',
  'dscr-loans-las-vegas-nv',
  'dscr-loans-minneapolis-mn',
  'dscr-loans-portland-or',
  'bridge-loans-los-angeles-ca',
  'bridge-loans-san-diego-ca',
  'bridge-loans-sacramento-ca',
  'bridge-loans-las-vegas-nv',
  'bridge-loans-minneapolis-mn',
  'bridge-loans-portland-or',
  'investor-outlook-los-angeles-ca',
  'investor-outlook-san-diego-ca',
] as const;

// Removed geo answer pages; their URLs redirect to /markets (see next.config.ts).
export const REMOVED_ANSWER_SLUGS = ['hard-money-lenders-arizona', 'hard-money-lenders-california'] as const;

export const REMOVED_CITY_BLOG_SLUGS = [
  'hard-money-loans-phoenix-az',
  'hard-money-loans-tucson-az',
  'hard-money-loans-mesa-az',
  'hard-money-loans-scottsdale-az',
  'hard-money-loans-chandler-az',
  'hard-money-loans-salt-lake-city-ut',
  'hard-money-loans-los-angeles-ca',
  'hard-money-loans-san-diego-ca',
  'hard-money-loans-san-francisco-ca',
  'hard-money-loans-san-jose-ca',
  'hard-money-loans-sacramento-ca',
  'hard-money-loans-fresno-ca',
  'hard-money-loans-long-beach-ca',
  'hard-money-loans-minneapolis-mn',
  'hard-money-loans-las-vegas-nv',
  'hard-money-loans-reno-nv',
  'hard-money-loans-portland-or',
] as const;
