import type { Metadata } from 'next';
import Link from 'next/link';
import { createMetadata } from '@/lib/metadata';
import JsonLd from '@/components/JsonLd';
import Breadcrumbs from '@/components/Breadcrumbs';
import ConstructionCalculator from './ConstructionCalculator';

const constructionFaqs: Array<{ question: string; answer: string }> = [
  {
    question: 'How is interest calculated on a construction loan?',
    answer:
      'On most investor construction loans, interest is interest-only and charged on the money that has actually been advanced. The loan balance starts with any land or closing advance and grows each time a draw is released, so the monthly payment rises through the build. Some lenders instead charge interest on the full loan amount from closing. That difference can be thousands of dollars, so confirm it in the term sheet.',
  },
  {
    question: 'What is loan-to-cost on a construction loan?',
    answer:
      'Loan-to-cost (LTC) is the loan amount divided by the total project cost: land, hard costs, soft costs and, depending on the lender, contingency. On a $685,000 project, 80% LTC is a $548,000 loan and $137,000 of borrower equity. Many lenders also cap the loan at a percentage of the completed value, and the lower of the two limits applies.',
  },
  {
    question: 'How do construction draws work?',
    answer:
      'The lender holds the construction funds and releases them in stages as work is completed. A typical draw starts with a request against the budget, followed by an inspection to confirm the work, then the payment. Many lenders reimburse completed work rather than paying in advance, so the builder or borrower needs cash to carry each stage until the draw funds. Draw schedules, inspection fees and timing vary by lender.',
  },
  {
    question: 'How much contingency should a ground-up budget include?',
    answer:
      'There is no single right number. The cushion should reflect the plans, the builder, the site and local permitting. This calculator adds contingency as a percentage of hard costs so you can see how a cushion changes the loan, your equity and the spread. Some lenders require a contingency line in the budget.',
  },
  {
    question: 'What happens if the build takes longer than planned?',
    answer:
      'More months of interest on a larger balance, and possibly an extension fee if the loan term runs out. In this page\'s example, a 13-month build instead of 10 adds about $8,350 of interest before any extension fee. Test a longer build in the calculator so a delay does not erase the margin.',
  },
  {
    question: 'What costs are not in this calculator?',
    answer:
      'Purchase closing costs, title insurance, draw and inspection fees, interest reserves, property taxes, builder\'s risk insurance if it is not in your soft costs, extension fees, and the cost of the exit itself if you refinance rather than sell. Add them before you decide the deal works.',
  },
  {
    question: 'Is a construction loan the same as a fix and flip loan?',
    answer:
      'No. A fix and flip loan finances the purchase and renovation of an existing building. A ground-up construction loan finances building a new structure, usually on land the borrower buys or already owns, with larger budgets, longer timelines and more draws. For a renovation, use the fix and flip calculator.',
  },
];

export const metadata: Metadata = createMetadata({
  title: 'Construction Loan Calculator: Draws, Interest & Equity',
  description:
    'Free construction loan calculator: total project cost, loan-to-cost, equity, interest on draws, points and spread after sale. Business-purpose loans.',
  path: '/tools/construction-loan-calculator',
});

