import Link from 'next/link';
import { ArrowRight, CheckCircle2, FileText, MapPin, Phone } from 'lucide-react';
import {
  findTriStateProgramPage,
  type TriStateProgramPage as TriStateProgramPageData,
} from '@/lib/data/tri-state-program-pages';
import { CITIES } from '@/lib/data/cities';
import { FUNDED_DEALS } from '@/lib/data/funded-deals';

interface Props {
  page: TriStateProgramPageData;
}

function siblingHref(page: TriStateProgramPageData) {
  // Refinance pages live in states without a sibling program page.
  if (page.programSlug === 'dscr-refinance') return null;
  const siblingSlug = page.programSlug === 'fix-and-flip-loans' ? 'dscr-loans' : 'fix-and-flip-loans';
  if (findTriStateProgramPage(page.stateSlug, siblingSlug)) return `/lending/${page.stateSlug}/${siblingSlug}`;
  // Georgia has a refinance page but no DSCR purchase page.
  return findTriStateProgramPage(page.stateSlug, 'dscr-refinance')
    ? `/lending/${page.stateSlug}/dscr-refinance`
    : null;
}

/** Links a state's refinance page from its other program pages, unless siblingHref already does. */
function refinanceHref(page: TriStateProgramPageData) {
  if (page.programSlug === 'dscr-refinance') return null;
  const href = `/lending/${page.stateSlug}/dscr-refinance`;
  return findTriStateProgramPage(page.stateSlug, 'dscr-refinance') && siblingHref(page) !== href ? href : null;
}

function programHubHref(page: TriStateProgramPageData) {
  return page.programSlug === 'fix-and-flip-loans' ? '/loans/fix-and-flip' : '/loans/dscr-rental';
}

const DEFAULT_HIGHLIGHTS = [
  { label: 'Loan Size', value: '$50K-$5MM' },
  { label: 'Borrower', value: 'Experienced Investors' },
  { label: 'Property', value: 'Non-Owner Occupied' },
];

function applyHref(page: TriStateProgramPageData) {
  if (page.programSlug === 'dscr-loans') {
    return `/apply?loanPurpose=dscr&state=${page.stateAbbreviation}&source=${page.stateSlug}-dscr`;
  }
  if (page.programSlug === 'dscr-refinance') {
    return `/apply?loanPurpose=dscr&purpose=refinance&state=${page.stateAbbreviation}&source=${page.stateSlug}-dscr-refinance`;
  }
  // Prefills the strategy and tags the lead with the state page that sent it, like the DSCR pages above.
  return `/apply?loanPurpose=fix-and-flip&state=${page.stateAbbreviation}&source=${page.stateSlug}-fix-and-flip`;
}

function applyLabel(page: TriStateProgramPageData) {
  if (page.programSlug === 'dscr-loans') return `Request ${page.stateName} DSCR Terms`;
  if (page.programSlug === 'dscr-refinance') return `Request ${page.stateName} Refinance Terms`;
  return 'Upload Your Scenario Now';
}

function calculatorHref(page: TriStateProgramPageData) {
  return page.programSlug === 'fix-and-flip-loans'
    ? '/tools/fix-and-flip-calculator'
    : '/tools/dscr-calculator';
}

const PROGRAM_GUIDES = {
  'fix-and-flip-loans': [
    {
      label: 'Experienced Flipper Loan File Checklist',
      href: '/blog/how-experienced-flippers-package-deals-for-fast-approval',
    },
    {
      label: 'What Lenders Look For in Scope of Work',
      href: '/blog/what-lenders-look-for-in-scope-of-work',
    },
    {
      label: 'How to Compare Hard Money Term Sheets',
      href: '/blog/how-to-compare-hard-money-term-sheets',
    },
  ],
  'dscr-loans': [
    {
      label: 'DSCR File Checklist for Portfolio Investors',
      href: '/blog/dscr-loan-file-checklist-portfolio-investors',
    },
    {
      label: 'DSCR Loan Reserves Explained',
      href: '/blog/dscr-loan-reserves-explained',
    },
    {
      label: 'What Reserves Do Lenders Want?',
      href: '/blog/what-reserves-do-lenders-want',
    },
  ],
  'dscr-refinance': [
    {
      label: 'DSCR Cash-Out Refinance: Seasoning Rules and Examples',
      href: '/loans/dscr-cash-out-refinance',
    },
    {
      label: 'BRRRR: Refinancing Into a DSCR Loan',
      href: '/blog/brrrr-refinance-into-dscr-loan',
    },
    {
      label: 'How to Qualify for a DSCR Loan',
      href: '/blog/how-to-qualify-for-dscr-loan',
    },
    {
      label: 'DSCR Loan Reserves Explained',
      href: '/blog/dscr-loan-reserves-explained',
    },
  ],
} satisfies Record<TriStateProgramPageData['programSlug'], Array<{ label: string; href: string }>>;

