// The owner's approved 40-state footprint (approved Dec 7, 2026): AssetLift does
// not lend in these six states, so their /lending state and city pages are taken
// down and 301-redirected to /markets (see next.config.ts). Alaska, North Dakota,
// South Dakota and Vermont were never in STATES. lib/data/states.ts and
// lib/data/cities.ts keep their entries so other pages built from them (such as
// the state disclosures page) are unchanged.
export const EXCLUDED_STATE_SLUGS = ['arizona', 'california', 'minnesota', 'nevada', 'oregon', 'utah'] as const;
export const EXCLUDED_STATE_ABBREVIATIONS = ['AZ', 'CA', 'MN', 'NV', 'OR', 'UT'] as const;

const excludedSlugs = new Set<string>(EXCLUDED_STATE_SLUGS);
const excludedAbbreviations = new Set<string>(EXCLUDED_STATE_ABBREVIATIONS);

export const isExcludedStateSlug = (slug: string) => excludedSlugs.has(slug);
export const isExcludedStateAbbreviation = (abbreviation: string) => excludedAbbreviations.has(abbreviation);
