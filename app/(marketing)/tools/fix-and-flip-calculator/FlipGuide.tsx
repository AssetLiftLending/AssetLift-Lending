import Link from 'next/link';
import { PROGRAM_TERMS } from '@/lib/data/program-terms';

/*
 * Additive explanatory content for /tools/fix-and-flip-calculator (Dec 2026).
 * The worked example uses hypothetical inputs and hypothetical loan terms,
 * computed from the stated figures. It is not AssetLift pricing.
 */

const formulas: Array<[string, string]> = [
  ['Profit', 'ARV − purchase − rehab − purchase closing costs − loan points and fees − holding costs − selling costs'],
  ['Loan-to-cost (LTC)', 'Loan amount ÷ (purchase price + rehab budget)'],
  ['Loan-to-ARV', 'Loan amount ÷ after-repair value'],
  ['70% rule (maximum offer)', '(ARV × 70%) − rehab budget'],
  ['Break-even sale price', 'All costs before the sale ÷ (1 − selling-cost %)'],
];

const sizingRows: Array<[string, string]> = [
  ['Purchase price', '$170,000'],
  ['Rehab budget', '$60,000'],
  ['ARV', '$330,000'],
  ['Purchase advance (90% of price)', '$153,000'],
  ['Rehab funding (100% of budget, paid in draws)', '$60,000'],
  ['Requested loan', '$213,000 (about 92.6% LTC)'],
  ['ARV cap (70% × $330,000)', '$231,000, so the cap does not bind'],
];

const dealRows: Array<[string, string]> = [
  ['Purchase price', '$170,000'],
  ['Rehab budget', '$60,000'],
  ['Rehab contingency (10%)', '$6,000'],
  ['Purchase closing costs (3%)', '$5,100'],
  ['Loan points (2% of $213,000)', '$4,260'],
  ['Holding costs (6 months × $2,278)', '$13,665'],
  ['Selling costs (7% of ARV)', '$23,100'],
];

const holdingRows: Array<[string, string]> = [
  ['Interest on purchase advance ($153,000 × 11% ÷ 12)', '$1,403'],
  ['Interest on rehab draws (average $30,000 outstanding)', '$275'],
  ['Property taxes', '$250'],
  ['Insurance (vacant / renovation policy)', '$150'],
  ['Utilities', '$200'],
];

const mistakes = [
  'Using a listing price or a citywide median as ARV instead of closed, renovated comparable sales.',
  'Leaving out contingency. Rehab budgets on older houses often grow once walls are opened.',
  'Modeling the hold from purchase to rehab completion only, and forgetting the weeks on market and in escrow after the work is done.',
  'Ignoring points, draw or inspection fees, and extension fees when the loan runs past its term.',
  'Running one scenario. Test a lower sale price and a longer hold before you make an offer.',
];

