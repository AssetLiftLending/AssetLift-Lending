/**
 * Keyword-cannibalization fixes, done with internal links only.
 *
 * Source: Search Console query-by-page data for 2026-11-08 to 2026-12-06
 * (internal/seo/data/opportunities.json, `queryPages`). Each cluster below is a
 * query group where three or more of our pages earned impressions for the same
 * search. `primary` is the page chosen to own the cluster: the dedicated page
 * for that program or market, which is usually also the best-positioned one.
 * Every page in `competitors` gets a contextual link to the primary with
 * descriptive anchor text, so Google sees one clear owner.
 *
 * Owner rules: this is additive only. Nothing here removes a page, noindexes,
 * redirects, or changes any title, H1, meta description, or existing copy.
 *
 * On top of the explicit clusters, every New York, New Jersey, and Connecticut
 * city page links up to its state's fix-and-flip and DSCR program pages
 * (STATE_PROGRAM_PRIMARIES), because city pages across all three states compete
 * with those program pages for "<program> <state>" searches.
 */

export interface ClusterPrimaryLink {
  /** Representative queries from Search Console, for reviewers. */
  queries: string[];
  primary: string;
  anchor: string;
  /** Page paths (no domain) that compete for the cluster and should link to the primary. */
  competitors: string[];
}

export const STATE_PROGRAM_PRIMARIES: Record<string, Array<{ href: string; label: string }>> = {
  'new-jersey': [
    // "fix and flip loans new jersey" (11 pages), "fix and flip loan new jersey" (10),
    // "fix and flip lenders nj" (10), "fix to rent loans nj" (12), county variants.
    { href: '/lending/new-jersey/fix-and-flip-loans', label: 'Fix and flip loans in New Jersey' },
    // "dscr loan new jersey" (3), "dscr rental loans new jersey" (3).
    { href: '/lending/new-jersey/dscr-loans', label: 'DSCR rental loans in New Jersey' },
  ],
  'new-york': [
    // "fix and flip loans new york" (7), "fix and flip loan new york" (7),
    // "fix and flip lenders new york" (7), "fix and flip lender new york" (4).
    { href: '/lending/new-york/fix-and-flip-loans', label: 'Fix and flip loans in New York' },
    // "dscr loan long island ny" (3).
    { href: '/lending/new-york/dscr-loans', label: 'DSCR rental loans in New York' },
  ],
  connecticut: [
    // "fix and flip loans connecticut" (3).
    { href: '/lending/connecticut/fix-and-flip-loans', label: 'Fix and flip loans in Connecticut' },
    { href: '/lending/connecticut/dscr-loans', label: 'DSCR rental loans in Connecticut' },
  ],
  // Owner priority (Dec 2026): GA and TX DSCR cash-out refinance. Every GA/TX city page links up
  // to its state's refinance page so the program page gathers the city pages' link equity.
  georgia: [
    { href: '/lending/georgia/fix-and-flip-loans', label: 'Fix and flip loans in Georgia' },
    { href: '/lending/georgia/dscr-refinance', label: 'Georgia DSCR cash-out refinance (up to 80% LTV, 0% origination)' },
  ],
  texas: [
    { href: '/lending/texas/fix-and-flip-loans', label: 'Fix and flip loans in Texas' },
    { href: '/lending/texas/dscr-loans', label: 'DSCR rental loans in Texas' },
    { href: '/lending/texas/dscr-refinance', label: 'Texas DSCR cash-out refinance (up to 80% LTV, 0% origination)' },
  ],
};

