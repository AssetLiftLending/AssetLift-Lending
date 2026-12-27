export type TriStateProgramSlug = 'fix-and-flip-loans' | 'dscr-loans' | 'dscr-refinance';

export interface TriStateProgramPage {
  stateSlug: 'new-york' | 'new-jersey' | 'connecticut' | 'georgia' | 'texas';
  stateName: string;
  stateAbbreviation: string;
  programSlug: TriStateProgramSlug;
  programName: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  markets: string[];
  fit: string[];
  localNotes: string[];
  whatToPrepare: string[];
  faqs: Array<{ question: string; answer: string }>;
  /** Optional hero stat chips; the page falls back to the standard three when omitted. */
  highlights?: Array<{ label: string; value: string }>;
  /** Optional fine print shown under the hero buttons. */
  disclaimer?: string;
  /** Optional worked example, shown as a table of figures. Must be labeled as an example, not a funded deal. */
  dealExample?: {
    heading: string;
    intro: string;
    rows: Array<{ label: string; value: string }>;
    note: string;
  };
  /** Optional official sources for the state rules described on the page. */
  sources?: Array<{ label: string; href: string }>;
}

// Owner-confirmed offer (Dec 15, 2026): 0% origination on DSCR refinances (rate-term and cash-out) (offered everywhere; GA and TX are ranking priorities, owner Dec 17, 2026). No minimum loan amount for the offer (owner, Dec 16, 2026).
const ZERO_ORIGINATION_REFI_DISCLAIMER =
  '0% origination applies to DSCR rate-term and cash-out refinances on non-owner-occupied investment properties. Third-party costs (appraisal, title, attorney or escrow, insurance, recording, and taxes) still apply. Subject to underwriting, approval, and program availability; terms can change. Not a commitment to lend.';

// Cash-out leverage and seasoning, owner-confirmed Dec 17, 2026 (applies in every state AssetLift
// lends in; GA and TX are ranking priorities, not the only markets):
// - DSCR cash-out up to 80% LTV of the appraised value.
// - No seasoning after a heavy rehab: no 6-month wait; the new appraised value is used when the
//   renovation is documented (before/after photos, budget, invoices).
// Keep identical to lib/data/dscr-cash-out-refinance.ts.
const SEASONING_RULES_DISCLAIMER =
  ' Cash-out up to 80% LTV of the appraised value. No seasoning after a heavy rehab: the new appraised value can be used without waiting 6 months when the renovation is documented (before and after photos, budget, and invoices); light or cosmetic work may be valued at purchase price plus documented improvements.';

const zeroOriginationRefiFit = [
  'DSCR rate-term and cash-out refinances with 0% origination',
  'Business-purpose loans on non-owner-occupied investment properties only',
  'Up to 80% LTV cash-out',
  'No seasoning after a heavy rehab: cash out on the new appraised value, no 6-month wait',
  '660+ credit, minimum DSCR 1.0',
  '30-year fixed or 5/6 ARM, LLC vesting available',
  'Rentals that are leased or have supported market rent',
];

const zeroOriginationRefiHighlights = [
  { label: 'Origination', value: '0% on DSCR Refis' },
  { label: 'Cash-Out', value: 'Up to 80% LTV' },
  { label: 'Seasoning', value: 'None After Rehab' },
];

const refiWhatToPrepare = (taxLine: string) => [
  'Property address, current loan payoff, and estimated value',
  'Purchase date and settlement statement',
  'Current signed lease, or market rent support if between tenants',
  taxLine,
  'Just renovated: before and after photos, renovation budget, and contractor invoices',
  'Requested loan amount, cash-out goal, and LLC details',
];

const noSeasoningFaqs = (stateName: string) => [
  {
    question: `Can I do a cash-out refinance on a ${stateName} rental without seasoning?`,
    answer:
      'Yes, after a heavy rehab. You do not have to wait 6 months: once the renovation is documented with before and after photos, the renovation budget, and contractor invoices, a DSCR cash-out refinance can go up to 80% of the new appraised value. Example: buy for $150,000, document a $60,000 rehab, and it appraises at $300,000 three months later. 80% of $300,000 is $240,000, enough to pay off a $180,000 rehab loan with about $60,000 left before closing costs. With only light or cosmetic work, value may be limited to what you paid plus documented improvements.',
  },
  {
    question: 'Can I get 80% LTV cash-out with no seasoning?',
    answer:
      'Yes. After a documented heavy rehab, cash-out goes up to 80% LTV of the new appraised value with no 6-month wait, subject to the appraisal, rent coverage (DSCR 1.0+), and credit (660+).',
  },
  {
    question: 'Is this a good exit from a fix and flip or bridge loan?',
    answer:
      'Yes. This is the BRRRR refinance: once the renovation is complete and a tenant is in place, a 30-year DSCR loan can pay off the short-term rehab loan without waiting 6 months, based on the new appraised value. The rent must cover the full monthly payment (principal, interest, taxes, insurance, and HOA) at a DSCR of at least 1.0.',
  },
];

const sharedQualification = [
  'Business-purpose loans for non-owner-occupied investment properties only',
  '$50K minimum loan size on fix and flip',
  '660+ credit preferred',
  'Best fit for experienced operators with a clear exit plan',
];

