import type { Metadata } from 'next';
import Link from 'next/link';
import { createMetadata } from '@/lib/metadata';
import JsonLd from '@/components/JsonLd';
import Breadcrumbs from '@/components/Breadcrumbs';
import BridgeCalculator from './BridgeCalculator';

const bridgeFaqs: Array<{ question: string; answer: string }> = [
  {
    question: 'How is interest on a bridge loan calculated?',
    answer:
      'Most investor bridge loans are interest-only. The monthly payment is the loan balance times the annual rate, divided by 12. On a $280,000 loan at 10%, that is $2,333 a month. The full principal is repaid at the end, from a sale or a refinance. Confirm in your term sheet whether interest is charged on the full loan from closing or only on funds actually advanced.',
  },
  {
    question: 'What are points on a bridge loan?',
    answer:
      'A point is 1% of the loan amount, charged by the lender at closing. Two points on a $280,000 loan is $5,600. Points are usually either paid in cash at closing or deducted from the loan proceeds. Either way, they are part of the cost of the loan.',
  },
  {
    question: 'Why does paying a bridge loan off early raise the effective cost?',
    answer:
      'Points and closing fees are paid once, whether you keep the loan for 4 months or 12. The shorter the hold, the more those fixed costs count per month. In this page\'s example, the same loan costs about 14.3% a year all-in over 9 months, but about 16.5% a year over 6 months, even though the interest rate does not change. You still pay less in total dollars by exiting sooner.',
  },
  {
    question: 'What happens if I need more time than the loan term?',
    answer:
      'Many bridge lenders offer extensions, usually for a fee charged as a percentage of the loan amount, and sometimes only if the loan is current and the project is on track. Extension terms differ widely between lenders and are not automatic. Read the extension section of the term sheet before closing, and model an extension in this calculator so the deal still works if the sale or refinance runs late.',
  },
  {
    question: 'Do bridge loans have prepayment penalties?',
    answer:
      'It depends on the lender. Some bridge loans can be paid off at any time without a penalty; others have a prepayment penalty or a minimum number of months of interest. This calculator assumes neither. If your term sheet has one, add it to the fees field.',
  },
  {
    question: 'What exit do bridge lenders want to see?',
    answer:
      'A bridge loan is repaid by an event: a sale, a refinance into long-term debt such as a DSCR rental loan, or another payoff source. Lenders want that exit to be realistic from day one. That means comparable sales for a sale exit, or rent and value that support the refinance for a hold exit.',
  },
  {
    question: 'Is a bridge loan the same as a hard money loan?',
    answer:
      'The terms overlap. Both are short-term loans secured by real estate. "Bridge" describes the purpose: covering a gap until a sale or permanent financing. "Hard money" describes a private, asset-based lender. Many hard money lenders make bridge loans. See the bridge vs hard money comparison for the differences that matter to a borrower.',
  },
];

export const metadata: Metadata = createMetadata({
  title: 'Bridge Loan Calculator: Monthly Interest & Total Cost',
  description:
    'Free bridge loan calculator: monthly interest-only payment, points, fees, extension cost and all-in annual cost. Business-purpose real estate loans.',
  path: '/tools/bridge-loan-calculator',
});

