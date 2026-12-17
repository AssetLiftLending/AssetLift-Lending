import type { LoanProduct } from './loan-products';

/**
 * National DSCR cash-out refinance page (/loans/dscr-cash-out-refinance).
 *
 * Kept out of LOAN_PRODUCTS on purpose so the /loans index and the existing program pages do not change.
 *
 * Terms checked Dec 16, 2026 against the capital partner's current DSCR refinance program
 * (program notices Dec 2 and Dec 16, 2026; Dec 3 file decision for the light-rehab rule):
 * - Owned 6+ months: up to 80% LTV cash-out, 720+ credit.
 * - Owned under 6 months: up to 75% LTV of the appraised value, no seasoning, with documented renovation
 *   (before/after photos, budget, invoices) and an occupied property.
 * - Under 6 months, limited renovation: lesser of appraisal or purchase price plus documented improvements.
 * - 0% origination only on GA and TX DSCR refinances (owner-approved Dec 15-16, 2026).
 * Keep identical to lib/data/tri-state-program-pages.ts (SEASONING_RULES_DISCLAIMER).
 */
export const DSCR_CASH_OUT_REFINANCE: LoanProduct = {
  slug: 'dscr-cash-out-refinance',
  title: 'DSCR Cash-Out Refinance',
  description:
    'DSCR cash-out refinance up to 80% LTV, or up to 75% of appraised value with no seasoning after a documented rehab. Investment properties only.',
  heroTitle: 'DSCR Cash-Out Refinance: Up to 80% LTV, No Seasoning After Rehab',
  heroSubtitle:
    'Pull equity out of a non-owner-occupied rental based on its rent, not your tax returns. Just finished a rehab? Refinance on the new appraised value without waiting 6 months.',
  overview:
    'A DSCR cash-out refinance replaces the loan on a rental property with a new 30-year loan sized on the property’s value and rent, and pays you the difference in cash. Qualification is based on the debt service coverage ratio: the monthly rent compared with the full payment (principal, interest, taxes, insurance, and HOA dues). Tax returns, W-2s, and debt-to-income ratios are not used to qualify.\n\nHow much you can take out depends mostly on how long you have owned the property. After 6 months of ownership, with a 720+ credit score, cash-out can go up to 80% LTV of the appraised value. If you have owned it less than 6 months and completed a real renovation, you can still cash out up to 75% of the new appraised value with no seasoning, as long as you document the work with before and after photos, the renovation budget, and contractor invoices, and the property is leased. With only light work in the first 6 months, the value used is the lower of the appraisal or what you paid plus documented improvements.\n\nThe two paths never combine: 80% requires 6 months of ownership. For a BRRRR investor sitting in a hard money loan, the no-seasoning path means paying off the rehab loan as soon as the tenant moves in, instead of carrying short-term interest for months. In Georgia and Texas, DSCR rate-term and cash-out refinances also carry 0% origination.',
  keyStats: [
    { label: 'Cash-Out (6+ months)', value: 'Up to 80% LTV' },
    { label: 'No Seasoning (after rehab)', value: 'Up to 75% LTV' },
    { label: 'Minimum DSCR', value: '1.0' },
    { label: 'Minimum Credit', value: '660' },
  ],
  features: [
    {
      title: 'No seasoning after a documented rehab',
      description:
        'Owned less than 6 months? Cash out up to 75% of the new appraised value, not your purchase price, when the renovation is documented and the property is leased.',
    },
    {
      title: 'Up to 80% LTV after 6 months',
      description:
        'Once you have owned the property 6 months and have a 720+ credit score, cash-out can reach 80% of the appraised value.',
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
      title: '0% origination in Georgia and Texas',
      description:
        'DSCR rate-term and cash-out refinances on Georgia and Texas investment properties carry 0% origination. Third-party costs still apply.',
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
      requirement: 'Ownership time (seasoning)',
      detail:
        '6+ months: up to 80% LTV with 720+ credit. Under 6 months: up to 75% of appraised value with a documented renovation; light work uses the lower of the appraisal or purchase price plus improvements.',
    },
    {
      requirement: 'Rent coverage',
      detail: 'Minimum DSCR of 1.0: monthly rent at least equal to principal, interest, taxes, insurance, and HOA dues.',
    },
    {
      requirement: 'Occupancy',
      detail: 'The property must be leased (or supported by market rent where the program allows). It cannot be vacant for a no-seasoning cash-out.',
    },
    {
      requirement: 'Credit',
      detail: '660 minimum; 720+ for 80% LTV cash-out.',
    },
    {
      requirement: 'Renovation documentation (under 6 months)',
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
      step: 'Pick the path',
      description:
        'We price the no-seasoning path (up to 75% now) against waiting for 6 months (up to 80%) so you can compare proceeds with the extra months of interest.',
    },
    {
      step: 'Appraisal and documents',
      description:
        'The appraisal sets the value and market rent. Under 6 months, we submit your renovation photos, budget, and invoices with the file.',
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
        'Rehab done and tenant in place at month 3? Refinance on the new value instead of carrying hard money interest until month 6.',
    },
    {
      title: 'Fix and flip turned rental',
      description:
        'The flip did not sell at your number. Lease it and refinance into a 30-year DSCR loan, using the appraised value if the renovation is documented.',
    },
    {
      title: 'Equity from a seasoned rental',
      description:
        'Owned the property 6+ months with 720+ credit? Cash out up to 80% LTV to fund the next purchase or rehab.',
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
        'Yes, after a documented renovation. If you have owned the property less than 6 months, a DSCR cash-out refinance can go up to 75% of the new appraised value when you provide before and after photos, the renovation budget, and contractor invoices, and the property is leased. With only light work, the value used is the lower of the appraisal or purchase price plus documented improvements until you reach 6 months of ownership.',
    },
    {
      question: 'Can I get 80% LTV cash-out with no seasoning?',
      answer:
        'No. Up to 80% LTV cash-out requires at least 6 months of ownership and a 720+ credit score. Before 6 months, the maximum is 75% of the appraised value, and only with a documented renovation.',
    },
    {
      question: 'How much cash can I take out? (worked example)',
      answer:
        'Say you bought a house for $150,000, put $60,000 into a documented rehab, signed a lease, and it appraises at $300,000 three months after purchase. 75% of $300,000 is $225,000. If you owe $180,000 on the rehab loan, that leaves about $45,000 before closing costs. After 6 months with 720+ credit, 80% would be $240,000, about $15,000 more, which you can weigh against 3 more months of hard money interest.',
    },
    {
      question: 'What if I only did a light rehab?',
      answer:
        'Within the first 6 months, a light or cosmetic rehab means the loan is based on the lower of the appraisal or what you paid plus documented improvements. In the example above, that would be $210,000 instead of $300,000, so 75% would be $157,500. After 6 months, the appraised value is used.',
    },
    {
      question: 'Does the property have to be rented?',
      answer:
        'Yes for the no-seasoning path: the property cannot be vacant. Have a signed lease in place. The rent must also cover the full monthly payment at a DSCR of at least 1.0.',
    },
    {
      question: 'Do I need tax returns for a DSCR cash-out refinance?',
      answer:
        'No. DSCR loans qualify on the property’s rent compared with its monthly payment. Credit, reserves, entity documents, the appraisal, and property condition are still reviewed.',
    },
    {
      question: 'Is there an origination fee?',
      answer:
        'In Georgia and Texas, DSCR rate-term and cash-out refinances carry 0% origination. In other states, pricing depends on the scenario. Third-party costs such as appraisal, title, insurance, and recording apply everywhere.',
    },
  ],
};
