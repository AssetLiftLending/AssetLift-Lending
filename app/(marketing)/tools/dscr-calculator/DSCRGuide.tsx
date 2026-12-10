import Link from 'next/link';

/*
 * Additive explanatory content for /tools/dscr-calculator (Dec 2026).
 * Every figure below is a hypothetical illustration, computed from the stated
 * inputs. Nothing here states AssetLift's minimum DSCR, rate, or pricing.
 */

const exampleRows: Array<[string, string]> = [
  ['Purchase price (hypothetical)', '$300,000'],
  ['Loan amount (75% LTV)', '$225,000'],
  ['Interest rate (hypothetical, not a quote)', '7.25%, 30-year amortization'],
  ['Principal & interest', '$1,535 / month'],
  ['Property taxes ($3,600 / year)', '$300 / month'],
  ['Insurance ($1,500 / year)', '$125 / month'],
  ['HOA dues', '$0'],
  ['Total PITIA', '$1,960 / month'],
  ['Market rent', '$2,400 / month'],
];

const bands: Array<[string, string, string]> = [
  [
    'Below 1.00x',
    'Rent does not cover the full monthly payment.',
    'The property needs cash from you each month at the modeled rent. Financing may still be possible on some programs, usually with more equity or reserves, but test the deal carefully.',
  ],
  [
    '1.00x',
    'Breakeven: rent exactly equals PITIA.',
    'No cushion for vacancy, repairs, or a rate or insurance increase. Small changes in either input move the ratio below 1.00x.',
  ],
  [
    '1.01x to 1.24x',
    'Rent covers PITIA with a modest cushion.',
    'Commonly financeable, but pricing, leverage, and reserves often depend on where in this band the ratio lands.',
  ],
  [
    '1.25x and above',
    'Rent exceeds PITIA by 25% or more.',
    'Widely treated as a strong ratio for a rental. It still does not guarantee approval: credit, reserves, property condition, and the appraisal all matter.',
  ],
];

const documents = [
  'Signed lease(s), or the appraiser’s market rent schedule (Form 1007 for single-family, Form 1025 for 2-4 units) on a vacant property',
  'Current property tax bill or the assessor’s figure for a purchase',
  'Landlord / dwelling insurance quote (and flood insurance, if the property is in a flood zone)',
  'HOA statement showing monthly dues, if applicable',
  'Purchase contract, or the current mortgage payoff statement for a refinance',
  'Entity documents if closing in an LLC: articles of organization, operating agreement, EIN letter',
  'Recent bank or brokerage statements showing down payment, closing costs, and reserves',
  'Government ID and authorization to pull credit',
];

