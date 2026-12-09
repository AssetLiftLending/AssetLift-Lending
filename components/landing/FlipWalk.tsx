'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PROGRAM_TERMS } from '@/lib/data/program-terms';

/**
 * "Walk the flip": the four stops of a fix-and-flip, contract to exit, told
 * as one scroll. A gold measuring-tape rail fills as you go and the picture
 * on the left changes with each stop. Every figure comes from the program
 * terms used across the site.
 */

type Stop = {
  id: string;
  when: string;
  title: string;
  body: string;
  visual: 'sheet' | 'clock' | 'rehab' | 'exit';
};

const STOPS: Stop[] = [
  {
    id: 'contract',
    when: 'Under contract',
    title: 'Send us the deal.',
    body: 'Address, purchase price, rehab budget and after-repair value. That is enough for preliminary options within 24 hours, before you spend money on a full file.',
    visual: 'sheet',
  },
  {
    id: 'close',
    when: 'Closing',
    title: 'Close on your timeline.',
    body: 'Up to 95% of the purchase financed, with closings in as fast as 5 business days, subject to underwriting, valuation, title and file complexity.',
    visual: 'clock',
  },
  {
    id: 'rehab',
    when: 'Rehab',
    title: 'Rehab money moves when the work does.',
    body: 'Up to 100% of the approved rehab budget is held in escrow and released in draws as the work is completed, so capital follows the job, not the calendar.',
    visual: 'rehab',
  },
  {
    id: 'exit',
    when: 'Exit',
    title: 'Sell it, or keep it.',
    body: 'No prepayment penalty when you sell early. If the numbers say hold, refinance into a DSCR rental loan instead.',
    visual: 'exit',
  },
];

function DealSheet() {
  const rows = ['Property address', 'Purchase price', 'Rehab budget', 'After-repair value', 'Exit plan'];
  return (
    <div className="blueprint-grid relative flex h-full w-full items-center justify-center p-6 sm:p-10">
      <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-night/85 p-6 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur">
        <p className="font-display text-lg font-semibold text-foreground">The deal, in five lines</p>
        <dl className="mt-5 space-y-4">
          {rows.map((r) => (
            <div key={r} className="flex items-end justify-between gap-4">
              <dt className="text-sm text-muted-foreground">{r}</dt>
              <dd aria-hidden="true" className="mb-1 h-px flex-1 border-b border-dashed border-white/20" />
            </div>
          ))}
        </dl>
        <p className="mt-6 inline-flex rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
          Preliminary options within 24 hours
        </p>
      </div>
    </div>
  );
}

function ClosingClock() {
  const days = [1, 2, 3, 4, 5];
  return (
    <div className="blueprint-grid relative flex h-full w-full flex-col justify-center gap-8 p-6 sm:p-10">
      <p className="font-display text-5xl font-bold tracking-tight text-foreground sm:text-6xl">
        5 <span className="text-2xl font-semibold text-muted-foreground sm:text-3xl">business days</span>
      </p>
      <div>
        <div className="tape relative h-14 rounded-md">
          <div className="absolute inset-y-0 left-0 w-full rounded-md bg-primary/90" />
          <div className="tape-ticks absolute inset-0" aria-hidden="true" />
        </div>
        <ol className="mt-3 grid grid-cols-5 text-xs text-muted-foreground">
          {days.map((d) => (
            <li key={d} className={d === 5 ? 'text-right font-semibold text-primary' : ''}>
              {d === 5 ? 'Close' : `Day ${d}`}
            </li>
          ))}
        </ol>
      </div>
      <p className="max-w-sm text-sm text-muted-foreground">
        As fast as, not a promise: timing depends on underwriting, valuation, title and how complete the file is.
      </p>
    </div>
  );
}

