import type { Metadata } from 'next';
import { createMetadata } from '@/lib/metadata';
import JsonLd from '@/components/JsonLd';
import Breadcrumbs from '@/components/Breadcrumbs';
import LoanProductPage from '@/components/seo/LoanProductPage';
import { DSCR_CASH_OUT_REFINANCE as product } from '@/lib/data/dscr-cash-out-refinance';

const URL = 'https://www.assetliftlending.com/loans/dscr-cash-out-refinance';

const DIRECT_ANSWER =
  'A DSCR cash-out refinance replaces the loan on a rental with a new 30-year loan sized on the property’s value and rent, and pays you the equity in cash. With AssetLift, cash-out goes up to 80% LTV after 6 months of ownership with 720+ credit. Owned less than 6 months? You can cash out up to 75% of the new appraised value with no seasoning when the renovation is documented (before and after photos, budget, and invoices) and the property is leased.';

export const metadata: Metadata = createMetadata({
  title: 'DSCR Cash-Out Refinance: 80% LTV, No Seasoning After Rehab',
  description: product.description,
  path: '/loans/dscr-cash-out-refinance',
  keywords: [
    'DSCR cash-out refinance',
    'no seasoning cash-out refinance',
    'DSCR refinance no seasoning',
    'BRRRR refinance',
    '80% LTV cash-out refinance rental property',
    'cash-out refinance investment property',
  ],
});

export default function DscrCashOutRefinancePage() {
  const loanSchema = {
    '@context': 'https://schema.org',
    '@type': 'LoanOrCredit',
    name: product.title,
    description: DIRECT_ANSWER,
    category: 'DSCR Cash-Out Refinance',
    provider: { '@type': 'FinancialService', name: 'AssetLift Lending' },
    url: URL,
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: product.faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };

  return (
    <>
      <JsonLd data={loanSchema} />
      <JsonLd data={faqSchema} />
      <div className="container px-4 md:px-6 pt-32">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Loans', href: '/loans' },
            { label: 'DSCR Rental', href: '/loans/dscr-rental' },
            { label: 'Cash-Out Refinance' },
          ]}
        />
      </div>
      <LoanProductPage
        product={product}
        directAnswer={DIRECT_ANSWER}
        cta={{
          heading: 'Price your cash-out refinance',
          copy: 'Send the property address, purchase date and price, rehab spent, current payoff, monthly rent, taxes, insurance, and how much cash you want out. We will price the no-seasoning path against waiting for 6 months so you can compare.',
          primaryLabel: 'Request Cash-Out Terms',
          primaryHref: '/apply?loanPurpose=dscr&purpose=refinance&source=dscr-cash-out-refinance',
          secondaryLabel: 'Run the Refinance Numbers',
          secondaryHref: '/tools/dscr-calculator',
        }}
      />
    </>
  );
}
