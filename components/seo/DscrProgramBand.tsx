import Link from 'next/link';
import { ArrowRight, Calculator, Check } from 'lucide-react';
import FlipExperience from '@/components/landing/FlipExperience';
import { GLOBAL_PROGRAM_DISCLOSURE, PROGRAM_TERMS } from '@/lib/data/program-terms';

/**
 * The DSCR program, in the same cinematic treatment as the home page and the
 * fix-and-flip walkthrough: a 3D rental at dusk that the camera walks through
 * as you scroll (for rent, move-in day, life on the porch, cash-out refinance),
 * with the program terms as live counters and story cards. Added to
 * /loans/dscr-rental below the existing hero; nothing already on the page is
 * changed.
 *
 * Figures: purchase 85%, cash-out 80% and zero origination are the owner's
 * stated program terms; everything else is the site's existing DSCR program copy
 * (lib/data/loan-products.ts, lib/data/program-terms.ts).
 */

const STATS = [
  { value: 'Up to 85%', label: 'LTV on qualifying purchases', dot: 'bg-primary' },
  { value: 'Up to 80%', label: 'LTV on qualifying cash-out refinances', dot: 'bg-sky-400' },
  { value: '0%', label: 'Origination as low as', dot: 'bg-emerald-500' },
  { value: '$100K–$5M', label: 'Loan amounts', dot: 'bg-violet-400' },
];

const DETAILS = [
  'Qualify on the property’s rent, not tax returns, W-2s or 1099s',
  '30-year fixed or 5/6 ARM',
  'Interest-only option for the first 5 to 10 years',
  '660 minimum credit score',
  'Minimum DSCR of 1.0 (lower available with adjustments)',
  'Close in your LLC or entity name',
  'Single-family, 2-4 unit, warrantable condos, townhomes and eligible short-term rentals',
  'Purchases, rate-term refinances and cash-out refinances',
];

/** The opening over the first shot of the rental walk. */
function Intro() {
  return (
    <div className="relative flex min-h-[100svh] items-end pb-24 pt-28 text-foreground sm:items-center sm:pb-28">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-night/90 via-night/55 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-night to-transparent" />
      <div className="container relative px-4 md:px-6">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-white/85 backdrop-blur-md">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
            The DSCR program
          </p>
          <h2 id="dscr-program-heading" className="mt-5 font-display text-4xl font-extrabold leading-[1.04] text-white sm:text-5xl lg:text-6xl">
            Buy, refinance or cash out.{' '}
            <span className="block text-primary">Qualify on the rent.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-white/75">
            Rental property loans sized on the property’s cash flow, not your personal income. One program for
            purchases, refinances and cash-out refinances on non-owner-occupied rentals.
          </p>
        </div>
        <ul className="mt-10 grid max-w-4xl grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4" aria-label="DSCR program terms">
          {STATS.map((s) => (
            <li key={s.label} className="rounded-2xl border border-white/10 bg-night/55 p-4 shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-md sm:p-5">
              <span className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.1em] text-white/60 sm:text-[11px]">
                <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${s.dot}`} aria-hidden="true" />
                {s.label}
              </span>
              <span className="mt-2 block whitespace-nowrap font-display text-2xl font-extrabold tabular-nums text-white sm:text-3xl">
                {s.value}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function DscrProgramBand() {
  return (
    <section aria-labelledby="dscr-program-heading">
      <FlipExperience walk="rental" hero={<Intro />} />

      <div className="dark relative overflow-hidden bg-night py-20 text-foreground md:py-24">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_80%_0%,rgba(124,92,255,0.18),transparent_70%),radial-gradient(ellipse_50%_40%_at_10%_100%,rgba(224,172,58,0.12),transparent_70%)]"
          aria-hidden="true"
        />
        <div className="container relative px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8">
              <h3 className="font-display text-2xl font-bold text-white">The whole program</h3>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {DETAILS.map((d) => (
                  <li key={d} className="flex items-start gap-3 text-sm leading-relaxed text-white/80">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col justify-between rounded-3xl border border-primary/25 bg-primary/[0.06] p-6 md:p-8">
              <div>
                <h3 className="font-display text-2xl font-bold text-white">Send the rental.</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  Address, purchase price or value, monthly rent, taxes, insurance, HOA dues and the loan amount you
                  want. We’ll review it across our DSCR programs.
                </p>
              </div>
              <div className="mt-6 flex flex-col gap-3">
                <Link
                  href="/apply?loanPurpose=dscr&source=dscr-program-band"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
                >
                  Request DSCR Terms <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/tools/dscr-calculator"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white hover:border-primary hover:text-primary"
                >
                  <Calculator className="h-4 w-4" /> Calculate DSCR First
                </Link>
              </div>
            </div>
          </div>

          <p className="mt-8 max-w-4xl text-xs leading-relaxed text-white/50">
            Maximum leverage is not available on every file and depends on credit, DSCR, property type, liquidity,
            rent support, value, seasoning, and program guidelines. {PROGRAM_TERMS.dscr.disclosure} {GLOBAL_PROGRAM_DISCLOSURE}
          </p>
        </div>
      </div>
    </section>
  );
}
