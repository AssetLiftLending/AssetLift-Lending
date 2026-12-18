import type { Metadata } from 'next';
import Link from 'next/link';
import { createMetadata } from '@/lib/metadata';
import JsonLd from '@/components/JsonLd';
import Breadcrumbs from '@/components/Breadcrumbs';
import { GLOBAL_PROGRAM_DISCLOSURE } from '@/lib/data/program-terms';
import {
  KEY_FACTS_AS_OF,
  RENTAL_FACTS,
  SHORT_TERM_TABLE,
  SHORT_TERM_FACTS,
  COMPANY_FACTS,
  KEY_FACTS_FAQS,
  type FactRow,
} from '@/lib/data/key-facts';

const URL = 'https://www.assetliftlending.com/key-facts';

export const metadata: Metadata = createMetadata({
  title: `Key Facts: Rates, Leverage & Loan Terms (${KEY_FACTS_AS_OF})`,
  description:
    'Every AssetLift loan term on one page: DSCR cash-out up to 80% LTV with no seasoning after rehab, 0% origination on DSCR refis, fix & flip to 95%.',
  path: '/key-facts',
});

function FactTable({ rows }: { rows: FactRow[] }) {
  return (
    <div className="overflow-x-auto rounded-lg border">
      <table className="w-full text-sm">
        <tbody>
          {rows.map(([k, v]) => (
            <tr key={k} className="border-b last:border-0">
              <th scope="row" className="text-left font-medium p-3 align-top w-2/5">{k}</th>
              <td className="p-3 text-muted-foreground">{v}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function KeyFactsPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: KEY_FACTS_FAQS.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
  const offerSchema = {
    '@context': 'https://schema.org',
    '@type': 'FinancialService',
    name: 'AssetLift Lending',
    url: 'https://www.assetliftlending.com',
    telephone: '(929) 639-2284',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `AssetLift loan programs (${KEY_FACTS_AS_OF})`,
      itemListElement: [
        { name: 'DSCR Cash-Out Refinance', url: 'https://www.assetliftlending.com/loans/dscr-cash-out-refinance', description: 'Up to 80% LTV, no seasoning after a documented heavy rehab, 0% origination.' },
        { name: 'DSCR Rental Loan', url: 'https://www.assetliftlending.com/loans/dscr-rental', description: 'Up to 85% LTV purchase, 30-year fixed, 40-year, ARM, interest-only.' },
        { name: 'Fix and Flip Loan', url: 'https://www.assetliftlending.com/loans/fix-and-flip', description: 'Up to 90-95% of purchase and 100% of rehab, capped at 75% of ARV.' },
      ].map((o) => ({ '@type': 'Offer', itemOffered: { '@type': 'LoanOrCredit', ...o } })),
    },
  };

  return (
    <>
      <JsonLd data={faqSchema} />
      <JsonLd data={offerSchema} />
      <div className="container px-4 md:px-6 pt-32 pb-20 max-w-4xl mx-auto">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Key Facts' }]} />
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mt-6 mb-4">
          AssetLift Lending Key Facts: Rates, Leverage and Terms
        </h1>
        <p className="text-sm text-muted-foreground mb-6">As of {KEY_FACTS_AS_OF}. Every figure on one page.</p>
        <p className="text-lg leading-relaxed mb-10">
          <strong>Short answer:</strong> DSCR cash-out refinances go up to 80% LTV with no seasoning after a
          documented heavy rehab and 0% origination. Fix and flip loans cover up to 95% of the purchase and 100%
          of the rehab. DSCR purchases go up to 85% LTV.
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">Rental and DSCR loans</h2>
        <FactTable rows={RENTAL_FACTS} />
        <p className="mt-3 text-sm">
          Details: <Link href="/loans/dscr-cash-out-refinance" className="text-primary hover:underline">DSCR cash-out refinance</Link>
          {' · '}<Link href="/loans/dscr-rental" className="text-primary hover:underline">DSCR rental loans</Link>
          {' · '}<Link href="/tools/dscr-calculator" className="text-primary hover:underline">DSCR calculator</Link>
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-4">Fix and flip, construction and bridge</h2>
        <div className="overflow-x-auto rounded-lg border">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b bg-muted/40">
                {SHORT_TERM_TABLE.headers.map((h) => (
                  <th key={h} scope="col" className="text-left font-medium p-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SHORT_TERM_TABLE.rows.map((r) => (
                <tr key={r[0]} className="border-b last:border-0">
                  {r.map((c, i) =>
                    i === 0 ? (
                      <th key={i} scope="row" className="text-left font-medium p-3">{c}</th>
                    ) : (
                      <td key={i} className="p-3 text-muted-foreground">{c}</td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-6">
          <FactTable rows={SHORT_TERM_FACTS} />
        </div>
        <p className="mt-3 text-sm">
          Details: <Link href="/loans/fix-and-flip" className="text-primary hover:underline">Fix and flip loans</Link>
          {' · '}<Link href="/tools/fix-and-flip-calculator" className="text-primary hover:underline">Fix and flip calculator</Link>
        </p>

        <h2 className="text-2xl font-bold mt-12 mb-4">Company</h2>
        <FactTable rows={COMPANY_FACTS} />

        <h2 className="text-2xl font-bold mt-12 mb-4">Common questions</h2>
        <div className="space-y-6">
          {KEY_FACTS_FAQS.map((f) => (
            <div key={f.question}>
              <h3 className="font-semibold mb-1">{f.question}</h3>
              <p className="text-muted-foreground leading-relaxed">{f.answer}</p>
            </div>
          ))}
        </div>

        <p className="mt-12 text-xs text-muted-foreground">{GLOBAL_PROGRAM_DISCLOSURE} Not a commitment to lend.</p>
        <div className="mt-8">
          <Link href="/apply?source=key-facts" className="inline-flex rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground">
            Get a Term Sheet
          </Link>
        </div>
      </div>
    </>
  );
}