export default function DSCRGuide() {
  return (
    <>
      <h2 className="text-3xl font-bold tracking-tight mt-12 mb-6">The DSCR Formula</h2>
      <p className="text-muted-foreground leading-relaxed">
        For a residential rental property, DSCR is calculated as a monthly ratio:
      </p>
      <div className="rounded-lg border bg-card p-5 my-4 not-prose text-center">
        <p className="text-lg font-semibold">DSCR = Qualifying monthly rent &divide; Monthly PITIA</p>
        <p className="text-sm text-muted-foreground mt-2">
          PITIA = principal + interest + property taxes + insurance + association (HOA) dues
        </p>
      </div>
      <p className="text-muted-foreground leading-relaxed">
        Commercial and larger multifamily lenders usually use a different version: annual net
        operating income (NOI, meaning rent minus operating expenses such as management, repairs,
        utilities, taxes, and insurance) divided by annual debt service (principal and interest
        only). The two formulas are not interchangeable. A 1.25x on the rent-over-PITIA version is
        not the same as a 1.25x on the NOI version, so check which method a lender is quoting. This
        calculator uses the rent-over-PITIA method and lets you apply a vacancy allowance to the
        rent first.
      </p>

      <h2 className="text-3xl font-bold tracking-tight mt-12 mb-6">How PITIA Is Calculated</h2>
      <p className="text-muted-foreground leading-relaxed">
        PITIA is the denominator, so every missing piece overstates your ratio. Here is where each
        component comes from:
      </p>
      <ul className="text-muted-foreground space-y-2 ml-4 list-disc">
        <li>
          <strong className="text-foreground">Principal and interest (amortizing):</strong> the
          standard mortgage payment formula, P&amp;I = L &times; r(1 + r)<sup>n</sup> &divide;
          ((1 + r)<sup>n</sup> &minus; 1), where L is the loan amount, r is the annual rate divided
          by 12, and n is the number of monthly payments (360 for a 30-year term).
        </li>
        <li>
          <strong className="text-foreground">Interest-only payment:</strong> loan amount &times;
          annual rate &divide; 12. Some programs qualify an interest-only loan on the interest-only
          payment and others on a fully amortizing payment, so ask which one applies.
        </li>
        <li>
          <strong className="text-foreground">Taxes:</strong> the annual property tax bill divided
          by 12. On a purchase, check whether the tax will be reassessed at the new sale price.
        </li>
        <li>
          <strong className="text-foreground">Insurance:</strong> the annual landlord (dwelling)
          policy premium divided by 12, plus flood insurance where required.
        </li>
        <li>
          <strong className="text-foreground">Association dues:</strong> monthly HOA or condo
          dues, including any special assessment that is being billed.
        </li>
      </ul>

      <h2 className="text-3xl font-bold tracking-tight mt-12 mb-6">
        Worked Example: Rent Coverage, Interest-Only, and Maximum Loan
      </h2>
      <p className="text-muted-foreground leading-relaxed">
        <strong className="text-foreground">Example only.</strong> The figures below are
        hypothetical, chosen to show the math. They are not AssetLift rates, terms, or a loan
        quote.
      </p>
      <div className="rounded-lg border bg-card p-5 my-4 not-prose">
        <ul className="space-y-2 text-sm text-muted-foreground">
          {exampleRows.map(([label, value]) => (
            <li key={label}>
              <span className="font-medium text-foreground">{label}:</span> {value}
            </li>
          ))}
          <li className="pt-2 border-t">
            <span className="font-medium text-foreground">DSCR (rent &divide; PITIA):</span>{' '}
            $2,400 &divide; $1,960 = <strong className="text-foreground">1.22x</strong>
          </li>
          <li>
            <span className="font-medium text-foreground">With a 5% vacancy allowance:</span>{' '}
            $2,280 &divide; $1,960 = 1.16x
          </li>
          <li>
            <span className="font-medium text-foreground">Interest-only payment instead:</span>{' '}
            $1,359 + $300 + $125 = $1,784, so $2,400 &divide; $1,784 = 1.35x
          </li>
        </ul>
      </div>
      <p className="text-muted-foreground leading-relaxed">
        <strong className="text-foreground">Rent needed for a target ratio:</strong> multiply PITIA
        by the target. At $1,960 PITIA, rent must be $1,960 for 1.00x and about $2,450 for 1.25x.
      </p>
      <p className="text-muted-foreground leading-relaxed">
        <strong className="text-foreground">Maximum loan for a target ratio:</strong> work
        backward. To reach 1.25x on $2,400 of rent, PITIA can be at most $2,400 &divide; 1.25 =
        $1,920. Subtract taxes and insurance ($425) and the P&amp;I budget is $1,495, which at
        7.25% over 30 years supports a loan of about $219,000. In this example, that means roughly
        $6,000 more down payment than the 75% LTV loan.
      </p>
      <p className="text-muted-foreground leading-relaxed">
        <strong className="text-foreground">Sensitivity:</strong> a rate one point higher (8.25%)
        raises P&amp;I to about $1,690 and drops the ratio to 1.13x. A $75 / month higher insurance
        quote alone drops it to 1.18x. Run these what-ifs in the calculator above before you make
        an offer, not after the insurance quote or appraisal arrives.
      </p>

      <h2 className="text-3xl font-bold tracking-tight mt-12 mb-6">How to Read Your Result</h2>
      <div className="not-prose overflow-x-auto rounded-lg border">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-left">
            <tr>
              <th className="p-3 font-semibold">Ratio</th>
              <th className="p-3 font-semibold">What it means</th>
              <th className="p-3 font-semibold">What to expect</th>
            </tr>
          </thead>
          <tbody>
            {bands.map(([ratio, meaning, expect]) => (
              <tr key={ratio} className="border-t align-top">
                <td className="p-3 font-medium whitespace-nowrap">{ratio}</td>
                <td className="p-3 text-muted-foreground">{meaning}</td>
                <td className="p-3 text-muted-foreground">{expect}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-muted-foreground leading-relaxed mt-4">
        Minimum ratios differ between lenders and programs, and a lender will use its own rent
        figure (lease or appraisal) and its own payment calculation, not the number you enter.
        Treat your result as a screening estimate and ask for a written review of the actual file.
      </p>

      <h2 className="text-3xl font-bold tracking-tight mt-12 mb-6">DSCR Is Not the Same as Cash Flow</h2>
      <p className="text-muted-foreground leading-relaxed">
        A DSCR above 1.00x means rent covers the mortgage payment, not that the property makes
        money. PITIA leaves out property management, repairs, capital replacements (roof, HVAC,
        appliances), turnover costs, and any utilities you pay. In the hypothetical example above,
        rent after 5% vacancy is $2,280. Subtract PITIA of $1,960 and an assumed 18% of gross rent
        ($432) for management, maintenance, and capital reserves, and monthly cash flow is about
        &minus;$112, even though the DSCR is 1.22x. Run both numbers before you buy.
      </p>

      <h2 className="text-3xl font-bold tracking-tight mt-12 mb-6">Documents Lenders Use to Verify DSCR</h2>
      <p className="text-muted-foreground leading-relaxed">
        The lender recalculates the ratio from documents, so gathering these early tells you whether
        your calculator result will hold up:
      </p>
      <ul className="text-muted-foreground space-y-2 ml-4 list-disc">
        {documents.map((doc) => (
          <li key={doc}>{doc}</li>
        ))}
      </ul>

      <div className="mt-10 rounded-lg border bg-card p-6 not-prose">
        <h3 className="font-semibold text-lg mb-2">Ready to test a real rental?</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Review program details on the{' '}
          <Link href="/loans/dscr-rental" className="text-primary hover:underline">
            DSCR rental loan page
          </Link>
          , or send the scenario for review. AssetLift Lending provides private lending for real
          estate investors in 40 states, funded with our capital partners.
        </p>
        <Link
          href="/apply?source=dscr-calculator&strategy=rental"
          className="inline-flex items-center rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
        >
          Start an application
        </Link>
      </div>
    </>
  );
}
