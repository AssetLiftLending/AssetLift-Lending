'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { PROGRAM_TERMS } from '@/lib/data/program-terms';

/**
 * The whole flip in four numbers, over the finished-house photo. The figures
 * count up once when they come into view; the page HTML always carries the
 * final values, so search engines and anyone with motion turned off see them.
 */

const FIGURES = [
  { value: 95, suffix: '%', prefix: 'Up to', label: 'of the purchase price financed' },
  { value: 100, suffix: '%', prefix: 'Up to', label: 'of the approved rehab budget' },
  { value: 5, suffix: '', prefix: 'As fast as', label: 'business days to close' },
  { value: 18, suffix: '', prefix: '6 to', label: 'month terms, no prepayment penalty' },
];

function useCountUp(target: number, run: boolean) {
  const [n, setN] = useState(target);
  useEffect(() => {
    if (!run) return;
    let raf = 0;
    const start = performance.now();
    const dur = 1400;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, target]);
  return n;
}

function Figure({ f, run }: { f: (typeof FIGURES)[number]; run: boolean }) {
  const n = useCountUp(f.value, run);
  return (
    <div className="border-t border-white/15 pt-5">
      <p className="text-sm text-white/70">{f.prefix}</p>
      <p className="mt-1 font-display text-6xl font-bold tabular-nums tracking-tight text-white sm:text-7xl">
        {n}
        {f.suffix}
      </p>
      <p className="mt-2 text-base text-white/80">{f.label}</p>
    </div>
  );
}

export default function FlipNumbers() {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setRun(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section aria-labelledby="flip-numbers-heading" className="dark relative overflow-hidden bg-night">
      <Image src="/hero-house.jpg" alt="" fill sizes="100vw" className="object-cover object-[50%_35%]" />
      <div className="absolute inset-0 bg-gradient-to-r from-night/95 via-night/70 to-night/15" />
      <div className="absolute inset-0 bg-gradient-to-t from-night/85 via-transparent to-night/30" />
      <div ref={ref} className="container relative px-4 py-24 md:px-6 sm:py-32">
        <h2 id="flip-numbers-heading" className="max-w-2xl font-display text-4xl font-bold leading-[1.04] text-white sm:text-5xl">
          The whole flip, financed. Purchase, rehab and the time to finish.
        </h2>
        <div className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {FIGURES.map((f) => (
            <Figure key={f.label} f={f} run={run} />
          ))}
        </div>
        <p className="mt-12 max-w-3xl text-sm text-white/70">
          {PROGRAM_TERMS.fixAndFlip.disclosure} Total loan amounts are capped at a share of the after-repair value, and closing
          timelines depend on underwriting, valuation, title and file complexity.
        </p>
      </div>
    </section>
  );
}
