import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';
import { createMetadata } from '@/lib/metadata';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import FlipExperience from '@/components/landing/FlipExperience';
import { FULL_CHAPTERS, WALKTHROUGH_PATH } from '@/lib/flip3d/script';
import { PROGRAM_TERMS } from '@/lib/data/program-terms';

export const metadata: Metadata = createMetadata({
  title: 'Fix and Flip Process, Start to Finish | AssetLift Lending',
  description:
    'Walk a fix and flip from finding the house to the sale: contract, closing, demo, rehab draws, finishes, listing and payoff, financed by AssetLift.',
  path: WALKTHROUGH_PATH,
});

const STEPS = FULL_CHAPTERS.filter((c) => c.title);

function Intro() {
  return (
    <section className="dark relative flex min-h-[100svh] items-end pb-24 pt-28 text-foreground sm:items-center sm:pb-28">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-night/90 via-night/55 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-night to-transparent" />
      <div className="container relative px-4 md:px-6">
        <div className="max-w-2xl text-white">
          <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Loans', href: '/loans' }, { label: 'Fix & Flip', href: '/loans/fix-and-flip' }, { label: 'Start to finish' }]} />
          <h1 className="mt-6 font-display text-[2.6rem] font-extrabold leading-[1.02] sm:text-6xl lg:text-7xl">
            How a fix and flip works, <span className="text-primary">start to finish.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/80">
            Follow one sample house from the day you find it to the day it sells: the numbers, the contract, closing, demo, every
            rehab draw, the finishes, the listing and the payoff, and where AssetLift&apos;s financing comes in at each step.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/apply" className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-base font-semibold text-primary-foreground hover:bg-primary/90">
              Get my loan options <ArrowRight className="h-5 w-5" />
            </Link>
            <a href="tel:+19296392284" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-black/25 px-7 py-3.5 text-base font-semibold text-white hover:border-primary hover:text-primary">
              <Phone className="h-5 w-5" /> Call or Text (929) 639-2284
            </a>
          </div>
          <a href="#every-step" className="mt-10 inline-flex text-sm font-medium text-white/70 hover:text-primary">
            Scroll to walk the flip, or read every step
          </a>
        </div>
      </div>
    </section>
  );
}

export default function FixAndFlipWalkthroughPage() {
  const howTo = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How a fix and flip works, start to finish',
    description: 'The steps of a fix-and-flip project and how fix and flip financing works at each one.',
    step: STEPS.map((s, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: `${s.title} ${s.accent ?? ''}`.trim(),
      text: s.body,
    })),
  };

  return (
    <>
      <JsonLd data={howTo} />
      <main>
        <FlipExperience walk="full" hero={<Intro />} />

        <section id="every-step" aria-labelledby="every-step-heading" className="dark bg-night py-20 text-foreground sm:py-28">
          <div className="container px-4 md:px-6">
            <div className="max-w-3xl">
              <h2 id="every-step-heading" className="font-display text-4xl font-extrabold leading-[1.05] text-white sm:text-5xl">
                Every step, in order.
              </h2>
              <p className="mt-4 text-lg text-white/70">
                The same walk as text, for reading at your own pace. The house above is illustrative, not a real property.
              </p>
            </div>
            <ol className="mt-12 grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2">
              {STEPS.map((s, i) => (
                <li key={s.nav} className="bg-night p-6 sm:p-8">
                  <p className="flex items-baseline gap-3 text-sm font-semibold text-primary">
                    <span className="font-display tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                    {s.tag}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white">
                    {s.title} {s.accent}
                  </h3>
                  <p className="mt-3 leading-relaxed text-white/70">{s.body}</p>
                  {s.card && (
                    <ul className="mt-4 space-y-1.5 text-sm text-white/80">
                      {s.card.lines.map((l) => (
                        <li key={l.text} className="flex gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                          {l.text}
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ol>

            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { href: '/tools/fix-and-flip-calculator', title: 'Fix & flip calculator', text: 'Pressure-test purchase, rehab, hold and sale assumptions.' },
                { href: '/resources/fix-and-flip-deal-checklist', title: 'Deal checklist', text: 'What to line up before a property goes under contract.' },
                { href: '/resources/fix-and-flip-borrower-package', title: 'Borrower package', text: 'The documents to send so the file moves.' },
                { href: '/loans/fix-and-flip', title: 'Fix & flip loans', text: `${PROGRAM_TERMS.fixAndFlip.maxPurchaseLtc}, ${PROGRAM_TERMS.fixAndFlip.rehabFunding.toLowerCase()}.` },
              ].map((r) => (
                <Link key={r.href} href={r.href} className="group rounded-2xl border border-white/10 p-5 transition-colors hover:border-primary">
                  <p className="font-display text-lg font-bold text-white group-hover:text-primary">{r.title}</p>
                  <p className="mt-1 text-sm text-white/65">{r.text}</p>
                </Link>
              ))}
            </div>

            <p className="mt-12 max-w-3xl text-sm text-white/55">
              {PROGRAM_TERMS.fixAndFlip.disclosure} Business-purpose financing for non-owner-occupied investment properties only.
              Rates, fees, terms, leverage and timing are subject to underwriting approval and transaction-specific disclosures.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