function priorityMarketLinks(page: TriStateProgramPageData) {
  return CITIES.filter((city) => city.stateSlug === page.stateSlug).slice(0, 12);
}

export default function TriStateProgramPage({ page }: Props) {
  const marketLinks = priorityMarketLinks(page);
  const programGuides = PROGRAM_GUIDES[page.programSlug];

  return (
    <main>
      <section className="pt-10 pb-16 md:pb-20">
        <div className="container px-4 md:px-6">
          <div className="grid lg:grid-cols-[1.08fr_0.92fr] gap-10 items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary mb-4">
                {page.stateAbbreviation} Investor Lending
              </p>
              <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
                {page.h1}
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
                {page.intro}
              </p>
              <div className="grid gap-3 sm:grid-cols-3 mb-8">
                {(page.highlights ?? DEFAULT_HIGHLIGHTS).map((item) => (
                  <div key={item.label} className="rounded-xl border border-border bg-card px-4 py-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">{item.label}</p>
                    <p className="mt-1 font-bold">{item.value}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href={applyHref(page)}
                  className="inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 transition-colors"
                >
                  {applyLabel(page)}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <a
                  href="tel:+19296392284"
                  className="inline-flex items-center justify-center rounded-lg border border-border bg-background px-6 py-3 text-sm font-semibold hover:bg-secondary transition-colors"
                >
                  <Phone className="mr-2 h-4 w-4" />
                  Call Now
                </a>
              </div>
              {page.disclaimer && (
                <p className="mt-4 text-xs text-muted-foreground leading-relaxed">{page.disclaimer}</p>
              )}
            </div>

            <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
              <h2 className="text-2xl font-bold mb-5">Best-Fit Borrower Profile</h2>
              <div className="space-y-4">
                {page.fit.map((item) => (
                  <div key={item} className="flex gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
                    <p className="text-sm text-muted-foreground">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {page.stateSlug === 'new-york' && page.programSlug === 'dscr-loans' && (
        <section className="pb-14"><div className="container px-4 md:px-6"><div className="rounded-3xl border border-border bg-card p-6 md:p-8"><h2 className="mb-3 text-2xl font-bold">Review a New York rental property</h2><p className="mb-4 max-w-4xl text-muted-foreground">Send the property address, purchase price or current value, monthly rent, taxes, insurance, HOA or common charges, requested loan amount, entity details, and target closing date.</p><p className="mb-5 text-xs font-semibold uppercase tracking-wide text-primary">Business-purpose, non-owner-occupied properties only. Long-term lease support and short-term-rental assumptions are reviewed separately.</p><div className="flex flex-col gap-3 sm:flex-row"><Link href="/apply?loanPurpose=dscr&state=NY&source=new-york-dscr" className="rounded-lg bg-primary px-6 py-3 text-center font-semibold text-primary-foreground">Request New York DSCR Terms</Link><Link href="/tools/dscr-calculator" className="rounded-lg border border-border px-6 py-3 text-center font-semibold">Calculate DSCR</Link></div></div></div></section>
      )}

      {page.dealExample && (
        <section className="pb-14">
          <div className="container px-4 md:px-6">
            <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
              <h2 className="text-2xl font-bold mb-3">{page.dealExample.heading}</h2>
              <p className="max-w-3xl text-muted-foreground leading-relaxed mb-5">{page.dealExample.intro}</p>
              <dl className="max-w-3xl divide-y divide-border">
                {page.dealExample.rows.map((row) => (
                  <div key={row.label} className="flex items-baseline justify-between gap-6 py-3 text-sm">
                    <dt className="text-muted-foreground">{row.label}</dt>
                    <dd className="font-semibold tabular-nums">{row.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 max-w-3xl text-sm text-muted-foreground leading-relaxed">{page.dealExample.note}</p>
            </div>
          </div>
        </section>
      )}

      <section className="py-14 md:py-18 bg-secondary/25">
        <div className="container px-4 md:px-6">
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-border bg-card p-6">
              <MapPin className="h-6 w-6 text-primary mb-4" />
              <h2 className="text-xl font-bold mb-4">Priority {page.stateAbbreviation} Markets</h2>
              <div className="flex flex-wrap gap-2">
                {marketLinks.map((market) => (
                  <Link
                    key={`${market.stateSlug}-${market.citySlug}`}
                    href={`/lending/${market.stateSlug}/${market.citySlug}`}
                    className="rounded-full bg-secondary px-3 py-1 text-sm hover:bg-primary/10 hover:text-primary transition-colors"
                  >
                    {market.cityName}
                  </Link>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6 lg:col-span-2">
              <h2 className="text-xl font-bold mb-4">Local Underwriting Notes</h2>
              <div className="grid md:grid-cols-3 gap-4">
                {page.localNotes.map((note) => (
                  <p key={note} className="rounded-xl bg-background p-4 text-sm text-muted-foreground">
                    {note}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {(() => {
        const deals = FUNDED_DEALS.filter((d) => d.stateSlug === page.stateSlug);
        if (deals.length === 0) return null;
        return (
          <section className="pb-14">
            <div className="container px-4 md:px-6">
              <div className="rounded-2xl border border-border bg-card p-6">
                <h2 className="text-xl font-bold mb-4">Recently Funded in {page.stateName}</h2>
                <ul className="grid md:grid-cols-2 gap-3 text-sm">
                  {deals.map((d) => (
                    <li key={d.id} className="rounded-xl bg-background p-4 text-muted-foreground">
                      <span className="font-semibold text-foreground">${d.amount.toLocaleString('en-US')}</span>{' '}
                      {d.loanType} ({d.purpose.toLowerCase()}), {d.propertyType.toLowerCase()} in {d.city}, {d.stateAbbr}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-sm">
                  <Link href="/recently-funded" className="text-primary hover:underline">See all recently funded loans</Link>
                  {' · '}
                  <Link href="/key-facts" className="text-primary hover:underline">Key facts and terms</Link>
                </p>
              </div>
            </div>
          </section>
        );
      })()}

      <section className="py-16 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-10">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary mb-4">
                Faster Review
              </p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                What to send with your scenario
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                The goal is to qualify serious investor files quickly and avoid wasting time on
                owner-occupied, undercapitalized, or unclear requests.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              {page.whatToPrepare.map((item) => (
                <div key={item} className="rounded-2xl border border-border bg-card p-5">
                  <FileText className="h-5 w-5 text-primary mb-3" />
                  <p className="font-medium">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-16 md:pb-24">
        <div className="container px-4 md:px-6">
          <div className="grid lg:grid-cols-[1fr_0.8fr] gap-8">
            <div>
              <h2 className="text-3xl font-bold tracking-tight mb-6">
                {page.stateAbbreviation} {page.programName} Questions
              </h2>
              <div className="space-y-4">
                {page.faqs.map((faq) => (
                  <div key={faq.question} className="rounded-2xl border border-border bg-card p-6">
                    <h3 className="font-semibold mb-2">{faq.question}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </div>
                ))}
              </div>
              {page.sources && page.sources.length > 0 && (
                <div className="mt-8 text-sm text-muted-foreground">
                  <h3 className="font-semibold text-foreground mb-2">Sources</h3>
                  <ul className="space-y-1">
                    {page.sources.map((source) => (
                      <li key={source.href}>
                        <a href={source.href} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                          {source.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2">General information as of December 2026, not legal or tax advice.</p>
                </div>
              )}
            </div>

            <aside className="rounded-2xl border border-border bg-secondary/25 p-6 md:p-8 h-fit">
              <h2 className="text-2xl font-bold mb-4">Related Pages</h2>
              <div className="grid gap-3">
                <Link className="rounded-xl bg-card border border-border px-4 py-3 text-sm font-medium hover:border-primary/50 transition-colors" href={`/lending/${page.stateSlug}`}>
                  {page.stateName} lending overview
                </Link>
                <Link className="rounded-xl bg-card border border-border px-4 py-3 text-sm font-medium hover:border-primary/50 transition-colors" href={programHubHref(page)}>
                  {page.programName} program details
                </Link>
                <Link className="rounded-xl bg-card border border-border px-4 py-3 text-sm font-medium hover:border-primary/50 transition-colors" href={calculatorHref(page)}>
                  Run the matching calculator
                </Link>
                {siblingHref(page) && (
                  <Link className="rounded-xl bg-card border border-border px-4 py-3 text-sm font-medium hover:border-primary/50 transition-colors" href={siblingHref(page)!}>
                    See the other {page.stateAbbreviation} investor loan page
                  </Link>
                )}
                {refinanceHref(page) && (
                  <Link className="rounded-xl bg-card border border-border px-4 py-3 text-sm font-medium hover:border-primary/50 transition-colors" href={refinanceHref(page)!}>
                    {page.stateName} DSCR refinance
                  </Link>
                )}
                {marketLinks.slice(0, 4).map((market) => (
                  <Link
                    key={`${market.stateSlug}-${market.citySlug}`}
                    className="rounded-xl bg-card border border-border px-4 py-3 text-sm font-medium hover:border-primary/50 transition-colors"
                    href={`/lending/${market.stateSlug}/${market.citySlug}`}
                  >
                    Hard money loans in {market.cityName}
                  </Link>
                ))}
                {programGuides.map((guide) => (
                  <Link
                    key={guide.href}
                    className="rounded-xl bg-card border border-border px-4 py-3 text-sm font-medium hover:border-primary/50 transition-colors"
                    href={guide.href}
                  >
                    {guide.label}
                  </Link>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
