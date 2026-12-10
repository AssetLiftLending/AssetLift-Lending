import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import { createMetadata } from '@/lib/metadata';
import { STATES } from '@/lib/data/states';
import { EXCLUDED_STATE_ABBREVIATIONS } from '@/lib/data/footprint';

export const metadata: Metadata = createMetadata({
  title: 'State Disclosures | AssetLift Lending',
  description:
    'Review AssetLift Lending state-by-state website disclosures for business-purpose investment-property financing, coverage, and execution-model notes.',
  path: '/state-disclosures',
});

// Outside the approved 40-state footprint: the four never listed in STATES plus the
// six removed on Dec 7, 2026 (lib/data/footprint.ts).
const UNSERVED_STATES = new Set<string>(['AK', 'ND', 'SD', 'VT', ...EXCLUDED_STATE_ABBREVIATIONS]);

const EXCLUDED_STATE_ROWS = [
  { name: 'Alaska', abbreviation: 'AK', slug: 'alaska' },
  { name: 'North Dakota', abbreviation: 'ND', slug: 'north-dakota' },
  { name: 'South Dakota', abbreviation: 'SD', slug: 'south-dakota' },
  { name: 'Vermont', abbreviation: 'VT', slug: 'vermont' },
];

const STATE_ROWS = [
  ...STATES,
  ...EXCLUDED_STATE_ROWS.filter(
    (excludedState) => !STATES.some((state) => state.abbreviation === excludedState.abbreviation),
  ),
]
  .map((state) => ({
  ...state,
  currentlyServed: !UNSERVED_STATES.has(state.abbreviation),
}))
  .sort((a, b) => a.name.localeCompare(b.name));

export default function StateDisclosuresPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'State Disclosures | AssetLift Lending',
    description:
      'State-by-state website disclosure matrix for AssetLift Lending business-purpose financing programs and execution-model notes.',
    url: 'https://www.assetliftlending.com/state-disclosures',
  };

  return (
    <div className="pt-32 pb-20 md:pt-40">
      <JsonLd data={schema} />
      <div className="container px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10">
            <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'State Disclosures' }]} />
          </div>

          <div className="max-w-4xl mb-10">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              State Disclosures
            </h1>
            <p className="text-lg text-muted-foreground mb-4">
              This page is a website disclosure matrix, not a substitute for legal review. It is
              meant to make the public marketing posture clearer by separating states currently
              marketed on the site from states where AssetLift does not currently advertise
              availability.
            </p>
            <p className="text-muted-foreground">
              In every state, actual licensing and required disclosures should be confirmed against
              the exact transaction, entity, and program before advertising or closing a loan.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3 mb-10">
            <div className="rounded-2xl border border-border bg-card p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary mb-2">
                Borrower Type
              </p>
              <p className="text-muted-foreground">
                Business-purpose financing for non-owner-occupied residential investment
                properties only.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary mb-2">
                Execution Model
              </p>
              <p className="text-muted-foreground">
                Depending on the file, financing may be provided directly or through a lending
                partner.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary mb-2">
                Compliance Note
              </p>
              <p className="text-muted-foreground">
                State-specific licensing, fee, advertising, and closing disclosures should be
                reviewed with counsel and your licensing team.
              </p>
            </div>
          </div>

          <div className="overflow-hidden rounded-3xl border border-border bg-card">
            <div className="md:overflow-x-auto">
              {/* Below md each row stacks into a card with its own labels, so nothing runs off a phone screen. */}
              <table className="block w-full text-sm md:table md:min-w-full">
                <thead className="hidden bg-secondary/30 md:table-header-group">
                  <tr className="text-left">
                    <th className="px-4 py-4 font-semibold text-foreground">State</th>
                    <th className="px-4 py-4 font-semibold text-foreground">Website Status</th>
                    <th className="px-4 py-4 font-semibold text-foreground">Borrower Scope</th>
                    <th className="px-4 py-4 font-semibold text-foreground">Execution Note</th>
                    <th className="px-4 py-4 font-semibold text-foreground">Disclosure Note</th>
                  </tr>
                </thead>
                <tbody className="block md:table-row-group">
                  {STATE_ROWS.map((state, i) => (
                    <tr key={state.abbreviation} className={`block px-4 py-3 align-top md:table-row md:p-0 ${i > 0 ? 'border-t border-border' : 'md:border-t md:border-border'}`}>
                      <td className="block py-1 text-base font-medium text-foreground md:table-cell md:px-4 md:py-4 md:text-sm">
                        {state.name} ({state.abbreviation})
                      </td>
                      <td className="block py-1 text-muted-foreground md:table-cell md:px-4 md:py-4">
                        <span className="block text-xs font-semibold uppercase tracking-wide text-foreground/70 md:hidden">Website Status</span>
                        {state.currentlyServed
                          ? 'Currently marketed as an active coverage state'
                          : 'Not currently marketed as an active coverage state'}
                      </td>
                      <td className="block py-1 text-muted-foreground md:table-cell md:px-4 md:py-4">
                        <span className="block text-xs font-semibold uppercase tracking-wide text-foreground/70 md:hidden">Borrower Scope</span>
                        Business-purpose financing for non-owner-occupied investment properties
                        only.
                      </td>
                      <td className="block py-1 text-muted-foreground md:table-cell md:px-4 md:py-4">
                        <span className="block text-xs font-semibold uppercase tracking-wide text-foreground/70 md:hidden">Execution Note</span>
                        Funding channel may vary by transaction, program, and borrower profile.
                      </td>
                      <td className="block py-1 text-muted-foreground md:table-cell md:px-4 md:py-4">
                        <span className="block text-xs font-semibold uppercase tracking-wide text-foreground/70 md:hidden">Disclosure Note</span>
                        Confirm state-specific licensing, entity role, fee treatment, and required
                        disclosures before advertising or closing.
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