export default function ConstructionLoanCalculatorPage() {
  const appSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Construction Loan Calculator',
    description:
      'Estimate total project cost, loan amount by loan-to-cost, borrower equity, interest on construction draws, points, and the spread after sale for a ground-up investment property.',
    url: 'https://www.assetliftlending.com/tools/construction-loan-calculator',
    applicationCategory: 'FinanceApplication',
    provider: { '@type': 'FinancialService', name: 'AssetLift Lending' },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: constructionFaqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };

  const row = 'flex justify-between gap-4 border-b border-border py-2 text-sm';

  return (
    <>
      <JsonLd data={appSchema} />
      <JsonLd data={faqSchema} />
      <div className="container px-4 md:px-6 pt-32">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Tools', href: '/tools' },
            { label: 'Construction Loan Calculator' },
          ]}
        />
      </div>
      <ConstructionCalculator />

      <section className="container px-4 md:px-6 py-16 max-w-4xl mx-auto">
        <div className="prose prose-lg dark:prose-invert max-w-none">
          <h2 className="text-3xl font-bold tracking-tight mb-6">What this construction loan calculator shows</h2>
          <div className="mb-6 flex flex-wrap gap-3 text-sm not-prose">
            {[
              ['Ground-up construction loans', '/loans/ground-up-construction'],
              ['Construction loan requirements', '/blog/ground-up-construction-loan-requirements'],
              ['Construction timeline', '/blog/ground-up-construction-timeline-investors'],
              ['Construction vs hard money', '/blog/construction-loan-vs-hard-money-loan'],
              ['Bridge loan calculator', '/tools/bridge-loan-calculator'],
            ].map(([label, href]) => (
              <Link key={href} href={href} className="rounded-full border border-border px-3 py-2 hover:border-primary/50">
                {label}
              </Link>
            ))}
          </div>
          <p className="text-muted-foreground leading-relaxed">
            A ground-up project has more moving parts than a purchase loan. The budget needs a
            contingency, the loan is sized against total cost, interest grows as draws are released,
            and the meter keeps running while the finished property sells or leases. This calculator
            puts those pieces into one view: total project cost, the loan and your equity, interest
            over the build and exit period, points, and the spread left after the sale.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Use your builder&apos;s budget and the numbers from your term sheet. The starting values are
            only an example and are not AssetLift Lending&apos;s rates or terms.
          </p>

          <h2 className="text-3xl font-bold tracking-tight mt-12 mb-6">The formulas</h2>
          <div className="not-prose rounded-lg border bg-card p-5 text-sm text-muted-foreground space-y-2">
            <p><span className="font-medium text-foreground">Total project cost</span> = land + hard costs + soft costs + (hard costs × contingency %)</p>
            <p><span className="font-medium text-foreground">Loan amount</span> = total project cost × loan-to-cost</p>
            <p><span className="font-medium text-foreground">Equity</span> = total project cost − loan amount</p>
            <p><span className="font-medium text-foreground">Land advance</span> = land × loan-to-cost, funded at closing</p>
            <p><span className="font-medium text-foreground">Construction draws</span> = loan amount − land advance, drawn evenly over the build</p>
            <p><span className="font-medium text-foreground">Interest</span> = land advance × monthly rate × all months + draws × monthly rate × (build months ÷ 2 + exit months)</p>
            <p><span className="font-medium text-foreground">Spread</span> = completed value − total project cost − interest − points − selling costs</p>
          </div>

          <h2 className="text-3xl font-bold tracking-tight mt-12 mb-6">Worked example</h2>
          <p className="text-muted-foreground leading-relaxed">
            Hypothetical inputs: a $150,000 lot, a $450,000 hard-cost budget, $40,000 of soft costs,
            10% contingency on hard costs, 80% loan-to-cost, a 10% rate, 2 points, a 10-month build,
            3 months to sell, a $900,000 completed value and 6% selling costs. These are example numbers
            run through this page&apos;s formulas, not a quote.
          </p>
          <div className="not-prose rounded-lg border bg-card p-5 my-4">
            <div className={row}><span>Contingency (10% of $450,000)</span><span className="font-medium text-foreground">$45,000</span></div>
            <div className={row}><span>Total project cost</span><span className="font-medium text-foreground">$685,000</span></div>
            <div className={row}><span>Loan (80% of cost)</span><span className="font-medium text-foreground">$548,000</span></div>
            <div className={row}><span>Your equity</span><span className="font-medium text-foreground">$137,000</span></div>
            <div className={row}><span>Interest on draws over 13 months</span><span className="font-medium text-foreground">$41,533</span></div>
            <div className={row}><span>Points (2%)</span><span className="font-medium text-foreground">$10,960</span></div>
            <div className={row}><span>Selling costs (6% of $900,000)</span><span className="font-medium text-foreground">$54,000</span></div>
            <div className="flex justify-between gap-4 py-2 text-sm"><span>Spread after the sale</span><span className="font-semibold text-foreground">$108,507 (12.1% of value)</span></div>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            <strong className="text-foreground">If the lender charges interest on the full $548,000
            from closing:</strong> interest becomes $59,367, about $17,833 more, and the spread falls to
            $90,673.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            <strong className="text-foreground">If the build runs 13 months instead of 10:</strong>{' '}
            interest on draws rises to about $49,883, roughly $8,350 more, before any extension fee.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Once fully drawn, this loan costs about $4,567 a month in interest. That is the number to
            plan around if the sale or refinance takes longer than expected.
          </p>

          <h2 className="text-3xl font-bold tracking-tight mt-12 mb-6">Before you rely on the result</h2>
          <ul className="text-muted-foreground space-y-2 ml-4 list-disc">
            <li>Get the hard-cost number from a line-item builder budget, not a cost-per-square-foot estimate.</li>
            <li>Support the completed value with recent sales of comparable new construction, not listing prices.</li>
            <li>Ask whether interest is charged on drawn funds or the full loan, and whether there is an interest reserve.</li>
            <li>Ask how draws are inspected and paid, and plan cash to carry each stage until it is reimbursed.</li>
            <li>Add closing, title, draw-inspection and extension costs that this calculator leaves out.</li>
          </ul>

          <h2 className="text-3xl font-bold tracking-tight mt-12 mb-6">Frequently asked questions</h2>
          <div className="not-prose space-y-4">
            {constructionFaqs.map((faq) => (
              <div key={faq.question} className="rounded-lg border bg-card p-5">
                <h3 className="font-semibold text-foreground">{faq.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
              </div>
            ))}
          </div>

          <div className="not-prose mt-12 rounded-2xl border border-primary/20 bg-primary/5 p-6">
            <h2 className="text-2xl font-bold">Have a ground-up project to review?</h2>
            <p className="mt-2 text-muted-foreground">
              Send the lot, the budget, the plans and your exit, and we will review it.
              Business-purpose, non-owner-occupied properties only.
            </p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <Link href="/apply?source=construction-loan-calculator&strategy=ground-up" className="rounded-lg bg-primary px-6 py-3 text-center font-semibold text-primary-foreground">Send the project</Link>
              <Link href="/loans/ground-up-construction" className="rounded-lg border border-border px-6 py-3 text-center font-semibold">See construction loans</Link>
              <a href="tel:+19296392284" className="rounded-lg px-6 py-3 text-center font-semibold text-primary">Call 929-639-2284</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
