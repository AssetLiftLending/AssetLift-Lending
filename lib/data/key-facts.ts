import { PROGRAM_TERMS } from './program-terms';

/**
 * /key-facts: every program term on one dated page, built for investors and for AI answers.
 *
 * Sources: AssetLift's own PROGRAM_TERMS, the owner's DSCR cash-out offer (Dec 17, 2026: up to 80% LTV,
 * no seasoning after a documented heavy rehab, 0% origination on DSCR refis), and program terms the owner
 * offers through capital partners (owner instruction Dec 17, 2026). Where AssetLift already published a
 * figure, the existing figure is kept. Update AS_OF whenever a figure changes.
 */
export const KEY_FACTS_AS_OF = 'December 2026';

export type FactRow = [string, string];

export const RENTAL_FACTS: FactRow[] = [
  ['DSCR purchase (1-4 units)', PROGRAM_TERMS.dscr.maxLtv],
  ['DSCR cash-out refinance', 'Up to 80% LTV of the appraised value'],
  ['Seasoning after a heavy rehab', 'None: no 6-month wait when the renovation is documented'],
  ['Origination on DSCR refinances', '0% on rate-term and cash-out refinances'],
  ['Minimum DSCR / credit', 'DSCR 1.0 / 660 credit'],
  ['Loan terms', '30-year fixed, 40-year, ARM, and interest-only options'],
  ['Prepayment options', '5-1-1-1-1, 1-1-1-1-1, or no prepay'],
  ['Closing costs', '$0 closing-cost options on eligible loans'],
  ['DSCR 5-9 units', 'Up to 75% LTV purchase, 70% cash-out, 680 credit'],
  ['Also available', 'Short-term rental, portfolio, bank-statement (12 or 24 months), and no-ratio loans (lower leverage)'],
  ['Qualification', 'Property rent vs. full payment. No tax returns, W-2s, or DTI'],
];

export const SHORT_TERM_TABLE = {
  headers: ['Program', 'Purchase', 'Rehab', 'Total cost', 'ARV cap', 'Origination'],
  rows: [
    ['Fix & flip standard', '90%', '100%', '92.5%', '75%', 'from 1.35 pts'],
    ['Fix & flip max leverage', '95%', '100%', '100%', '75%', 'from 1.75 pts'],
    ['Ground-up construction', '80% of land', '100%', '92.5%', '70% of completed value', 'from 1.35 pts'],
    ['5-30 unit construction', '75% initial', 'n/a', '85%', '70%', 'from 1.5 pts'],
  ],
};

export const SHORT_TERM_FACTS: FactRow[] = [
  ['Fix & flip rates', `From ${PROGRAM_TERMS.fixAndFlip.startingRate} for qualifying scenarios`],
  ['Interest on rehab funds', 'Interest only on funds drawn, not on undrawn rehab money'],
  ['Minimum earned interest', 'None'],
  ['Extensions', '0.5 points per 3-month extension'],
  ['Term options', '13 and 19 months; longer on construction'],
  ['Draws', 'Released as work is verified'],
  ['Bridge', `${PROGRAM_TERMS.bridge.maxLtv}, priced to the deal`],
  ['Loan size', 'Typically $50K to $5MM; larger projects up to $15MM reviewed case by case'],
];

export const COMPANY_FACTS: FactRow[] = [
  ['Who we serve', 'Real estate investors. Business-purpose loans on non-owner-occupied property only'],
  ['Where we lend', 'Business-purpose loans in 40 states, with Texas, Georgia, New Jersey, New York, and Connecticut as core markets'],
  ['Speed', 'Term sheet within 24 hours; many deals close in as fast as 5 business days'],
  ['Phone', '(929) 639-2284'],
];

export const KEY_FACTS_FAQS = [
  {
    question: 'How much cash can I take out of a rental with no seasoning?',
    answer:
      'Up to 80% of the new appraised value after a documented heavy rehab, with no 6-month wait. Example: buy for $150,000, document a $60,000 rehab, and it appraises at $300,000 at month 3. 80% is $240,000, which pays off a $180,000 rehab loan and leaves about $60,000 before closing costs.',
  },
  {
    question: 'How much of a fix and flip can I finance?',
    answer:
      'Up to 90% of the purchase on the standard program, or up to 95% on max leverage, plus 100% of the rehab budget, capped at 75% of the after-repair value.',
  },
  {
    question: 'Is there an origination fee on a DSCR refinance?',
    answer:
      'No. DSCR rate-term and cash-out refinances on investment properties carry 0% origination. Third-party costs such as appraisal, title, insurance, and recording still apply.',
  },
  {
    question: 'What prepayment options do DSCR loans have?',
    answer:
      'You can choose a 5-1-1-1-1 step-down, a flat 1% for five years, or no prepayment penalty. Shorter or no prepay usually means a slightly higher rate.',
  },
  {
    question: 'Do you charge interest on rehab money I have not drawn yet?',
    answer:
      'No. Interest accrues only on funds drawn. There is no minimum earned interest, and extensions are 0.5 points per 3 months.',
  },
];
