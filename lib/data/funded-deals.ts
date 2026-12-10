import { shouldIndexCity, shouldIndexState } from '@/lib/seo/routing-policy';

/**
 * Recently funded deals, shown on the homepage and on /recently-funded.
 *
 * PRIVACY RULES (do not break):
 * - NEVER add a street address, house number, borrower name, entity name,
 *   lender/capital-partner name, or loan number. City + state only.
 * - Only publish deals the owner has approved for publication.
 * - Photos go in /public/funded/<id>.webp and must be prepared with
 *   `node scripts/prepare-funded-photo.mjs` (strips EXIF/GPS). Photos must
 *   not show house numbers, street signs, license plates, or people.
 *
 * To add a deal, append an entry. Order does not matter: the UI sorts by
 * fundedMonth (newest first).
 */

export type FundedLoanType =
  | 'Fix & Flip'
  | 'DSCR Rental'
  | 'DSCR Cash-Out Refinance'
  | 'Hard Money'
  | 'Bridge'
  | 'Ground-Up Construction'
  | 'Investment Property Loan';

export type FundedPurpose = 'Purchase' | 'Cash-Out Refinance' | 'Rate & Term Refinance';

export type FundedPropertyType =
  | 'Single-family'
  | 'Duplex'
  | 'Triplex'
  | 'Fourplex'
  | 'Condo'
  | 'Townhome'
  | 'Mixed-use';

export interface FundedDeal {
  /** Stable slug, also the photo filename: /public/funded/<id>.webp */
  id: string;
  city: string;
  stateAbbr: string;
  stateSlug: string;
  /** Optional slug of an existing /lending/<state>/<city> page, used for linking when that page is indexable. */
  citySlug?: string;
  loanType: FundedLoanType;
  purpose: FundedPurpose;
  propertyType: FundedPropertyType;
  /** Loan amount in USD. */
  amount: number;
  /** Month funded, YYYY-MM. Optional: when absent, the card hides the month. */
  fundedMonth?: string;
  /** Optional path under /public/funded/, e.g. '/funded/detroit-mi-2026-07.webp'. */
  photo?: string;
  /** Alt text for the photo (describe the building, never the address). */
  alt?: string;
}