export const CLUSTER_PRIMARY_LINKS: ClusterPrimaryLink[] = [
  {
    // West New York, NJ ranks for New York fix-and-flip searches because of its name.
    queries: ['fix and flip loans new york', 'fix and flip loan new york', 'fix and flip lenders new york'],
    primary: '/lending/new-york/fix-and-flip-loans',
    anchor: 'Fix and flip loans in New York State',
    competitors: ['/lending/new-jersey/west-new-york'],
  },
  {
    queries: ['hard money lenders nj', 'new jersey hard money lenders', 'hard money lender new jersey', 'hard money loans new jersey', 'hard money new jersey'],
    primary: '/lending/new-jersey',
    anchor: 'Hard money lenders in New Jersey',
    competitors: ['/lending/new-jersey/camden', '/lending/new-jersey/lakewood'],
  },
  {
    queries: ['fix and flip loans jersey city', 'fix and flip loans new jersey city'],
    primary: '/lending/new-jersey/jersey-city',
    anchor: 'Fix and flip loans in Jersey City',
    competitors: ['/lending/new-jersey/lakewood', '/lending/new-jersey/west-new-york', '/lending/new-jersey/newark'],
  },
  {
    queries: ['fix and flip loans newark'],
    primary: '/lending/new-jersey/newark',
    anchor: 'Fix and flip loans in Newark',
    competitors: ['/lending/new-jersey/west-new-york'],
  },
  {
    queries: ['hard money loans hoboken', 'hard money lender hoboken'],
    primary: '/lending/new-jersey/hoboken',
    anchor: 'Hard money loans in Hoboken',
    competitors: [
      '/lending/new-jersey/camden',
      '/lending/new-jersey/jersey-city',
      '/lending/new-jersey/lakewood',
      '/lending/new-jersey/west-new-york',
      '/lending/new-york/brooklyn',
    ],
  },
  {
    queries: ['hard money lenders paterson'],
    primary: '/lending/new-jersey/paterson',
    anchor: 'Hard money lenders in Paterson',
    competitors: ['/lending/new-jersey/camden', '/lending/new-jersey/pennsauken'],
  },
  {
    queries: ['hard money loans long branch'],
    primary: '/lending/new-jersey/long-branch',
    anchor: 'Hard money loans in Long Branch',
    competitors: ['/lending/new-jersey/ocean-county', '/lending/new-jersey/camden', '/lending/new-jersey/camden-county'],
  },
  {
    queries: ['hard money lender atlantic city', 'hard money loans atlantic city'],
    primary: '/lending/new-jersey/atlantic-city',
    anchor: 'Hard money lender in Atlantic City',
    competitors: ['/lending/new-jersey/camden', '/lending/new-jersey/camden-county', '/lending/new-jersey/newark'],
  },
  {
    queries: ['hard money loans ocean county nj'],
    primary: '/lending/new-jersey/ocean-county',
    anchor: 'Hard money loans in Ocean County',
    competitors: ['/lending/new-jersey/camden', '/lending/new-jersey/lakewood'],
  },
  {
    queries: ['fix and flip loans bergen new jersey'],
    primary: '/lending/new-jersey/bergen-county',
    anchor: 'Fix and flip loans in Bergen County',
    competitors: [
      '/lending/new-jersey/north-bergen',
      '/lending/new-jersey/west-new-york',
      '/lending/new-jersey/sussex-county',
      '/lending/new-jersey/cape-may-county',
      '/lending/new-jersey/pennsauken',
    ],
  },
  {
    queries: ['hard money lender new rochelle', 'new rochelle apartment loans'],
    primary: '/lending/new-york/new-rochelle',
    anchor: 'Hard money and apartment loans in New Rochelle',
    competitors: [
      '/lending/new-york/valley-stream',
      '/lending/new-york/syracuse',
      '/lending/new-york/port-chester',
      '/lending/new-york/yonkers',
      '/lending/new-york/peekskill',
    ],
  },
  {
    queries: ['hard money lender yonkers'],
    primary: '/lending/new-york/yonkers',
    anchor: 'Hard money lender in Yonkers',
    competitors: ['/lending/new-york/brooklyn', '/lending/new-york/port-chester'],
  },
  {
    queries: ['fix and flip loans westchester new york'],
    primary: '/lending/new-york/westchester-county',
    anchor: 'Fix and flip loans in Westchester County',
    competitors: ['/lending/new-york/port-chester', '/lending/new-york/yonkers', '/lending/new-york/ossining'],
  },
  {
    queries: ['hard money lenders nassau county'],
    primary: '/lending/new-york/nassau-county',
    anchor: 'Hard money lenders in Nassau County',
    competitors: ['/lending/new-york/brooklyn', '/lending/new-york/valley-stream', '/lending/new-york/hempstead'],
  },
  {
    queries: ['hard money lenders hempstead'],
    primary: '/lending/new-york/hempstead',
    anchor: 'Hard money lenders in Hempstead',
    competitors: ['/lending/new-york/nassau-county'],
  },
  {
    queries: ['hard money lender islip', 'hard money loans islip'],
    primary: '/lending/new-york/islip',
    anchor: 'Hard money lender in Islip',
    competitors: [
      '/lending/new-york/port-chester',
      '/lending/new-york/brooklyn',
      '/lending/new-york/valley-stream',
      '/lending/new-york/nassau-county',
    ],
  },
  {
    queries: ['hard money lenders babylon'],
    primary: '/lending/new-york/babylon',
    anchor: 'Hard money lenders in Babylon',
    competitors: ['/lending/new-york/brooklyn'],
  },
  {
    queries: ['hard money loans patchogue'],
    primary: '/lending/new-york/patchogue',
    anchor: 'Hard money loans in Patchogue',
    competitors: ['/lending/new-york/brooklyn', '/lending/new-york/port-chester'],
  },
  {
    queries: ['fix and flip loans brooklyn'],
    primary: '/lending/new-york/brooklyn',
    anchor: 'Fix and flip loans in Brooklyn',
    competitors: ['/lending/new-york/nassau-county', '/lending/new-york/peekskill'],
  },
];

/**
 * Primary-page links a city page should carry: its state's program pages (for
 * New York, New Jersey, and Connecticut) plus any cluster where the page is a
 * competitor. Never links a page to itself; de-duplicated by href.
 */
export function getPrimaryLinksForCityPage(stateSlug: string, citySlug: string) {
  const path = `/lending/${stateSlug}/${citySlug}`;
  const links: Array<{ href: string; label: string }> = [...(STATE_PROGRAM_PRIMARIES[stateSlug] ?? [])];

  for (const cluster of CLUSTER_PRIMARY_LINKS) {
    if (cluster.competitors.includes(path)) {
      links.push({ href: cluster.primary, label: cluster.anchor });
    }
  }

  const seen = new Set<string>();
  return links.filter((link) => {
    if (link.href === path || seen.has(link.href)) return false;
    seen.add(link.href);
    return true;
  });
}