export default function FlipGuide() {
  const terms = PROGRAM_TERMS.fixAndFlip;
  return (
    <>
      <h2 className="text-3xl font-bold tracking-tight mt-12 mb-6">Fix and Flip Formulas</h2>
      <p className="text-muted-foreground leading-relaxed">
        Every fix and flip calculator, including this one, is built on a handful of formulas. Know
        them and you can check any lender quote or deal analysis by hand:
      </p>
      <div className="not-prose overflow-x-auto rounded-lg border">
        <table className="w-full text-sm">
          <tbody>
            {formulas.map(([name, formula]) => (
              <tr key={name} className="border-t first:border-t-0 align-top">
                <td className="p-3 font-medium whitespace-nowrap">{name}</td>
                <td className="p-3 text-muted-foreground">{formula}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-muted-foreground leading-relaxed mt-4">
        The 70% rule is a quick screening shortcut that investors use, not a lending requirement.
        The 30% it holds back is meant to cover closing, financing, holding, and selling costs plus
        profit. In higher-priced markets or on light cosmetic projects, investors often underwrite
        with their own target margin instead, which is why a full calculation beats the rule of
        thumb.
      </p>

      <h2 className="text-3xl font-bold tracking-tight mt-12 mb-6">How Lenders Size a Fix and Flip Loan</h2>
      <p className="text-muted-foreground leading-relaxed">
        Fix and flip lenders rarely lend on purchase price alone. A typical structure advances a
        percentage of the purchase price, funds some or all of the rehab budget through draws, and
        then checks the total against a cap on loan-to-cost and a cap on the after-repair value.
        The loan is the <strong className="text-foreground">lowest</strong> of those limits, and
        you bring the difference in cash.
      </p>
      <p className="text-muted-foreground leading-relaxed">
        <strong className="text-foreground">Example only.</strong> Assume hypothetical terms of 90%
        of purchase, 100% of rehab, and a 70% loan-to-ARV cap:
      </p>
      <div className="rounded-lg border bg-card p-5 my-4 not-prose">
        <ul className="space-y-2 text-sm text-muted-foreground">
          {sizingRows.map(([label, value]) => (
            <li key={label}>
              <span className="font-medium text-foreground">{label}:</span> {value}
            </li>
          ))}
        </ul>
      </div>
      <p className="text-muted-foreground leading-relaxed">
        Now suppose the appraisal comes in at an ARV of $290,000 instead. The cap becomes 70% &times;
        $290,000 = $203,000, so the loan drops to $203,000 and you need $10,000 more cash. This is
        why ARV support matters as much as the purchase price.
      </p>
      <p className="text-muted-foreground leading-relaxed">
        For reference, AssetLift&apos;s published standard fix and flip program lists{' '}
        {terms.maxPurchaseLtc.charAt(0).toLowerCase() + terms.maxPurchaseLtc.slice(1)} and{' '}
        {terms.rehabFunding.charAt(0).toLowerCase() + terms.rehabFunding.slice(1)}. {terms.disclosure}{' '}
        See the{' '}
        <Link href="/loans/fix-and-flip" className="text-primary hover:underline">
          fix and flip loan page
        </Link>{' '}
        for program details.
      </p>

      <h2 className="text-3xl font-bold tracking-tight mt-12 mb-6">Holding Costs: What to Budget Each Month</h2>
      <p className="text-muted-foreground leading-relaxed">
        Holding costs run from the day you close until the day the sale funds. Interest is usually
        the largest line. On most rehab loans the purchase advance accrues interest from day one,
        while rehab money is released in draws. Some lenders charge interest only on funds actually
        disbursed; others charge on the full loan commitment from closing. If draws are spread
        evenly through the project and interest is charged only on disbursed funds, the average
        rehab balance outstanding is roughly half the rehab budget. Using the hypothetical loan
        above at a hypothetical 11% rate:
      </p>
      <div className="rounded-lg border bg-card p-5 my-4 not-prose">
        <ul className="space-y-2 text-sm text-muted-foreground">
          {holdingRows.map(([label, value]) => (
            <li key={label}>
              <span className="font-medium text-foreground">{label}:</span> {value}
            </li>
          ))}
          <li className="pt-2 border-t">
            <span className="font-medium text-foreground">Monthly holding cost:</span>{' '}
            <strong className="text-foreground">about $2,278</strong>
          </li>
        </ul>
      </div>
      <p className="text-muted-foreground leading-relaxed">
        Every extra month of hold time costs another $2,278 in this example. Replace each line
        with local tax bills, an actual insurance quote, and your lender&apos;s written rate.
      </p>

      <h2 className="text-3xl font-bold tracking-tight mt-12 mb-6">
        Worked Example: Full Deal Analysis With Financing
      </h2>
      <p className="text-muted-foreground leading-relaxed">
        <strong className="text-foreground">Example only.</strong> This continues the hypothetical
        deal above with a six-month hold. It is a model of the math, not a prediction of results
        or an AssetLift quote.
      </p>
      <div className="rounded-lg border bg-card p-5 my-4 not-prose">
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li>
            <span className="font-medium text-foreground">70% rule check:</span> ($330,000 &times;
            70%) &minus; $60,000 = $171,000 maximum offer. The $170,000 price passes, barely.
          </li>
          {dealRows.map(([label, value]) => (
            <li key={label} className={label === 'Purchase price' ? 'pt-2 border-t' : undefined}>
              <span className="font-medium text-foreground">{label}:</span> {value}
            </li>
          ))}
          <li className="pt-2 border-t">
            <span className="font-medium text-foreground">Profit:</span> $330,000 &minus; $259,025
            (costs before sale) &minus; $23,100 = <strong className="text-foreground">$47,875</strong>,
            about 14.5% of ARV
          </li>
          <li>
            <span className="font-medium text-foreground">Cash invested:</span> $17,000 down payment
            + $5,100 closing + $4,260 points + $6,000 contingency + $13,665 holding = $46,025
          </li>
          <li>
            <span className="font-medium text-foreground">Break-even sale price:</span> $259,025
            &divide; 0.93 = about $278,500
          </li>
        </ul>
      </div>
      <p className="text-muted-foreground leading-relaxed">
        <strong className="text-foreground">Stress test:</strong> if the house sells for 10% less
        ($297,000) and the project runs two months longer, holding costs rise by $4,555, selling
        costs fall to $20,790, and profit drops to about $12,630. A deal that looked comfortable
        loses nearly three quarters of its profit. Leverage works the same way in reverse: the
        smaller your cash investment, the faster a miss eats into it. This example also assumes the
        rehab draws reimburse the contractor on schedule; in practice you may need cash to pay for
        work before each draw is released.
      </p>

      <h2 className="text-3xl font-bold tracking-tight mt-12 mb-6">Common Fix and Flip Calculator Mistakes</h2>
      <ul className="text-muted-foreground space-y-2 ml-4 list-disc">
        {mistakes.map((m) => (
          <li key={m}>{m}</li>
        ))}
      </ul>

      <p className="text-muted-foreground leading-relaxed mt-6">
        Transfer taxes, closing rules, and permit steps change the numbers from state to state. See
        what applies to{' '}
        <Link href="/lending/new-york/fix-and-flip-loans" className="text-primary hover:underline">
          fix and flip loans in New York
        </Link>
        ,{' '}
        <Link href="/lending/new-jersey/fix-and-flip-loans" className="text-primary hover:underline">
          fix and flip loans in New Jersey
        </Link>
        , and{' '}
        <Link href="/lending/connecticut/fix-and-flip-loans" className="text-primary hover:underline">
          fix and flip loans in Connecticut
        </Link>
        . Worked examples with local costs are on{' '}
        <Link href="/lending/texas/fix-and-flip-loans" className="text-primary hover:underline">
          fix and flip loans in Texas
        </Link>{' '}
        and{' '}
        <Link href="/lending/georgia/fix-and-flip-loans" className="text-primary hover:underline">
          fix and flip loans in Georgia
        </Link>
        .
      </p>

      <div className="mt-10 rounded-lg border bg-card p-6 not-prose">
        <h3 className="font-semibold text-lg mb-2">Have a deal that pencils?</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Compare your numbers with the{' '}
          <Link href="/blog/fix-and-flip-loan-requirements" className="text-primary hover:underline">
            fix and flip loan requirements
          </Link>{' '}
          guide, then send the scenario for review. AssetLift Lending provides private lending for
          real estate investors in 40 states, funded with our capital partners.
        </p>
        <Link
          href="/apply?source=fix-and-flip-calculator&strategy=fix-flip&loanPurpose=purchase"
          className="inline-flex items-center rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
        >
          Start an application
        </Link>
      </div>
    </>
  );
}
