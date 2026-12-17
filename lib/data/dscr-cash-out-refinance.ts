import type { LoanProduct } from './loan-products';

/**
 * National DSCR cash-out refinance page (/loans/dscr-cash-out-refinance).
 *
 * Kept out of LOAN_PRODUCTS on purpose so the /loans index and the existing program pages do not change.
 *
 * Advertised terms on this page are limited to what the owner has approved for the national DSCR program:
 * - DSCR cash-out refinance up to 80% LTV.
 * - DSCR rate-term and cash-out refinances at 0% origination, smaller loans included (third-party costs apply).
 * - 660 minimum credit score advertised (do not advertise lower).
 * - Minimum DSCR 1.0.
 * Do not add seasoning rules, credit tiers, or state restrictions here without the owner's explicit approval.
 */
export const DSCR_CASH_OUT_REFINANCE: LoanProduct = {
  slug: 'dscr-cash-out-refinance',
  title: 'DSCR Cash-Out Refinance',
  description:
    'DSCR cash-out refinance up to 80% LTV with 0% origination. Qualify on rent, 660+ credit, 1.0 minimum DSCR. Investment properties only.',
  heroTitle: 'DSCR Cash-Out Refinance: Up to 80% LTV, 0% Origination',
  heroSubtitle:
    'Pull equity out of a non-owner-occupied rental based on its rent, not your tax returns.',
  overview:
    'A DSCR cash-out refinance replaces the loan on a rental property with a new 30-year loan sized on the property’s value and rent, and pays you the difference in cash. Qualification is based on the debt service coverage ratio: the monthly rent compared with the full payment (principal, interest, taxes, insurance, and HOA dues). Tax returns, W-2s, and debt-to-income ratios are not used to qualify.\n\nWith AssetLift, a DSCR cash-out refinance can go up to 80% LTV of the appraised value. The advertised minimum credit score is 660, and the rent has to cover the full monthly payment at a DSCR of at least 1.0. Final terms depend on the appraisal, rent, credit, reserves, and underwriting.\n\nDSCR rate-term and cash-out refinances carry 0% origination, and smaller loans are eligible too. Third-party costs such as appraisal, title, insurance, and recording still apply. For a BRRRR investor sitting in a hard money or bridge loan, a DSCR cash-out refinance can pay off the short-term debt and move the property into long-term financing.',
  keyStats: [
    { label: 'Max Cash-Out', value: 'Up to 80% LTV' },
    { label: 'Origination', value: '0%' },
    { label: 'Minimum DSCR', value: '1.0' },
    { label: 'Minimum Credit', value: '660' },
  ],
  features: [
    {
      title: 'Up to 80% LTV cash-out',
      description:
        'Cash-out can reach 80% of the appraised value, subject to rent coverage, credit, and underwriting.',
    },
    {
      title: 'Qualify on rent, not income',
      description:
        'The property’s rent has to cover the full monthly payment at a DSCR of at least 1.0. No tax returns, W-2s, or DTI calculation.',
    },
    {
      title: 'Close in your LLC',
      description:
        'Business-purpose loans on non-owner-occupied 1-4 unit rentals, commonly closed in an LLC with a personal guarantee.',
    },
    {
      title: '0% origination on DSCR refinances',
      description:
        'DSCR rate-term and cash-out refinances carry 0% origination, and smaller loans are eligible too. Third-party costs still apply.',
    },
    {
      title: '30-year fixed or ARM',
      description:
        'Long-term financing that replaces short-term hard money or bridge debt, with 30-year fixed and adjustable options.',
    },
  ],
  eligibility: [
    {
      requirement: 'Property',
      detail: 'Non-owner-occupied investment property (1-4 units, warrantable condos, townhomes). Not your primary residence or homestead.',
    },
    {
      requirement: 'Cash-out LTV',
      detail: 'Up to 80% of the appraised value.',
    },
    {
      requirement: 'Rent coverage',
      detail: 'Minimum DSCR of 1.0: monthly rent at least equal to principal, interest, taxes, insurance, and HOA dues.',
    },
    {
      requirement: 'Occupancy',
      detail: 'Rent and occupancy evidence are reviewed under applicable underwriting guidelines.',
    },
    {
      requirement: 'Credit',
      detail: '660 minimum.',
    },
  ],
  process: [
    {
      step: 'Send the scenario',
      description:
        'Property address, purchase date and price, rehab spent, current payoff, monthly rent, taxes, insurance, and the cash-out you want.',
    },
    {
      step: 'Review the numbers',
      description:
        'We size the loan on the property’s value and rent, up to 80% LTV with a DSCR of at least 1.0, and show you the estimated proceeds after payoff.',
    },
    {
      step: 'Appraisal and documents',
      description:
        'The appraisal sets the value and market rent. Rent and occupancy evidence, entity documents, and the payoff statement are reviewed under applicable underwriting guidelines.',
    },
    {
      step: 'Close and get paid',
      description:
        'The new DSCR loan pays off your existing lender at closing, and the remaining cash-out proceeds are wired to you or your LLC.',
    },
  ],
  useCases: [
    {
      title: 'BRRRR refinance out of hard money',
      description:
        'Carrying a hard money or rehab loan on a rental? A DSCR cash-out refinance can replace the short-term debt with a 30-year loan, subject to underwriting.',
    },
    {
      title: 'Fix and flip turned rental',
      description:
        'The flip did not sell at your number. A DSCR cash-out refinance can move it into 30-year rental financing, subject to underwriting.',
    },
    {
      title: 'Equity from a rental you own',
      description:
        'Cash out up to 80% LTV to fund the next purchase or rehab.',
    },
    {
      title: 'Bridge loan maturity',
      description:
        'Bridge loan coming due? A DSCR cash-out refinance can pay it off and return equity, subject to rent coverage at a DSCR of at least 1.0 and underwriting.',
    },
  ],
  faqs: [
    {
      question: 'What is the maximum LTV on a DSCR cash-out refinance?',
      answer:
        'Up to 80% of the appraised value. The rent must cover the full monthly payment at a DSCR of at least 1.0, and the loan is subject to credit, reserves, appraisal, and underwriting review.',
    },
    {
      question: 'How much cash can I take out? (worked example)',
      answer:
        'Say a rental appraises at $300,000 and you owe $180,000 on it. 80% of $300,000 is $240,000. After paying off the $180,000, that leaves about $60,000 before closing costs, as long as the rent covers the new payment at a DSCR of at least 1.0.',
    },
    {
      question: 'What credit score do I need?',
      answer:
        'The advertised minimum credit score is 660. Credit is reviewed with the rest of the file, including rent coverage, reserves, and the appraisal.',
    },
    {
      question: 'How is rent reviewed?',
      answer:
        'The rent must cover the full monthly payment at a DSCR of at least 1.0. Rent and occupancy evidence are reviewed under applicable underwriting guidelines.',
    },
    {
      question: 'Do I need tax returns for a DSCR cash-out refinance?',
      answer:
        'No. DSCR loans qualify on the property’s rent compared with its monthly payment. Credit, reserves, entity documents, the appraisal, and property condition are still reviewed.',
    },
    {
      question: 'Is there an origination fee?',
      answer:
        'No. DSCR rate-term and cash-out refinances carry 0% origination, and smaller loans are eligible too. Third-party costs such as appraisal, title, insurance, and recording still apply.',
    },
  ],
};