export const FUNDED_DEALS: FundedDeal[] = [
  {
    id: 'detroit-mi-2026-07',
    city: 'Detroit',
    stateAbbr: 'MI',
    stateSlug: 'michigan',
    citySlug: 'detroit',
    loanType: 'Fix & Flip',
    purpose: 'Purchase',
    propertyType: 'Duplex',
    amount: 150000,
    fundedMonth: '2026-07',
    alt: 'Duplex in Detroit, Michigan financed with a fix and flip purchase loan',
  },
  {
    id: 'tuscaloosa-al-2026-11',
    city: 'Tuscaloosa',
    stateAbbr: 'AL',
    stateSlug: 'alabama',
    loanType: 'Fix & Flip',
    purpose: 'Purchase',
    propertyType: 'Single-family',
    amount: 83712,
    fundedMonth: '2026-11',
    alt: 'Single-family home in Tuscaloosa, Alabama financed with a fix and flip purchase loan',
  },
  {
    id: 'indianapolis-in-2026-10',
    city: 'Indianapolis',
    stateAbbr: 'IN',
    stateSlug: 'indiana',
    citySlug: 'indianapolis',
    loanType: 'DSCR Rental',
    purpose: 'Purchase',
    propertyType: 'Triplex',
    amount: 172200,
    fundedMonth: '2026-10',
    alt: 'Triplex in Indianapolis, Indiana financed with a DSCR rental purchase loan',
  },
  {
    id: 'columbus-ga-2026-11',
    city: 'Columbus',
    stateAbbr: 'GA',
    stateSlug: 'georgia',
    citySlug: 'columbus-ga',
    loanType: 'Fix & Flip',
    purpose: 'Purchase',
    propertyType: 'Single-family',
    amount: 111000,
    fundedMonth: '2026-11',
    alt: 'Single-family home in Columbus, Georgia financed with a fix and flip purchase loan',
  },
  {
    id: 'san-antonio-tx-fix-flip',
    city: 'San Antonio',
    stateAbbr: 'TX',
    stateSlug: 'texas',
    citySlug: 'san-antonio',
    loanType: 'Fix & Flip',
    purpose: 'Purchase',
    propertyType: 'Single-family',
    amount: 499500,
    alt: 'Single-family home in San Antonio, Texas financed with a fix and flip purchase loan',
  },
  {
    id: 'cedar-hill-tx-dscr-cash-out',
    city: 'Cedar Hill',
    stateAbbr: 'TX',
    stateSlug: 'texas',
    loanType: 'DSCR Cash-Out Refinance',
    purpose: 'Cash-Out Refinance',
    propertyType: 'Single-family',
    amount: 660750,
    alt: 'Single-family rental in Cedar Hill, Texas financed with a DSCR cash-out refinance',
  },
  {
    id: 'piscataway-nj-2026-08',
    city: 'Piscataway',
    stateAbbr: 'NJ',
    stateSlug: 'new-jersey',
    citySlug: 'piscataway',
    loanType: 'Fix & Flip',
    purpose: 'Purchase',
    propertyType: 'Single-family',
    amount: 318500,
    fundedMonth: '2026-08',
    alt: 'Single-family home in Piscataway, New Jersey financed with a fix and flip purchase loan',
  },
  {
    id: 'oklahoma-city-ok-purchase',
    city: 'Oklahoma City',
    stateAbbr: 'OK',
    stateSlug: 'oklahoma',
    loanType: 'Investment Property Loan',
    purpose: 'Purchase',
    propertyType: 'Single-family',
    amount: 107000,
    alt: 'Single-family investment property in Oklahoma City, Oklahoma financed with a purchase loan',
  },
  {
    id: 'st-marys-ga-dscr-cash-out',
    city: 'St. Marys',
    stateAbbr: 'GA',
    stateSlug: 'georgia',
    loanType: 'DSCR Cash-Out Refinance',
    purpose: 'Cash-Out Refinance',
    propertyType: 'Duplex',
    amount: 285000,
    alt: 'Duplex rental in St. Marys, Georgia financed with a DSCR cash-out refinance',
  },
  {
    id: 'kingsland-ga-dscr',
    city: 'Kingsland',
    stateAbbr: 'GA',
    stateSlug: 'georgia',
    loanType: 'DSCR Rental',
    purpose: 'Purchase',
    propertyType: 'Single-family',
    amount: 240000,
    alt: 'Single-family rental in Kingsland, Georgia financed with a DSCR rental loan',
  },
];

/**
 * Deals sorted newest first. Deals without a fundedMonth come after dated
 * ones; ties are ordered by amount, largest first.
 */
export function getFundedDeals(limit?: number): FundedDeal[] {
  const sorted = [...FUNDED_DEALS].sort(
    (a, b) => (b.fundedMonth ?? '').localeCompare(a.fundedMonth ?? '') || b.amount - a.amount,
  );
  return typeof limit === 'number' ? sorted.slice(0, limit) : sorted;
}

/** Link target for a deal's location: the indexable city page, else the indexable state page, else none. */
export function getFundedDealLocationHref(deal: FundedDeal): string | undefined {
  if (deal.citySlug && shouldIndexCity(deal.stateSlug, deal.citySlug)) {
    return `/lending/${deal.stateSlug}/${deal.citySlug}`;
  }
  if (shouldIndexState(deal.stateSlug)) {
    return `/lending/${deal.stateSlug}`;
  }
  return undefined;
}

/** Program page that matches a deal's loan type, if one exists. */
export function getFundedDealProgramHref(deal: FundedDeal): string | undefined {
  switch (deal.loanType) {
    case 'Fix & Flip':
    case 'Hard Money':
      return '/loans/fix-and-flip';
    case 'DSCR Rental':
    case 'DSCR Cash-Out Refinance':
      return '/loans/dscr-rental';
    case 'Bridge':
      return '/loans/bridge';
    case 'Ground-Up Construction':
      return '/loans/ground-up-construction';
    default:
      return undefined;
  }
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** '2026-11' -> 'Nov 2026' (no Date parsing, so no timezone drift). */
export function formatFundedMonth(fundedMonth: string): string {
  const [year, month] = fundedMonth.split('-');
  const name = MONTHS[Number(month) - 1];
  return name ? `${name} ${year}` : fundedMonth;
}

export function formatFundedAmount(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}
