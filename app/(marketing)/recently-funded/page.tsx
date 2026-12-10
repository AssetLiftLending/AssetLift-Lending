import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import { Button } from '@/components/ui/button';
import { RecentlyFundedFootnote, RecentlyFundedGrid } from '@/components/landing/RecentlyFunded';
import { createMetadata } from '@/lib/metadata';

export const metadata: Metadata = createMetadata({
  title: 'Recently Funded Real Estate Investor Loans | AssetLift Lending',
  description:
    'Recent fix and flip and DSCR rental loans funded by AssetLift Lending for real estate investors, by market, loan type, amount, and month.',
  path: '/recently-funded',
});

const PROGRAM_LINKS = [
  {
    label: 'Fix & Flip Loans',
    href: '/loans/fix-and-flip',
    text: 'Purchase and rehab financing for investors buying, renovating, and reselling 1-4 unit properties.',
  },
  {
    label: 'DSCR Rental Loans',
    href: '/loans/dscr-rental',
    text: 'Long-term rental financing that qualifies primarily on the property’s cash flow.',
  },
  {
    label: 'Bridge Loans',
    href: '/loans/bridge',
    text: 'Short-term capital for acquisitions, transitions, and refinance timing gaps.',
  },
  {
    label: 'Ground-Up Construction',
    href: '/loans/ground-up-construction',
    text: 'Construction financing for residential investment builds, with draws tied to progress.',
  },
];

export default function RecentlyFundedPage() {
  return (
    <div className="pt-32 pb-20 md:pt-40">
      <div className="container px-4 md:px-6">
        <div className="mx-auto mb-10 max-w-6xl">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Recently Funded', href: '/recently-funded' }]} />
        </div>

        <div className="mx-auto max-w-6xl">
          <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-6xl">
            Recently Funded Investor Loans
          </h1>
          <p className="mb-10 max-w-3xl text-lg text-muted-foreground">
            A running list of business-purpose loans we have recently funded for real estate
            investors. Each card shows the market, loan type, purpose, property type, loan amount,
            and, where available, the month it funded. We never publish street addresses or borrower details.
          </p>

          <section aria-labelledby="funded-deals-heading">
            <h2 id="funded-deals-heading" className="mb-6 text-2xl font-bold text-foreground">
              Recently funded
            </h2>
            <RecentlyFundedGrid />
            <RecentlyFundedFootnote className="mt-6" />
          </section>

          <section className="mt-16">
            <h2 className="mb-3 text-2xl font-bold text-foreground">Loan programs behind these deals</h2>
            <p className="mb-6 max-w-3xl text-muted-foreground">
              Terms depend on the borrower, the property, and the exit plan. Read how each program
              works before you submit a scenario.
            </p>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {PROGRAM_LINKS.map((program) => (
                <Link
                  key={program.href}
                  href={program.href}
                  className="group rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/50 hover:bg-secondary/30"
                >
                  <span className="mb-2 inline-flex items-center gap-2 font-semibold text-foreground">
                    {program.label}
                    <ArrowRight className="h-4 w-4 text-primary transition-transform group-hover:translate-x-1" />
                  </span>
                  <p className="text-sm text-muted-foreground">{program.text}</p>
                </Link>
              ))}
            </div>
          </section>

          <section className="mt-16 rounded-2xl border border-border bg-secondary/20 p-6 text-center md:p-10">
            <h2 className="mb-3 text-2xl font-bold text-foreground">Have a deal in mind?</h2>
            <p className="mx-auto mb-6 max-w-2xl text-muted-foreground">
              Send us the property, the numbers, and your plan. We will tell you early what is
              realistic for the file.
            </p>
            <Button asChild size="lg" className="glow-primary">
              <Link href="/apply">
                Submit a Deal <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </section>
        </div>
      </div>
    </div>
  );
}
