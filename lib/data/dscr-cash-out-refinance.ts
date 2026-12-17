import type { LoanProduct } from './loan-products';

/**
 * National DSCR cash-out refinance page (/loans/dscr-cash-out-refinance).
 *
 * Kept out of LOAN_PRODUCTS on purpose so the /loans index and the existing program pages do not change.
 *
 * Owner-confirmed terms (Dec 17, 2026), available in every state AssetLift lends in; GA and TX are
 * ranking priorities, not the only markets:
 * - DSCR cash-out up to 80% LTV of the appraised value.
 * - No seasoning after a heavy rehab: no 6-month wait; the new appraised value is used when the
 *   renovation is documented (before/after photos, budget, invoices).
 * - 0% origination on DSCR rate-term and cash-out refinances.
 * Keep identical to lib/data/tri-state-program-pages.ts (SEASONING_RULES_DISCLAIMER).
 */
export const DSCR_CASH_OUT_REFINANCE: LoanProduct = {
  slug: 'dscr-cash-out-refinance',
  title: 'DSCR Cash-Out Refinance',
  description:
    'DSCR cash-out refinance up to 80% LTV with no seasoning after a heavy rehab: no 6-month wait. 0% origination. Investment properties only.',
  heroTitle: 'DSCR Cash-Out Refinance: Up to 80% LTV, No Seasoning After Rehab',
  heroSubtitle:
    'Pull equity out of a non-owner-occupied rental based on its rent, not your tax returns. Just finished a heavy rehab? Cash out up to 80% of the new appraised value without waiting 6 months.',
  overview:
    'A DSCR cash-out refinance replaces the loan on a rental property with a new 30-year loan sized on the property’s value and rent, and pays you the difference in cash. Qualification is based on the debt service coverage ratio: the monthly rent compared with the full payment (principal, interest, taxes, insurance, and HOA dues). Tax returns, W-2s, and debt-to-income ratios are not used to qualify.\n\nWith AssetLift, cash-out goes up to 80% LTV of the appraised value, and there is no seasoning after a heavy rehab. You do not have to wait 6 months: once the renovation is finished and documented with before and after photos, the renovation budget, and contractor invoices, the loan is sized on the new appraised value, not what you paid.\n\nFor a BRRRR investor sitting in a hard money loan, that means paying off the rehab loan and pulling your capital out as soon as the work is done, instead of carrying short-term interest for months. DSCR rate-term and cash-out refinances also carry 0% origination.',
  keyStats: [
    { label: 'Cash-Out', value: 'Up to 80% LTV' },
    { label: 'Seasoning After Rehab', value: 'None' },
    { label: 'Minimum DSCR', value: '1.0' },
    { label: 'Minimum Credit', value: '660' },
  ],
  features: [
    {
      title: 'No seasoning after a heavy rehab',
      description:
        'No 6-month wait. Cash out on the new appraised value, not your purchase price, as soon as the renovation is done and documented.',
    },
    {
      title: 'Up to 80% LTV cash-out',
      description:
        'Cash-out can reach 80% of the appraised value, subject to rent coverage, credit, and the appraisal.',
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
      title: '0% origination',
      description:
        'DSCR rate-term and cash-out refinances on investment properties carry 0% origination. Third-party costs still apply.',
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
      requirement: 'Seasoning',
      detail:
        'None after a heavy rehab: cash out up to 80% LTV of the new appraised value without waiting 6 months, with the renovation documented.',
    },
    {
      requirement: 'Rent coverage',
      detail: 'Minimum DSCR of 1.0: monthly rent at least equal to principal, interest, taxes, insurance, and HOA dues.',
    },
    {
      requirement: 'Credit',
      detail: '660 minimum.',
    },
    {
      requirement: 'Renovation documentation',
      detail: 'Before and after photos, renovation budget or scope of work, contractor invoices and receipts, and the purchase settlement statement.',
    },
  ],
  process: [
    {
      step: 'Send the scenario',
      description:
        'Property address, purchase date and price, rehab spent, current payoff, monthly rent, taxes, insurance, and the cash-out you want.',
    },
    {
      step: 'Get a quote',
      description:
        'We size the loan at up to 80% of the expected appraised value and show your estimated cash-out after paying off the current loan.',
    },
    {
      step: 'Appraisal and documents',
      description:
        'The appraisal sets the value and market rent. We submit your renovation photos, budget, and invoices with the file.',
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
        'Rehab done at month 3? Refinance on the new value instead of carrying hard money interest until month 6.',
    },
    {
      title: 'Fix and flip turned rental',
      description:
        'The flip did not sell at your number. Rent it and refinance into a 30-year DSCR loan on the appraised value.',
    },
    {
      title: 'Equity from a rental you already own',
      description:
        'Cash out up to 80% LTV to fund the next purchase or rehab.',
    },
    {
      title: 'Bridge loan maturity',
      description:
        'Bridge or rehab loan coming due? A DSCR cash-out refinance can pay it off and return equity, as long as the rent covers the new payment.',
    },
  ],
  faqs: [
    {
      question: 'Can I do a DSCR cash-out refinance with no seasoning?',
      answer:
        'Yes, after a heavy rehab. You do not have to wait 6 months. Once the renovation is finished and documented with before and after photos, the renovation budget, and contractor invoices, you can cash out up to 80% of the new appraised value.',
    },
    {
      question: 'Can I get 80% LTV cash-out with no seasoning?',
      answer:
        'Yes. After a documented heavy rehab, cash-out goes up to 80% LTV of the new appraised value with no 6-month wait, subject to the appraisal, rent coverage (DSCR 1.0+), and credit (660+).',
    },
    {
      question: 'How much cash can I take out? (worked example)',
      answer:
        'Say you bought a house for $150,000, put $60,000 into a documented rehab, and it appraises at $300,000 three months after purchase. 80% of $300,000 is $240,000. If you owe $180,000 on the rehab loan, that leaves about $60,000 before closing costs, without waiting until month 6.',
    },
    {
      question: 'What if I only did a light rehab?',
      answer:
        'No seasoning is for real renovations. With only light or cosmetic work in the first 6 months, the value used may be limited to what you paid plus documented improvements. Send us the scenario and we will tell you which applies.',
    },
    {
      question: 'Does the rent have to cover the payment?',
      answer:
        'Yes. The rent must cover the full monthly payment (principal, interest, taxes, insurance, and HOA) at a DSCR of at least 1.0.',
    },
    {
      question: 'Do I need tax returns for a DSCR cash-out refinance?',
      answer:
        'No. DSCR loans qualify on the property’s rent compared with its monthly payment. Credit, reserves, entity documents, the appraisal, and property condition are still reviewed.',
    },
    {
      question: 'Is there an origination fee?',
      answer:
        'DSCR rate-term and cash-out refinances on investment properties carry 0% origination. Third-party costs such as appraisal, title, insurance, and recording still apply.',
    },
  ],
};