export default function BridgeLoanCalculatorPage() {
  const appSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Bridge Loan Calculator',
    description:
      'Estimate the monthly interest-only payment, upfront points and fees, extension cost, and all-in annualized cost of a short-term real estate bridge loan.',
    url: 'https://www.assetliftlending.com/tools/bridge-loan-calculator',
    applicationCategory: 'FinanceApplication',
    provider: { '@type': 'FinancialService', name: 'AssetLift Lending' },
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: bridgeFaqs.map((faq) => ({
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
            { label: 'Bridge Loan Calculator' },
          ]}
        />
      </div>
      <BridgeCalculator />

      <section className="container px-4 md:px-6 py-16 max-w-4xl mx-auto">
        <div className="prose prose-lg dark:prose-invert max-w-none">
          <h2 className="text-3xl font-bold tracking-tight mb-6">What this bridge loan calculator shows</h2>
          <div className="mb-6 flex flex-wrap gap-3 text-sm not-prose">
            {[
              ['Bridge loans', '/loans/bridge'],
              ['Bridge vs hard money', '/compare/bridge-loans-vs-hard-money-loans'],
              ['Prepayment penalties', '/blog/hard-money-lender-prepayment-penalty'],
              ['BRRRR to DSCR refinance', '/blog/brrrr-refinance-into-dscr-loan'],
              ['DSCR calculator', '/tools/dscr-calculator'],
            ].map(([label, href]) => (
              <Link key={href} href={href} className="rounded-full border border-border px-3 py-2 hover:border-primary/50">
                {label}
              </Link>
            ))}
          </div>
          <p className="text-muted-foreground leading-relaxed">
            A bridge loan&apos;s rate is only part of what it costs. Points and fees are paid up front,
            interest runs every month you hold the loan, and an extension adds a fee plus more
            interest. This calculator puts those together so you can see four numbers before you sign:
            the monthly interest-only payment, the cash cost at closing, the total dollar cost over
            your expected hold, and that total expressed as a yearly percentage of the loan.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Use the numbers from your actual term sheet. The starting values are only an example and
            are not AssetLift Lending&apos;s rates or terms.
          </p>

          <h2 className="text-3xl font-bold tracking-tight mt-12 mb-6">The formulas</h2>
          <div className="not-prose rounded-lg border bg-card p-5 text-sm text-muted-foreground space-y-2">
            <p><span className="font-medium text-foreground">Loan amount</span> = purchase price or value × loan-to-value</p>
            <p><span className="font-medium text-foreground">Monthly interest</span> = loan amount × annual rate ÷ 12</p>
            <p><span className="font-medium text-foreground">Interest cost</span> = monthly interest × (months held + extension months)</p>
            <p><span className="font-medium text-foreground">Points</span> = loan amount × points %</p>
            <p><span className="font-medium text-foreground">Extension fee</span> = loan amount × extension fee % (only if you extend)</p>
            <p><span className="font-medium text-foreground">Total cost</span> = interest + points + other fees + extension fee</p>
            <p><span className="font-medium text-foreground">All-in yearly cost</span> = total cost ÷ loan amount ÷ total months × 12</p>
          </div>

          <h2 className="text-3xl font-bold tracking-tight mt-12 mb-6">Worked example</h2>
          <p className="text-muted-foreground leading-relaxed">
            Hypothetical inputs: a $400,000 purchase at 70% loan-to-value, a 10% rate, 2 points,
            $3,500 of other lender and third-party fees, and a 9-month hold. These are example numbers
            run through this page&apos;s formulas, not a quote.
          </p>
          <div className="not-prose rounded-lg border bg-card p-5 my-4">
            <div className={row}><span>Loan amount</span><span className="font-medium text-foreground">$280,000</span></div>
            <div className={row}><span>Monthly interest-only payment</span><span className="font-medium text-foreground">$2,333</span></div>
            <div className={row}><span>Interest over 9 months</span><span className="font-medium text-foreground">$21,000</span></div>
            <div className={row}><span>Points (2%)</span><span className="font-medium text-foreground">$5,600</span></div>
            <div className={row}><span>Other fees</span><span className="font-medium text-foreground">$3,500</span></div>
            <div className={row}><span>Total cost</span><span className="font-semibold text-foreground">$30,100</span></div>
            <div className="flex justify-between gap-4 py-2 text-sm"><span>All-in yearly cost</span><span className="font-semibold text-foreground">about 14.3%</span></div>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            <strong className="text-foreground">If you finish in 6 months instead:</strong> interest
            drops to $14,000 and the total to $23,100, but the all-in yearly cost rises to about 16.5%,
            because the same $9,100 of points and fees is spread over fewer months. Finishing early
            still saves you $7,000.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            <strong className="text-foreground">If you need a 3-month extension at 1%:</strong> add
            $7,000 of interest and a $2,800 extension fee. The total becomes $39,900 over 12 months,
            about 14.3% a year (14.25% exactly). The yearly rate barely moves, but the extra $9,800 comes straight out
            of the deal&apos;s profit.
          </p>

          <h2 className="text-3xl font-bold tracking-tight mt-12 mb-6">What the calculator leaves out</h2>
          <ul className="text-muted-foreground space-y-2 ml-4 list-disc">
            <li>Title insurance, recording fees, transfer taxes and other closing costs on the purchase.</li>
            <li>Property taxes, insurance, utilities and any reserves or escrows the lender holds back.</li>
            <li>Prepayment penalties, minimum-interest periods, default interest and late fees.</li>
            <li>Costs of the exit itself: sale commissions, or the points and fees on the refinance loan.</li>
            <li>Rehab or construction funds. If the project includes renovation, use the <Link href="/tools/fix-and-flip-calculator" className="text-primary">fix and flip calculator</Link> instead.</li>
          </ul>

          <h2 className="text-3xl font-bold tracking-tight mt-12 mb-6">Questions to ask before you sign a bridge term sheet</h2>
          <ul className="text-muted-foreground space-y-2 ml-4 list-disc">
            <li>Is interest charged on the full loan from day one, or only on funds advanced?</li>
            <li>Are points paid in cash at closing or taken from the loan proceeds?</li>
            <li>Is there a prepayment penalty or a minimum number of months of interest?</li>
            <li>What does an extension cost, how long is it, and what conditions must be met to get one?</li>
            <li>What has to be true at payoff: a signed sale contract, a refinance commitment, a minimum value?</li>
          </ul>

          <h2 className="text-3xl font-bold tracking-tight mt-12 mb-6">Frequently asked questions</h2>
          <div className="not-prose space-y-4">
            {bridgeFaqs.map((faq) => (
              <div key={faq.question} className="rounded-lg border bg-card p-5">
                <h3 className="font-semibold text-foreground">{faq.question}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
              </div>
            ))}
          </div>

          <div className="not-prose mt-12 rounded-2xl border border-primary/20 bg-primary/5 p-6">
            <h2 className="text-2xl font-bold">Have a bridge deal to price?</h2>
            <p className="mt-2 text-muted-foreground">
              Send the property, the amount you need and your exit plan, and we will review it.
              Business-purpose, non-owner-occupied properties only.
            </p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <Link href="/apply?source=bridge-loan-calculator&strategy=bridge" className="rounded-lg bg-primary px-6 py-3 text-center font-semibold text-primary-foreground">Send the deal</Link>
              <Link href="/loans/bridge" className="rounded-lg border border-border px-6 py-3 text-center font-semibold">See bridge loans</Link>
              <a href="tel:+19296392284" className="rounded-lg px-6 py-3 text-center font-semibold text-primary">Call 929-639-2284</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