function PhotoStop({ src, alt, chips, focus = "object-center" }: { src: string; alt: string; chips: string[]; focus?: string }) {
  return (
    <div className="relative h-full w-full">
      <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className={`object-cover ${focus}`} />
      <div className="absolute inset-0 bg-gradient-to-t from-night via-night/30 to-transparent" />
      <ul className="absolute bottom-5 left-5 right-5 flex flex-wrap gap-2">
        {chips.map((c) => (
          <li key={c} className="rounded-full border border-white/20 bg-night/70 px-3.5 py-1.5 text-sm text-foreground backdrop-blur">
            {c}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Visual({ kind }: { kind: Stop['visual'] }) {
  if (kind === 'sheet') return <DealSheet />;
  if (kind === 'clock') return <ClosingClock />;
  if (kind === 'rehab') {
    return (
      <PhotoStop
        src="/renovation-funding-hero.png"
        focus="object-[68%_50%]"
        alt="Crew framing walls during an investment property renovation"
        chips={['Draw 1', 'Draw 2', 'Draw 3', 'Released as work is completed']}
      />
    );
  }
  return (
    <PhotoStop
      src="/hero-house.jpg"
      alt="Finished, renovated home at dusk ready to sell or rent"
      chips={['Sell: no prepayment penalty', 'Keep: refinance into DSCR']}
    />
  );
}

export default function FlipWalk() {
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);

  // Which stop is in the middle of the screen.
  useEffect(() => {
    const items = listRef.current?.querySelectorAll<HTMLElement>('[data-stop]');
    if (!items?.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.stop));
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // How far through the walk you are, for the tape rail.
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const el = listRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const mid = window.innerHeight / 2;
      setProgress(Math.min(1, Math.max(0, (mid - r.top) / r.height)));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(measure); };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="walk-the-flip" aria-labelledby="walk-the-flip-heading" className="dark relative bg-night py-20 text-foreground sm:py-28">
      <div className="container px-4 md:px-6">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-primary">Fix &amp; flip, start to finish</p>
          <h2 id="walk-the-flip-heading" className="mt-3 font-display text-4xl font-bold leading-[1.02] text-foreground sm:text-6xl">
            Walk a flip with us. Contract to closing table.
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
            Four stops on every fix-and-flip, and where AssetLift&apos;s capital shows up at each one.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* The picture for the stop you're on (desktop). */}
          <div className="hidden lg:block">
            <div className="sticky top-28 aspect-[4/5] max-h-[calc(100svh-9rem)] w-full overflow-hidden rounded-3xl border border-white/10 bg-background">
              {STOPS.map((s, i) => (
                <div
                  key={s.id}
                  aria-hidden={i !== active}
                  className={`absolute inset-0 transition-opacity duration-700 motion-reduce:transition-none ${i === active ? 'opacity-100' : 'opacity-0'}`}
                >
                  <Visual kind={s.visual} />
                </div>
              ))}
            </div>
          </div>

          <div className="relative pl-10 sm:pl-14">
            {/* The measuring tape: fills gold as you walk the flip. */}
            <div className="absolute bottom-0 left-0 top-0 w-5 sm:w-7" aria-hidden="true">
              <div className="rail-ticks absolute inset-0 rounded-full border border-white/10" />
              <div
                className="absolute left-0 right-0 top-0 rounded-full bg-primary/90"
                style={{ height: `${progress * 100}%` }}
              />
              <div className="rail-ticks rail-ticks-dark absolute inset-0 rounded-full" style={{ clipPath: `inset(0 0 ${100 - progress * 100}% 0)` }} />
            </div>

            <ol ref={listRef} className="space-y-6 lg:space-y-0">
              {STOPS.map((s, i) => (
                <li
                  key={s.id}
                  data-stop={i}
                  className="lg:flex lg:min-h-[78svh] lg:flex-col lg:justify-center"
                >
                  <div className={`transition-opacity duration-500 motion-reduce:transition-none ${i === active ? 'lg:opacity-100' : 'lg:opacity-40'}`}>
                    <p className="flex items-baseline gap-3 text-sm font-semibold text-primary">
                      <span className="font-display text-base tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                      {s.when}
                    </p>
                    <h3 className="mt-3 font-display text-3xl font-bold leading-tight text-foreground sm:text-4xl">{s.title}</h3>
                    <p className="mt-4 max-w-lg text-lg leading-relaxed text-muted-foreground">{s.body}</p>
                    {/* On phones the picture sits with its stop. */}
                    <div className={`mt-6 overflow-hidden rounded-2xl border border-white/10 bg-background lg:hidden ${s.visual === 'rehab' || s.visual === 'exit' ? 'relative aspect-[4/3]' : ''}`}>
                      <Visual kind={s.visual} />
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-sm text-muted-foreground">{PROGRAM_TERMS.fixAndFlip.disclosure}</p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/loans/fix-and-flip"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              See the fix &amp; flip program <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/tools/fix-and-flip-calculator"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              Run your flip numbers
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
