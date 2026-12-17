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
}

// Owner-confirmed offer (Dec 15, 2026): 0% origination on DSCR refinances (rate-term and cash-out) in GA and TX. No minimum loan amount for the offer (owner, Dec 16, 2026).
const ZERO_ORIGINATION_REFI_DISCLAIMER =
  '0% origination applies to DSCR rate-term and cash-out refinances on non-owner-occupied investment properties in Georgia and Texas. Third-party costs (appraisal, title, attorney or escrow, insurance, recording, and taxes) still apply. Subject to underwriting, approval, and program availability; terms can change. Not a commitment to lend.';

// Cash-out leverage and seasoning, checked Dec 16, 2026 against the capital partner's current DSCR
// refinance program (program emails Dec 2 and Dec 16, 2026; a Dec 3 decision shows the light-rehab rule):
// - Owned 6+ months: up to 80% LTV cash-out, 720+ credit.
// - Owned under 6 months: up to 75% LTV cash-out on the appraised value, no seasoning, when the
//   renovation is documented (before/after photos, budget, invoices) and the property is not vacant.
// - Under 6 months with limited renovation: value is the lesser of the appraisal or purchase price
//   plus documented improvements.
// 80% and no-seasoning never combine on one file. Keep every page saying exactly this.
const SEASONING_RULES_DISCLAIMER =
  ' Up to 80% LTV cash-out requires at least 6 months of ownership and 720+ credit. Owned less than 6 months: cash-out up to 75% LTV of the appraised value with a documented renovation (before and after photos, budget, and invoices) and an occupied property; with limited renovation, value is the lower of the appraisal or purchase price plus documented improvements.';

const zeroOriginationRefiFit = [
  'DSCR rate-term and cash-out refinances with 0% origination',
  'Business-purpose loans on non-owner-occupied investment properties only',
  'Up to 80% LTV cash-out after 6 months of ownership with 720+ credit',
  'No seasoning after a documented heavy rehab: up to 75% LTV of the new appraised value',
  '$100K-$5M loan range, 660+ credit, minimum DSCR 1.0',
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
  'Purchase date and settlement statement (sets which seasoning rule applies)',
  'Current signed lease, or market rent support if between tenants',
  taxLine,
  'Owned under 6 months: before and after photos, renovation budget, and contractor invoices',
  'Requested loan amount, cash-out goal, and LLC details',
];

const noSeasoningFaqs = (stateName: string) => [
  {
    question: `Can I do a cash-out refinance on a ${stateName} rental without seasoning?`,
    answer:
      'Yes, if you renovated it. If you have owned the property less than 6 months, a DSCR cash-out refinance can go up to 75% of the new appraised value when you document the renovation with before and after photos, the renovation budget, and contractor invoices, and the property is leased (not vacant). Example: buy for $150,000, document a $60,000 rehab, lease it, and it appraises at $300,000 three months later. 75% of $300,000 is $225,000, enough to pay off a $180,000 rehab loan with about $45,000 left before closing costs. With only light work, value is the lower of the appraisal or what you paid plus documented improvements ($210,000 in this example), until you reach 6 months of ownership.',
  },
  {
    question: 'Can I get 80% LTV cash-out with no seasoning?',
    answer:
      'No. Up to 80% LTV cash-out requires at least 6 months of ownership and a 720+ credit score. Before 6 months, the maximum is 75% LTV of the appraised value, and only with a documented renovation. If the rehab is done and the property is leased, refinancing early at 75% and refinancing later at 80% are both options; we can price both.',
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
      'Georgia DSCR cash-out refinance up to 80% LTV, 0% origination. No seasoning after a documented rehab (up to 75% LTV). Investment properties only.',
    h1: 'Georgia DSCR Cash-Out Refinance: Up to 80% LTV, 0% Origination',
    intro:
      'Refinancing a Georgia rental? AssetLift Lending offers DSCR cash-out refinances up to 80% loan-to-value with 0% origination. Just finished a heavy rehab? You don’t have to wait 6 months: with the renovation documented and a tenant in place, you can cash out up to 75% of the new appraised value right away. You qualify on the property’s rent rather than your tax returns, and you can close in your LLC. On a $400,000 cash-out refinance, a 2-point origination fee would be $8,000; at 0%, that money stays in the deal.',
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
          'DSCR cash-out refinances go up to 80% loan-to-value. For example, on a rental appraised at $500,000 with a $200,000 payoff, 80% LTV is $400,000, which could leave roughly $200,000 before closing costs. 80% LTV requires at least 6 months of ownership and 720+ credit; owned less than 6 months, the limit is 75% LTV with a documented renovation. The final amount depends on the appraisal, rent coverage, and credit.',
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
      'Texas DSCR cash-out refinance up to 80% LTV, 0% origination. No seasoning after a documented rehab (up to 75% LTV). Investment properties only.',
    h1: 'Texas DSCR Cash-Out Refinance: Up to 80% LTV, 0% Origination',
    intro:
      'Refinancing a Texas rental? AssetLift Lending offers DSCR cash-out refinances up to 80% loan-to-value with 0% origination. Just finished a heavy rehab? You don’t have to wait 6 months: with the renovation documented and a tenant in place, you can cash out up to 75% of the new appraised value right away. You qualify on the property’s rent rather than your tax returns, and you can close in your LLC. On a $400,000 cash-out refinance, a 2-point origination fee would be $8,000; at 0%, that money stays in the deal.',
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
          'DSCR cash-out refinances go up to 80% loan-to-value. For example, on a rental appraised at $500,000 with a $200,000 payoff, 80% LTV is $400,000, which could leave roughly $200,000 before closing costs. 80% LTV requires at least 6 months of ownership and 720+ credit; owned less than 6 months, the limit is 75% LTV with a documented renovation. The final amount depends on the appraisal, rent coverage, and credit.',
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
];

export function findTriStateProgramPage(stateSlug: string, programSlug: string) {
  return TRI_STATE_PROGRAM_PAGES.find(
    (page) => page.stateSlug === stateSlug && page.programSlug === programSlug,
  );
}