export const TRI_STATE_PROGRAM_PAGES: TriStateProgramPage[] = [
  {
    stateSlug: 'new-york',
    stateName: 'New York',
    stateAbbreviation: 'NY',
    programSlug: 'fix-and-flip-loans',
    programName: 'Fix & Flip Loans',
    title: 'New York Fix & Flip Loans | Hard Money Lender NY',
    description:
      'New York fix and flip loans from a hard money lender focused on experienced investors. Fund acquisition and rehab on non-owner-occupied properties.',
    h1: 'New York Fix & Flip Loans for Experienced Investors',
    intro:
      'AssetLift helps New York real estate investors finance acquisition and rehab projects when the numbers, scope, and exit plan are ready for underwriting. We focus on experienced flippers working non-owner-occupied investment properties, not consumer or owner-occupied requests.',
    markets: ['New York City', 'Long Island', 'Westchester', 'Hudson Valley', 'Buffalo', 'Rochester', 'Syracuse'],
    fit: [
      ...sharedQualification,
      'Purchase plus renovation files with a realistic ARV',
      'Rehab scope, contractor plan, and resale timeline already mapped out',
    ],
    localNotes: [
      'Downstate files usually need stronger liquidity because taxes, insurance, and carrying costs can move quickly.',
      'Long Island and Westchester deals should be supported by tight resale comps, not broad county averages.',
      'Upstate projects can work well when the borrower keeps the rehab scope matched to local buyer demand.',
    ],
    whatToPrepare: [
      'Purchase contract or target acquisition price',
      'Rehab budget and scope of work',
      'ARV support from recent comparable sales',
      'Timeline for renovation, resale, and payoff',
    ],
    faqs: [
      {
        question: 'Do you fund fix and flip loans in New York?',
        answer:
          'Yes. AssetLift reviews New York fix and flip scenarios for non-owner-occupied investment properties, with a focus on experienced borrowers and $50K+ loan requests.',
      },
      {
        question: 'What makes a New York flip file stronger?',
        answer:
          'Strong files usually include recent local comps, a realistic rehab budget, borrower experience, enough reserves for carrying costs, and a clear resale or refinance exit.',
      },
      {
        question: 'Can I call before submitting the full file?',
        answer:
          'Yes. If the deal is active, call (929) 639-2284 or upload the scenario so the team can review the address, basis, scope, and timeline.',
      },
    ],
  },
  {
    stateSlug: 'new-york',
    stateName: 'New York',
    stateAbbreviation: 'NY',
    programSlug: 'dscr-loans',
    programName: 'DSCR Rental Loans',
    title: 'DSCR Loans in New York for Rental Properties',
    description:
      'New York DSCR loans for non-owner-occupied rental purchases and refinances. Qualify from property cash flow and request terms for your NY property.',
    h1: 'DSCR Loans in New York',
    intro:
      "A New York DSCR loan finances a non-owner-occupied rental property using property income to measure payment coverage instead of relying mainly on the borrower's W-2 income. Lenders review rent, principal and interest, New York property taxes, insurance, HOA or common charges, value, credit, reserves, entity documents, property condition, and whether the request is a purchase, refinance, or cash-out refinance.",
    markets: ['New York City', 'Long Island', 'Westchester', 'Hudson Valley', 'Buffalo', 'Rochester', 'Syracuse'],
    fit: [
      ...sharedQualification,
      'Rental purchases, rate-term refinances, and cash-out refinances',
      'Properties with leases, market rent support, or a clear stabilization plan',
    ],
    localNotes: [
      'New York DSCR files need careful property tax, insurance, and HOA or condo review where applicable.',
      'Short-term rental income needs stronger support than long-term lease income.',
      "Small multifamily and portfolio files should clearly separate each property's rent and expense story.",
    ],
    whatToPrepare: [
      'Current or projected monthly rent',
      'Property taxes, insurance, HOA, and operating expense assumptions',
      'Purchase price or current value',
      'Entity and ownership details',
    ],
    faqs: [
      {
        question: 'Can New York rental investors qualify without personal income?',
        answer:
          'DSCR loans are designed to underwrite the property cash flow instead of W-2 income, subject to program guidelines, credit, leverage, and property performance.',
      },
      {
        question: 'What DSCR do lenders usually want?',
        answer:
          'A DSCR around 1.25x is typically stronger, but some files can work below that depending on leverage, reserves, credit, and program type.',
      },
      {
        question: 'Do you finance LLC-owned rental properties?',
        answer:
          'Yes. DSCR rental loans are commonly structured for LLC-held investment properties, usually with a personal guarantee from the managing members.',
      },
    ],
  },
  {
    stateSlug: 'new-jersey',
    stateName: 'New Jersey',
    stateAbbreviation: 'NJ',
    programSlug: 'fix-and-flip-loans',
    programName: 'Fix & Flip Loans',
    title: 'Fix & Flip and Fix-to-Rent Loans in NJ',
    description:
      'NJ fix-and-flip and fix-to-rent loans: purchase and rehab funding, DSCR refinance exit, lead-safe and transfer-fee checks. Call 929-639-2284.',
    h1: 'New Jersey Fix & Flip and Fix-to-Rent Loans for Investors',
    intro:
      'AssetLift reviews New Jersey fix-and-flip and fix-to-rent loans for non-owner-occupied investment properties. A flip ends in a sale; a fix-to-rent plan renovates, leases, and then refinances the short-term rehab loan into a long-term DSCR rental loan. Both need clear value support, a line-item scope, and an exit that accounts for New Jersey rules: lead-safe certification before renting older units, landlord registration, tenant protections on occupied purchases, and seller-paid transfer fees on a sale.',
    markets: ['North Jersey', 'Jersey City', 'Newark', 'Paterson', 'Elizabeth', 'Central Jersey', 'South Jersey'],
    fit: [
      ...sharedQualification,
      'Purchase and rehab files with a documented scope',
      'Fix-to-rent plans with supported market rent and a DSCR refinance exit',
      'Experienced borrowers buying into proven resale or rental corridors',
    ],
    localNotes: [
      'Fix-to-rent exit: New Jersey requires a lead-based paint inspection of most rental units built before 1978 at tenant turnover (or every three years, whichever comes first), unless a valid lead-safe certificate is in place. Certificates last two years. Budget the inspection and any remediation before you lease up and refinance.',
      'Landlord registration: New Jersey law requires a landlord certificate of registration. One- and two-unit non-owner-occupied rentals generally file with the municipal clerk, multiple dwellings file with the DCA Bureau of Housing Inspection, and N.J.S.A. 46:8-28.5 separately requires owners of tenant-occupied one- and two-family homes to register with the Bureau. Confirm the filing with the town and DCA. An amended certificate is due within 20 days of a change in the registered information.',
      'Occupied purchases: the Anti-Eviction Act covers most residential rentals, and a sale is not by itself a ground to remove a tenant. A narrow exception applies when the owner of a building with three or fewer units has contracted to sell to a buyer who will personally occupy it and the contract requires vacancy at closing; it requires at least two months\' notice and an expired lease, and it does not help an investor buyer take possession at purchase. Do not underwrite vacant delivery on an occupied building unless the tenant has agreed to leave or that exception clearly applies.',
      'Flip exit costs: New Jersey\'s Realty Transfer Fee is imposed on the seller (a purchase contract can change who bears the cost, but not who the fee is legally imposed on). On sales over $1,000,000 of one- to four-unit residential property, co-op units, or most commercial property (not 5+ unit apartment buildings), the seller also owes the Graduated Percent Fee, 1% to 3.5% of the full price, on deeds submitted for recording on or after July 10, 2025. Net both out of projected sale proceeds.',
      'Permits and occupancy: work under the Uniform Construction Code needs permits and a final inspection, and many New Jersey towns also require their own certificate of occupancy or rental inspection on resale or a new tenancy. Confirm the town\'s rule before setting a closing or lease-up date.',
      'Comps and carry: North Jersey values can change block by block, and New Jersey property taxes are high, so model taxes, insurance, and interest through the full rehab, lease-up, and refinance timeline before pushing leverage.',
    ],
    whatToPrepare: [
      'Contract price and expected closing date',
      'Scope of work with line-item rehab budget',
      'After-repair value support from nearby sales',
      'Exit plan: resale comps, or market rent support for a fix-to-rent refinance',
      'Year built, current occupancy, and any existing leases',
      'Borrower track record and liquidity snapshot',
    ],
    faqs: [
      {
        question: 'Do you offer fix and flip loans in New Jersey?',
        answer:
          'Yes. AssetLift reviews New Jersey fix and flip loans for investors working on non-owner-occupied investment properties. Published terms may allow up to 95% of the purchase price and up to 100% of the approved rehab budget, subject to a total 70-75% after-repair value cap, borrower and property review, and underwriting.',
      },
      {
        question: 'What is a fix-to-rent loan in New Jersey?',
        answer:
          'It is a two-step plan. A short-term fix-and-flip or bridge loan funds the purchase and renovation; once the property is renovated and leased, you refinance into a 30-year DSCR rental loan based on the property\'s rent rather than your personal income. Qualifying DSCR cash-out refinances may reach up to 80% of appraised value, subject to rent coverage, credit, reserves, seasoning, and program rules. Plan the refinance before you buy: the rent has to cover the full payment, including New Jersey property taxes and insurance.',
      },
      {
        question: 'How does the math work on a New Jersey fix-to-rent deal?',
        answer:
          'Illustration only: a $300,000 purchase with an $80,000 rehab and a $480,000 after-repair value. At a 70% ARV cap, the rehab loan tops out at $336,000, so you bring about $44,000 plus closing costs and interest. If the renovated property appraises at $480,000 and the lease supports the payment, an 80% cash-out DSCR refinance would be up to $384,000, enough to repay the $336,000 rehab loan with room for refinance costs. A lower appraisal, weaker rent, or tighter program limit shrinks that number, so underwrite the exit conservatively.',
      },
      {
        question: 'Do I need a lead-safe certificate before renting a renovated New Jersey property?',
        answer:
          'Usually, if it was built before 1978. New Jersey requires single-family, two-family, and multiple rental dwellings built before 1978 to be inspected for lead-based paint hazards at tenant turnover or every three years, whichever comes first, unless an exemption applies, such as a property certified lead-free, or a single- or two-family seasonal rental let for less than six months a year. A passing inspection produces a lead-safe certificate valid for two years. Check with the municipality or a DCA-certified lead evaluation contractor.',
      },
      {
        question: 'Can I buy an occupied New Jersey property and deliver it vacant to my buyer?',
        answer:
          'Often not. New Jersey\'s Anti-Eviction Act limits tenant removal to listed grounds, and a sale to an investor is not one of them. The main exception lets the owner of a building with three or fewer units seek possession when the buyer will personally occupy the unit and the sale contract requires the unit to be vacant at closing, with at least two months\' notice and only after the lease expires. Price an occupied flip as an occupied sale unless the tenant leaves voluntarily, and get advice from a New Jersey attorney.',
      },
      {
        question: 'Can I get rehab funds included?',
        answer:
          'Many fix and flip structures can include approved rehab funding, released in draws as work is verified, subject to underwriting, ARV, borrower experience, and draw controls.',
      },
    ],
  },
  {
    stateSlug: 'new-jersey',
    stateName: 'New Jersey',
    stateAbbreviation: 'NJ',
    programSlug: 'dscr-loans',
    programName: 'DSCR Rental Loans',
    title: 'New Jersey DSCR Loans | Rental Investor Lender',
    description:
      'New Jersey DSCR loans for experienced rental investors. Review purchases, refinances, and cash-out scenarios based on property cash flow.',
    h1: 'New Jersey DSCR Loans for Rental Investors',
    intro:
      'AssetLift reviews DSCR rental loan scenarios for New Jersey investors buying, refinancing, or cashing out non-owner-occupied rental properties. Strong files show rent support, realistic expenses, and a clear long-term hold plan.',
    markets: ['North Jersey', 'Jersey City', 'Newark', 'Elizabeth', 'Central Jersey', 'Camden County', 'Shore rental markets'],
    fit: [
      ...sharedQualification,
      '1-4 unit rental properties and eligible portfolio scenarios',
      'Purchases, refinances, and cash-out requests with documented rent support',
    ],
    localNotes: [
      'New Jersey taxes can materially affect DSCR, so the expense assumptions need to be current.',
      'Urban multifamily files should separate actual leases from optimistic market rent projections.',
      'Condo or HOA properties need early review of association costs and eligibility.',
      'Rental units built before 1978 generally need a lead-based paint inspection at tenant turnover unless a valid two-year lead-safe certificate is in place, so have that status ready for a purchase or refinance file.',
    ],
    whatToPrepare: [
      'Rent roll or market rent support',
      'Tax, insurance, and HOA details',
      'Loan amount requested and estimated value',
      'Entity documents if the property is LLC-owned',
    ],
    faqs: [
      {
        question: 'Do DSCR loans work for New Jersey rental properties?',
        answer:
          'Yes. DSCR loans can work for New Jersey rental investors when the property income, expenses, value, credit profile, and leverage fit program guidelines.',
      },
      {
        question: 'Can I use a DSCR loan for cash-out refinance in New Jersey?',
        answer:
          'Yes, cash-out DSCR refinances may be available for qualifying New Jersey rental properties, subject to value, seasoning, rent support, and leverage limits.',
      },
      {
        question: 'Do I need W-2 income for a DSCR loan?',
        answer:
          'DSCR loans focus on property cash flow rather than personal W-2 income, though credit, liquidity, experience, and property details still matter.',
      },
      {
        question: 'Can I refinance a renovated New Jersey property out of a fix-and-flip loan into a DSCR loan?',
        answer:
          'Yes, that is the fix-to-rent or BRRRR exit. Once the property is renovated and leased, a DSCR refinance can repay the short-term rehab loan when the appraised value and rent support the new loan. Qualifying cash-out refinances may reach up to 80% LTV, subject to rent coverage, credit, reserves, seasoning, and program rules. See our New Jersey fix and flip and fix-to-rent loans page for the rehab side of the plan.',
      },
    ],
  },
  {
    stateSlug: 'connecticut',
    stateName: 'Connecticut',
    stateAbbreviation: 'CT',
    programSlug: 'fix-and-flip-loans',
    programName: 'Fix & Flip Loans',
    title: 'Connecticut Fix & Flip Loans | Hard Money Lender CT',
    description:
      'Fix and flip loans in Connecticut for experienced investors. Fast review for Stamford, Bridgeport, New Haven, Hartford, and nearby markets.',
    h1: 'Connecticut Fix & Flip Loans for Experienced Investors',
    intro:
      'AssetLift Lending reviews business-purpose fix-and-flip scenarios for non-owner-occupied Connecticut properties. Build the submission around the actual municipality and property: purchase basis, legal use and unit count, condition, line-item work scope, contractor plan, local after-repair-value comparables, borrower contribution, reserves, and a realistic sale or refinance payoff plan. Purchase leverage, eligible rehab advances, draw rules, fees, and timing depend on valuation, scope, borrower profile, current program, and written terms.',
    markets: ['Stamford', 'Bridgeport', 'New Haven', 'Hartford', 'Norwalk', 'Waterbury', 'Danbury'],
    fit: [
      ...sharedQualification,
      'Non-owner-occupied acquisition and renovation projects with supportable local resale value',
      'Operators who can document the scope, contractor responsibilities, funding needs, and downside exit plan',
    ],
    localNotes: [
      'Fairfield County projects span different price points; use nearby closed sales matched for property type, size, condition, and finish rather than county-wide averages.',
      'For New Haven, Bridgeport, and Hartford, verify legal unit count, occupancy, municipal permits/code status, taxes, insurance, and rent or resale evidence for the immediate neighborhood.',
      'For paid work disturbing painted surfaces in pre-1978 housing, check the EPA RRP rule, applicable firm certification, training, work practices, and pre-renovation notice before pricing the scope.',
      'Budget closing costs, interest, utilities, taxes, insurance, permit costs, contingency, selling costs, and cash needed before or between rehab draws.',
    ],
    whatToPrepare: [
      'Property address, purchase contract or ownership details, and target closing date',
      'Legal unit/occupancy details, current condition, and required municipal approvals',
      'Line-item rehab scope, contractor bids and responsibilities, permit needs, sequencing, and contingency',
      'Recent nearby closed sales supporting the proposed ARV, with adjustments explained',
      'Borrower/entity details, proof of contribution and reserves, and a sale or refinance downside plan',
      'Questions on eligible costs, draw inspections, reimbursement timing, fees, maturity, and payoff terms',
    ],
    faqs: [
      {
        question: 'Do you review fix-and-flip projects in Connecticut?',
        answer:
          'AssetLift Lending reviews business-purpose, non-owner-occupied Connecticut fix-and-flip scenarios. Eligibility and terms depend on the property, borrower, scope, valuation, title, and current program; request project-specific written terms before committing to a purchase.',
      },
      {
        question: 'What should a Connecticut flip file include?',
        answer:
          'Prepare the address and contract, legal use and occupancy information, an itemized scope and contractor plan, local closed-sale comparables, borrower contribution and reserves, taxes, insurance, permit status, and a realistic sale or refinance payoff plan. For pre-1978 renovations that disturb painted surfaces, check applicable EPA RRP requirements.',
      },
      {
        question: 'How quickly can a Connecticut fix-and-flip loan close?',
        answer:
          'Timing depends on title, valuation, insurance, permits, borrower documents, scope review, third parties, and file complexity. Confirm an expected timeline for the complete project in writing; do not rely on a general estimate for a contract deadline.',
      },
      {
        question: 'Can rehab funds cover the entire renovation budget?',
        answer:
          'Eligible rehab costs, borrower contribution, draw inspections, reimbursement mechanics, timing, fees, and any retainage depend on the approved scope and written terms. Ask whether contractors must be paid before a draw and keep funds for excluded items, change orders, and timing gaps.',
      },
    ],
  },
  {
    stateSlug: 'connecticut',
    stateName: 'Connecticut',
    stateAbbreviation: 'CT',
    programSlug: 'dscr-loans',
    programName: 'DSCR Rental Loans',
    title: 'Connecticut DSCR Loans | Rental Investor Lender',
    description:
      'DSCR rental loans in Connecticut for experienced investors buying or refinancing non-owner-occupied rental properties based on cash flow.',
    h1: 'Connecticut DSCR Loans for Rental Investors',
    intro:
      'AssetLift Lending reviews business-purpose DSCR scenarios for non-owner-occupied Connecticut rentals. Model the actual monthly rent against principal, interest, property taxes, insurance, and any association charges included by the applicable program; for small multifamily, document each legal unit, lease, vacancy, and expense. DSCR is one input to underwriting, not a stand-alone approval test. Leverage, rate, reserves, eligibility, and documentation depend on the property, borrower, current program, and complete file.',
    markets: ['Stamford', 'Bridgeport', 'New Haven', 'Hartford', 'Norwalk', 'Waterbury', 'Danbury'],
    fit: [
      ...sharedQualification,
      'Non-owner-occupied rental purchases, rate-term refinances, and qualifying cash-out scenarios',
      'Properties with documented leases or supportable market-rent evidence and clear legal use',
    ],
    localNotes: [
      'Use the latest property tax bill or municipality-specific estimate; do not substitute a county or statewide average.',
      'Get an insurance quote for the actual property and coverage, and identify HOA/common charges before estimating payment coverage.',
      'For 2-4 unit properties, verify legal unit count, leases, unit-by-unit rent, utility responsibility, vacancy, and current condition.',
      'Fairfield County rents and values vary by town and property type; support assumptions with property-specific rent evidence and nearby comparable rentals.',
    ],
    whatToPrepare: [
      'Property address, purchase contract or refinance purpose, current value, and requested loan amount',
      'Current lease(s), rent roll, or a supportable market-rent estimate; separate each unit and occupancy status',
      'Property tax bill or estimate, insurance quote, HOA/common charges, and other payment inputs',
      'Borrower/entity and ownership details, requested vesting, credit and liquidity information as requested',
      'For refinances: current payoff, ownership/seasoning details, and documented use of any cash-out proceeds',
      'A rent and expense downside case for vacancy, repairs, tax/insurance changes, or lower market rent',
    ],
    faqs: [
      {
        question: 'Can Connecticut rental investors use DSCR loans?',
        answer:
          'AssetLift Lending reviews non-owner-occupied Connecticut rental scenarios. A DSCR calculation is one part of review; eligibility, leverage, rate, reserves, and required documentation depend on the property, borrower, rent support, and current program. Request project-specific written terms.',
      },
      {
        question: 'Do Connecticut DSCR loans require tax returns?',
        answer:
          'Some DSCR programs emphasize property cash flow rather than personal income documentation, but borrower, credit, liquidity, entity, property, and other file requirements still vary. Confirm which documents apply to your specific program and transaction.',
      },
      {
        question: 'How should I estimate rent for a Connecticut DSCR file?',
        answer:
          'Start with current leases where available; otherwise ask which rent evidence the lender accepts and use comparable rentals that match the property, unit mix, condition, and location. Keep taxes, insurance, HOA/common charges, vacancy, and operating costs explicit; a calculator estimate is not lender approval.',
      },
      {
        question: 'Can I refinance a Connecticut rental into a DSCR loan?',
        answer:
          'A rate-term or cash-out refinance may be considered, but it is a separate application. Qualification depends on value, rent, completed condition, ownership and seasoning rules, borrower eligibility, payoff, reserves, and the takeout program’s current guidelines; refinancing is not guaranteed.',
      },
    ],
  },
  {
    stateSlug: 'georgia',
    stateName: 'Georgia',
    stateAbbreviation: 'GA',
    programSlug: 'dscr-refinance',
    programName: 'DSCR Refinance',
    title: 'Georgia DSCR Cash-Out Refinance: 80% LTV, 0% Origination',
    description:
      'Georgia DSCR cash-out refinance up to 80% LTV, 0% origination. No seasoning after a heavy rehab. Investment properties only.',
    h1: 'Georgia DSCR Cash-Out Refinance: Up to 80% LTV, 0% Origination',
    intro:
      'Refinancing a Georgia rental? AssetLift Lending offers DSCR cash-out refinances up to 80% loan-to-value with 0% origination. Just finished a heavy rehab? There is no seasoning: you don’t have to wait 6 months. With the renovation documented, you can cash out up to 80% of the new appraised value right away. You qualify on the property’s rent rather than your tax returns, and you can close in your LLC. On a $400,000 cash-out refinance, a 2-point origination fee would be $8,000; at 0%, that money stays in the deal.',
    markets: ['Atlanta', 'Savannah', 'Augusta', 'Columbus', 'Macon', 'Athens'],
    fit: zeroOriginationRefiFit,
    highlights: zeroOriginationRefiHighlights,
    disclaimer: ZERO_ORIGINATION_REFI_DISCLAIMER + SEASONING_RULES_DISCLAIMER,
    localNotes: [
      'Georgia closings are handled by a closing attorney. Ask for the attorney fee early so it is in your cash-to-close math.',
      'Georgia charges an intangible recording tax on long-term notes secured by Georgia real estate ($1.50 per $500 of loan amount, capped at $25,000). On a refinance, how much applies depends on how the existing debt is handled; your closing attorney confirms it.',
      'Georgia landlords must disclose flood history on residential leases, and insurance in flood-prone areas can move your DSCR. Price the flood and hazard policy before you size the loan.',
    ],
    whatToPrepare: refiWhatToPrepare('Property taxes, insurance, and HOA amounts'),
    faqs: [
      {
        question: 'Is there really no origination fee on a Georgia DSCR refinance?',
        answer:
          'On DSCR rate-term and cash-out refinances on Georgia investment properties, AssetLift charges 0% origination. Third-party costs such as appraisal, title, closing attorney, insurance, recording, and the Georgia intangible recording tax still apply, and every loan is subject to underwriting and approval.',
      },
      {
        question: 'How much cash can I take out of a Georgia rental?',
        answer:
          'DSCR cash-out refinances go up to 80% loan-to-value. For example, on a rental appraised at $500,000 with a $200,000 payoff, 80% LTV is $400,000, which could leave roughly $200,000 before closing costs. No seasoning is required after a documented heavy rehab, so you do not have to wait 6 months. The final amount depends on the appraisal, rent coverage, and credit.',
      },
      ...noSeasoningFaqs('Georgia'),
      {
        question: 'Do I need tax returns to refinance a rental in Georgia?',
        answer:
          'DSCR loans qualify mainly on the property’s rent compared with its full monthly payment (principal, interest, taxes, insurance, and HOA). Minimum DSCR is 1.0 and 660+ credit is required. Credit, reserves, entity documents, and property condition are still reviewed.',
      },
      {
        question: 'Does 0% origination apply to fix and flip or bridge loans?',
        answer:
          'No. The 0% origination offer is for DSCR rate-term and cash-out refinances on rental properties. Fix and flip and bridge loans are priced separately. Call (929) 639-2284 and we will quote your scenario.',
      },
    ],
  },
  {
    stateSlug: 'texas',
    stateName: 'Texas',
    stateAbbreviation: 'TX',
    programSlug: 'dscr-refinance',
    programName: 'DSCR Refinance',
    title: 'Texas DSCR Cash-Out Refinance: 80% LTV, 0% Origination',
    description:
      'Texas DSCR cash-out refinance up to 80% LTV, 0% origination. No seasoning after a heavy rehab. Investment properties only.',
    h1: 'Texas DSCR Cash-Out Refinance: Up to 80% LTV, 0% Origination',
    intro:
      'Refinancing a Texas rental? AssetLift Lending offers DSCR cash-out refinances up to 80% loan-to-value with 0% origination. Just finished a heavy rehab? There is no seasoning: you don’t have to wait 6 months. With the renovation documented, you can cash out up to 80% of the new appraised value right away. You qualify on the property’s rent rather than your tax returns, and you can close in your LLC. On a $400,000 cash-out refinance, a 2-point origination fee would be $8,000; at 0%, that money stays in the deal.',
    markets: ['Dallas', 'Houston', 'San Antonio', 'Austin', 'Fort Worth', 'El Paso', 'Arlington', 'Plano'],
    fit: zeroOriginationRefiFit,
    highlights: zeroOriginationRefiHighlights,
    disclaimer: ZERO_ORIGINATION_REFI_DISCLAIMER + SEASONING_RULES_DISCLAIMER,
    localNotes: [
      'Texas property taxes are often a large part of the monthly payment. Use the current tax bill, not last year’s, when you check DSCR coverage.',
      'Texas home-equity (Section 50(a)(6)) rules are written for homesteads. Business-purpose loans are for non-owner-occupied investment properties, so the property cannot be your homestead.',
      'Texas title insurance rates are set by the Texas Department of Insurance, so title premiums are predictable. Hail and wind insurance on the Gulf Coast and in North Texas can still change your DSCR.',
    ],
    whatToPrepare: refiWhatToPrepare('Current Texas property tax bill, insurance, and HOA amounts'),
    faqs: [
      {
        question: 'Is there really no origination fee on a Texas DSCR refinance?',
        answer:
          'On DSCR rate-term and cash-out refinances on Texas investment properties, AssetLift charges 0% origination. Third-party costs such as appraisal, title, escrow, insurance, and recording still apply, and every loan is subject to underwriting and approval.',
      },
      {
        question: 'How much cash can I take out of a Texas rental?',
        answer:
          'DSCR cash-out refinances go up to 80% loan-to-value. For example, on a rental appraised at $500,000 with a $200,000 payoff, 80% LTV is $400,000, which could leave roughly $200,000 before closing costs. No seasoning is required after a documented heavy rehab, so you do not have to wait 6 months. The final amount depends on the appraisal, rent coverage, and credit.',
      },
      ...noSeasoningFaqs('Texas'),
      {
        question: 'Can I do a cash-out refinance on a Texas rental held in an LLC?',
        answer:
          'Yes. DSCR loans are commonly closed in an LLC on non-owner-occupied investment properties, usually with a personal guarantee. The property cannot be your homestead.',
      },
      {
        question: 'Does 0% origination apply to fix and flip or bridge loans?',
        answer:
          'No. The 0% origination offer is for DSCR rate-term and cash-out refinances on rental properties. Fix and flip and bridge loans are priced separately. Call (929) 639-2284 and we will quote your scenario.',
      },
    ],
  },
  {
    stateSlug: 'texas',
    stateName: 'Texas',
    stateAbbreviation: 'TX',
    programSlug: 'fix-and-flip-loans',
    programName: 'Fix & Flip Loans',
    title: 'Texas Fix and Flip Loans for Real Estate Investors',
    description:
      'Texas fix and flip loans for investors: up to 90% of purchase and 100% of approved rehab. See a worked deal, Texas closing and tax notes, and apply.',
    h1: 'Texas Fix and Flip Loans for Real Estate Investors',
    intro:
      'AssetLift Lending funds fix and flip projects across Texas, from Houston and San Antonio to Dallas-Fort Worth, Austin, and El Paso. The standard program covers up to 90% of the purchase price and 100% of the approved rehab budget, capped at 92.5% of total cost and 75% of the after-repair value (ARV). You pay interest only on the money that has been drawn. Below is how those limits work on a real set of numbers, and the Texas rules that change a flip budget.',
    markets: ['Houston', 'Dallas', 'San Antonio', 'Austin', 'Fort Worth', 'El Paso', 'Arlington', 'Plano'],
    fit: [
      'Business-purpose loans for non-owner-occupied investment properties only',
      '$50K minimum loan size on fix and flip',
      '620 minimum credit score; 620 to 660 considered with compensating factors',
      'Best fit for experienced operators with a clear exit plan',
      'Purchase plus renovation files with ARV support from recent nearby sales',
      'A written scope of work, contractor plan, and resale or refinance exit',
    ],
    highlights: [
      { label: 'Purchase', value: 'Up to 90%' },
      { label: 'Approved Rehab', value: 'Up to 100%' },
      { label: 'Loan Size', value: '$50K-$5MM' },
    ],
    disclaimer:
      'Standard program limits, also capped at 92.5% of total cost and 75% of ARV. Leverage depends on credit, experience, liquidity, property, scope, and valuation. Business-purpose loans on non-owner-occupied investment properties only. Subject to underwriting and approval; not a commitment to lend.',
    dealExample: {
      heading: 'How a Texas fix and flip loan is sized',
      intro:
        'This is an example with round numbers, not a funded deal. An investor buys a house for $220,000 and plans a $60,000 renovation. The after-repair value is $360,000.',
      rows: [
        { label: '90% of the $220,000 purchase', value: '$198,000' },
        { label: '100% of the $60,000 approved rehab', value: '$60,000' },
        { label: 'Total before the caps', value: '$258,000' },
        { label: 'Cap 1: 92.5% of $280,000 total cost', value: '$259,000' },
        { label: 'Cap 2: 75% of the $360,000 ARV', value: '$270,000' },
        { label: 'Maximum loan (the lowest figure)', value: '$258,000' },
        { label: 'Cash toward purchase and rehab', value: '$22,000' },
      ],
      note:
        'The investor also needs cash for closing costs, insurance, interest, and property taxes while the house is being renovated and sold. The ARV matters most when it comes in low: at $330,000 instead of $360,000, the 75% cap drops the loan to $247,500 and the cash needed for purchase and rehab rises to $32,500.',
    },
    localNotes: [
      'Transfer tax: Texas has none, which helps both the purchase and the resale. Title insurance premiums are set by the Texas Department of Insurance, so they do not vary from one title company to the next. Other title and escrow fees can.',
      'Property tax while you hold: Texas has no state property tax, but local bills are often high. Do not budget from an owner-occupant seller’s tax bill. That bill may include a homestead exemption, including $140,000 off the school-tax value, that you will not get on an investment property.',
      'Foreclosure auctions: Texas trustee sales are held on the first Tuesday of the month (the first Wednesday if that Tuesday is January 1 or July 4), between 10 a.m. and 4 p.m., after at least 21 days of notice. Research title before you bid, because you may have little or no chance to inspect the inside.',
      'Tax sales: a former owner can buy the property back after a Texas tax sale. The window is two years for a homestead or agricultural land and 180 days for most other property. Do not start a full renovation until your attorney or title company confirms where that window stands.',
      'Coastal wind rules: in the 14 first-tier coastal counties and part of eastern Harris County, construction must be built and inspected to state windstorm specifications to qualify for Texas Windstorm Insurance Association coverage. That includes a new roof or roof repairs, so arrange the inspection before work begins.',
      'Reselling the house: sellers of a Texas single-family home generally owe the buyer a written seller’s disclosure notice. If the buyer signs the contract before getting it, the buyer can cancel within 7 days of receiving it. Keep repair records and permits so the notice is accurate and ready at listing.',
    ],
    whatToPrepare: [
      'Purchase contract, or the address and target price',
      'Rehab budget and line-item scope of work',
      'Recent nearby sales that support the ARV',
      'List of flips completed in the last 3 years',
      'LLC documents and proof of funds for your cash to close',
      'Exit plan: resale timeline, or rent estimate if you plan to keep it',
    ],
    faqs: [
      {
        question: 'How much down payment do I need for a fix and flip loan in Texas?',
        answer:
          'On the standard program, plan on about 10% of the purchase price plus closing costs and reserves, because the loan covers up to 90% of the purchase and 100% of the approved rehab. You may need more if the loan runs into the cap of 92.5% of total cost or 75% of ARV. On a $220,000 purchase with a $60,000 rehab and a $360,000 ARV, that is $22,000 toward the project before closing costs and reserves.',
      },
      {
        question: 'How do rehab draws work on a Texas flip?',
        answer:
          'The rehab portion is released in stages as work is completed and verified, rather than all at closing. You pay interest only on funds that have been drawn, not on rehab money still being held. Plan enough cash to pay for the first stage of work before the first draw is released.',
      },
      {
        question: 'Can I use a fix and flip loan to buy at a Texas foreclosure auction?',
        answer:
          'Usually not on auction day itself. Trustee sales expect payment right away, which does not leave time for a valuation, title work, and loan documents. Some investors buy at auction with their own cash and finance the project afterward. If you are looking at an auction property, call (929) 639-2284 before the sale so you know which options are realistic.',
      },
      {
        question: 'Can I keep the property as a rental instead of selling?',
        answer:
          'Yes. When the renovation is finished and the property is rented, a DSCR refinance can pay off the fix and flip loan. After a documented heavy rehab, a DSCR cash-out refinance can go up to 80% of the new appraised value without a 6-month wait, subject to rent coverage of at least 1.0, 660+ credit, and underwriting.',
      },
      {
        question: 'Do you lend in smaller Texas cities or only the big metros?',
        answer:
          'We review investment properties across Texas, not only in Houston, Dallas-Fort Worth, San Antonio, and Austin. In smaller markets, the most important item is ARV support: recent sales of similar renovated homes close to the property.',
      },
    ],
    sources: [
      { label: 'Texas Comptroller: property tax exemptions', href: 'https://comptroller.texas.gov/taxes/property-tax/exemptions/' },
      { label: 'Texas Property Code Chapter 51: foreclosure sales', href: 'https://tcss.legis.texas.gov/resources/PR/htm/PR.51.htm' },
      { label: 'Texas Property Code Chapter 5: seller’s disclosure', href: 'https://tcss.legis.texas.gov/resources/PR/htm/PR.5.htm' },
      { label: 'Texas Tax Code Section 34.21: right of redemption', href: 'https://texas.public.law/statutes/tex._tax_code_section_34.21' },
      { label: 'Texas Department of Insurance: windstorm inspections', href: 'https://www.tdi.texas.gov/wind/generalquestio.html' },
    ],
  },
  {
    stateSlug: 'texas',
    stateName: 'Texas',
    stateAbbreviation: 'TX',
    programSlug: 'dscr-loans',
    programName: 'DSCR Rental Loans',
    title: 'Texas DSCR Loans for Rental Property Investors',
    description:
      'Texas DSCR loans for rental properties, up to 85% LTV on purchases. Qualify on rent, not tax returns. See how Texas property taxes change your DSCR.',
    h1: 'Texas DSCR Loans for Rental Property Investors',
    intro:
      'A DSCR loan lets you buy or refinance a Texas rental based on the property’s rent instead of your tax returns or W-2 income. AssetLift Lending finances non-owner-occupied rentals across Texas, up to 85% loan-to-value on purchases and up to 80% on cash-out refinances, with a minimum DSCR of 1.0 and 660+ credit. In Texas, property tax is often what decides whether a rental qualifies, so this page shows how to estimate it before you make an offer.',
    markets: ['Houston', 'Dallas', 'San Antonio', 'Austin', 'Fort Worth', 'El Paso', 'Arlington', 'Plano'],
    fit: [
      'Business-purpose loans for non-owner-occupied rental properties only',
      'Rental purchases, rate-term refinances, and cash-out refinances',
      '660+ credit, minimum DSCR 1.0',
      'Properties that are leased or have supported market rent',
      'LLC vesting available',
    ],
    highlights: [
      { label: 'Purchase', value: 'Up to 85% LTV' },
      { label: 'Minimum DSCR', value: '1.0' },
      { label: 'Loan Size', value: '$100K-$5MM' },
    ],
    disclaimer:
      'Rates, DSCR requirements, leverage, reserves, and documentation vary by program and property performance. Business-purpose loans on non-owner-occupied investment properties only. Subject to underwriting and approval; not a commitment to lend.',
    dealExample: {
      heading: 'How the tax bill changes DSCR on a Texas rental',
      intro:
        'DSCR is the monthly rent divided by the full monthly payment: principal, interest, taxes, insurance, and any HOA dues. In this example, a house rents for $2,400 and the loan is $225,000 over 30 years. The 7% rate is only an assumption to show the math. It is not a quote.',
      rows: [
        { label: 'Principal and interest', value: '$1,497' },
        { label: 'Property tax, estimated as an investor', value: '$500' },
        { label: 'Insurance', value: '$200' },
        { label: 'Full monthly payment', value: '$2,197' },
        { label: 'DSCR ($2,400 divided by $2,197)', value: '1.09' },
        { label: 'DSCR using the seller’s $350 homestead tax bill', value: '1.17' },
      ],
      note:
        'The second result looks better, but it is wrong for an investor, because the seller’s homestead exemption does not carry over to a rental. If this deal had been underwritten at $350 a month, the real payment would be $150 higher every month. Estimate the tax from the property’s value and the local tax rates without a homestead exemption.',
    },
    localNotes: [
      'Homestead exemptions end with the owner-occupant: a Texas homestead exemption, including $140,000 off the school-tax value, is only for a principal residence. Ask the county appraisal district for the value and tax rates without it.',
      'Appraisal cap set to expire: Texas has limited yearly appraisal increases to 20% on many non-homestead properties, up to $5.32 million in value for 2026. That limit is set to expire December 31, 2026. As of December 2026 a bill to restore it had been filed but not passed, so leave room in your DSCR for a larger increase.',
      'Protesting the value: the usual deadline is May 15, or 30 days after the appraisal district mails its notice, whichever is later. A lower value lowers the bill, which raises your DSCR.',
      'Insurance: hail in North Texas and wind on the Gulf Coast can move the premium enough to change your DSCR. Get a landlord policy quote for the exact address before you settle on a loan amount.',
      'Rent and evictions: Texas cities can adopt rent control only in a housing emergency caused by a disaster, and only with the governor’s approval. For unpaid rent, landlords generally give at least 3 days’ written notice before filing, unless the lease sets a different period. Since January 1, 2026, a tenant who was not late before must be given a notice to pay rent or vacate.',
      'Closing costs: Texas has no real estate transfer tax, and title insurance premiums are set by the state. Your lender will also look at reserves, so keep cash available after closing.',
    ],
    whatToPrepare: [
      'Property address and purchase price or current value',
      'Signed lease, or market rent support if vacant',
      'Property tax estimate without a homestead exemption',
      'Landlord insurance quote and HOA dues',
      'Loan amount and target closing date',
      'LLC documents, if you are closing in an entity',
    ],
    faqs: [
      {
        question: 'What are the requirements for a DSCR loan in Texas?',
        answer:
          'The main requirements are a non-owner-occupied rental property, a DSCR of at least 1.0, and 660+ credit. Purchases go up to 85% LTV and cash-out refinances up to 80% LTV. Reserves, property condition, appraisal, title, and entity documents are also reviewed, and a stronger file supports higher leverage.',
      },
      {
        question: 'Do I need tax returns or W-2s for a Texas DSCR loan?',
        answer:
          'DSCR loans qualify mainly on the property’s rent compared with its full monthly payment, not on your personal income. Credit, liquidity, reserves, and the property itself still matter.',
      },
      {
        question: 'How do Texas property taxes affect a DSCR loan?',
        answer:
          'Taxes are part of the monthly payment, so a higher bill lowers your DSCR. On a rental with $2,400 in rent, moving the monthly tax figure from $350 to $500 takes the DSCR from about 1.17 to 1.09 in our example. Always use a tax estimate without the seller’s homestead exemption.',
      },
      {
        question: 'Can I get a DSCR loan in Texas with an LLC?',
        answer:
          'Yes. DSCR loans are commonly closed in an LLC on investment properties, usually with a personal guarantee from the managing members. The property cannot be your homestead.',
      },
      {
        question: 'Can I refinance a Texas rental with a DSCR loan?',
        answer:
          'Yes. AssetLift offers DSCR rate-term and cash-out refinances with 0% origination, and cash-out up to 80% LTV. Third-party costs such as appraisal, title, insurance, and recording still apply, and every loan is subject to underwriting. The Texas DSCR refinance page has the details.',
      },
    ],
    sources: [
      { label: 'Texas Comptroller: valuing property and the 20% limit', href: 'https://comptroller.texas.gov/taxes/property-tax/valuing-property.php' },
      { label: 'Texas Comptroller: property tax exemptions', href: 'https://comptroller.texas.gov/taxes/property-tax/exemptions/' },
      { label: 'Texas Comptroller: protests and appeals', href: 'https://comptroller.texas.gov/taxes/property-tax/protests/' },
      { label: 'Texas Property Code Chapter 24: eviction notices', href: 'https://tcss.legis.texas.gov/resources/PR/htm/PR.24.htm' },
    ],
  },
  {
    stateSlug: 'georgia',
    stateName: 'Georgia',
    stateAbbreviation: 'GA',
    programSlug: 'fix-and-flip-loans',
    programName: 'Fix & Flip Loans',
    title: 'Georgia Fix and Flip Loans for Real Estate Investors',
    description:
      'Georgia fix and flip loans for investors: up to 90% of purchase and 100% of approved rehab. See a worked deal, Georgia closing costs, and how to apply.',
    h1: 'Georgia Fix and Flip Loans for Real Estate Investors',
    intro:
      'AssetLift Lending funds fix and flip projects across Georgia, including Atlanta, Columbus, Savannah, Augusta, Macon, and Athens. The standard program covers up to 90% of the purchase price and 100% of the approved rehab budget, capped at 92.5% of total cost and 75% of the after-repair value (ARV). You pay interest only on the money that has been drawn. Below is a worked example, plus the Georgia closing, contractor, and auction rules that affect a flip.',
    markets: ['Atlanta', 'Savannah', 'Augusta', 'Columbus', 'Macon', 'Athens'],
    fit: [
      'Business-purpose loans for non-owner-occupied investment properties only',
      '$50K minimum loan size on fix and flip',
      '620 minimum credit score; 620 to 660 considered with compensating factors',
      'Best fit for experienced operators with a clear exit plan',
      'Purchase plus renovation files with ARV support from recent nearby sales',
      'A written scope of work, contractor plan, and resale or refinance exit',
    ],
    highlights: [
      { label: 'Purchase', value: 'Up to 90%' },
      { label: 'Approved Rehab', value: 'Up to 100%' },
      { label: 'Loan Size', value: '$50K-$5MM' },
    ],
    disclaimer:
      'Standard program limits, also capped at 92.5% of total cost and 75% of ARV. Leverage depends on credit, experience, liquidity, property, scope, and valuation. Business-purpose loans on non-owner-occupied investment properties only. Subject to underwriting and approval; not a commitment to lend.',
    dealExample: {
      heading: 'How a Georgia fix and flip loan is sized',
      intro:
        'This is an example with round numbers, not a funded deal. An investor buys a house for $160,000 and plans a $50,000 renovation. The after-repair value is $275,000.',
      rows: [
        { label: '90% of the $160,000 purchase', value: '$144,000' },
        { label: '100% of the $50,000 approved rehab', value: '$50,000' },
        { label: 'Total before the caps', value: '$194,000' },
        { label: 'Cap 1: 92.5% of $210,000 total cost', value: '$194,250' },
        { label: 'Cap 2: 75% of the $275,000 ARV', value: '$206,250' },
        { label: 'Maximum loan (the lowest figure)', value: '$194,000' },
        { label: 'Cash toward purchase and rehab', value: '$16,000' },
      ],
      note:
        'The investor also needs cash for the closing attorney, title, insurance, interest, and property taxes during the project. If the ARV comes in at $250,000 instead of $275,000, the 75% cap drops the loan to $187,500 and the cash needed for purchase and rehab rises to $22,500.',
    },
    localNotes: [
      'Closing: Georgia closings are handled by a closing attorney. Send the attorney’s contact details with your file and ask for the fee early, so it is in your cash-to-close figure.',
      'Intangible recording tax: Georgia taxes long-term notes secured by real estate at $1.50 per $500, up to $25,000 per note. Since July 1, 2025, that means notes with principal due more than 62 months out, so a typical short-term flip loan is not taxed. If you later refinance into a 30-year rental loan, budget for it then and confirm the amount with your closing attorney.',
      'Transfer tax: Georgia charges $1 on the first $1,000 of the sale price and 10 cents on each additional $100. On a $275,000 resale, that is $275. The seller is legally liable for it, so put it in your exit budget.',
      'Contractor licensing: Georgia generally requires a state license for residential contracting work over $2,500. Confirm your contractor’s license, and the city or county permit rules, before you submit the rehab budget.',
      'Foreclosure auctions: most Georgia foreclosures happen without a court case, and the sales are generally held on the first Tuesday of the month after four weeks of published notice. Check title before you bid.',
      'Tax sales: a former owner can generally redeem a Georgia property for 12 months after a tax sale, and the right does not simply end there until the buyer takes steps to close it off. Speak with a Georgia attorney before you put renovation money into a tax-deed property.',
    ],
    whatToPrepare: [
      'Purchase contract, or the address and target price',
      'Rehab budget and line-item scope of work',
      'Recent nearby sales that support the ARV',
      'List of flips completed in the last 3 years',
      'LLC documents and proof of funds for your cash to close',
      'Closing attorney contact and your exit plan',
    ],
    faqs: [
      {
        question: 'How much down payment do I need for a fix and flip loan in Georgia?',
        answer:
          'On the standard program, plan on about 10% of the purchase price plus closing costs and reserves, because the loan covers up to 90% of the purchase and 100% of the approved rehab. You may need more if the loan runs into the cap of 92.5% of total cost or 75% of ARV. On a $160,000 purchase with a $50,000 rehab and a $275,000 ARV, that is $16,000 toward the project before closing costs and reserves.',
      },
      {
        question: 'Does my contractor need a license for a Georgia flip?',
        answer:
          'Georgia generally requires a state license for residential contracting work over $2,500, which covers most full renovations. Some specialty trades and smaller jobs follow different rules, so confirm with the Georgia Secretary of State’s licensing board and the local permit office before work starts.',
      },
      {
        question: 'How do rehab draws work on a Georgia flip?',
        answer:
          'The rehab portion is released in stages as work is completed and verified, rather than all at closing. You pay interest only on funds that have been drawn, not on rehab money still being held. Plan enough cash to pay for the first stage of work before the first draw is released.',
      },
      {
        question: 'Can I keep the property as a rental instead of selling?',
        answer:
          'Yes. When the renovation is finished and the property is rented, a DSCR refinance can pay off the fix and flip loan. After a documented heavy rehab, a DSCR cash-out refinance can go up to 80% of the new appraised value without a 6-month wait, subject to rent coverage of at least 1.0, 660+ credit, and underwriting. The Georgia DSCR refinance page has the details.',
      },
      {
        question: 'Do you lend outside metro Atlanta?',
        answer:
          'Yes. We review investment properties across Georgia, and the funded loans shown on this page are in Columbus, St. Marys, and Kingsland. In smaller markets, the most important item is ARV support: recent sales of similar renovated homes close to the property.',
      },
    ],
    sources: [
      { label: 'Georgia Department of Revenue: intangible recording tax', href: 'https://dor.georgia.gov/intangible-recording-tax' },
      { label: 'Georgia Department of Revenue: 62-month rule (HB 586 bulletin)', href: 'https://dor.georgia.gov/document/document/hb-586-sb-141-informational-bulletin-2025-02/download' },
      { label: 'Georgia licensing board: contractor license comparison', href: 'https://sos.ga.gov/49-reference-licensure-comparison-chart' },
      { label: 'O.C.G.A. 9-13-161: when foreclosure sales are held', href: 'https://law.justia.com/codes/georgia/title-9/chapter-13/article-7/part-2/section-9-13-161/' },
      { label: 'O.C.G.A. 48-4-40: redemption after a tax sale', href: 'https://law.justia.com/codes/georgia/title-48/chapter-4/article-3/section-48-4-40/' },
    ],
  },
];

export function findTriStateProgramPage(stateSlug: string, programSlug: string) {
  return TRI_STATE_PROGRAM_PAGES.find(
    (page) => page.stateSlug === stateSlug && page.programSlug === programSlug,
  );
}
