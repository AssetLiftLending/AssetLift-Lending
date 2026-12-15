'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin, Pause, Play } from 'lucide-react';
import { WALKS, type Chapter, type WalkName } from '@/lib/flip3d/script';
import type { FlipSceneHandle } from '@/lib/flip3d/scene';

/**
 * The home page's opening: a 3D neighbourhood at dusk that the camera flies
 * through as you scroll, landing on one house that goes from boarded up to
 * rehab to sold. The hero sits over the opening shot; each later chapter has
 * a story card, live counters and a card pinned to the house.
 *
 * If WebGL is missing or the visitor prefers reduced motion, the same
 * chapters play over still photos instead.
 */

const TONE = { gold: 'bg-[#e0ac3a]', green: 'bg-emerald-500', red: 'bg-red-500', blue: 'bg-sky-400' } as const;

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/** Words that differ between the flip walks and the DSCR rental walk. */
const UI = {
  flip: { scroll: 'Scroll to follow the flip', name: 'Walk the flip', play: 'Watch the flip', counters: 'Where the money is on this flip', card: 'The flip' },
  rental: { scroll: 'Scroll to follow the rental', name: 'Walk the rental', play: 'Watch move-in day', counters: 'The DSCR program terms', card: 'The rental' },
} as const;

/** The counters glide from one chapter's values to the next as you scroll. */
function Counters({ c, chapters, rental }: { c: number; chapters: Chapter[]; rental: boolean }) {
  const i = Math.min(chapters.length - 1, Math.floor(c));
  const j = Math.min(chapters.length - 1, i + 1);
  const t = clamp(c - i);
  const lerp = (k: string) => (chapters[i].counters[k] ?? 0) + ((chapters[j].counters[k] ?? 0) - (chapters[i].counters[k] ?? 0)) * t;
  let chips: Array<{ dot: string; label: string; value: string }>;
  if (rental) {
    const purchase = Math.round(lerp('purchase'));
    const cashout = Math.round(lerp('cashout'));
    chips = [
      { dot: 'bg-[#e0ac3a]', label: 'Purchase LTV', value: purchase ? `up to ${purchase}%` : '—' },
      { dot: 'bg-sky-400', label: 'Cash-out refi LTV', value: cashout ? `up to ${cashout}%` : '—' },
      { dot: 'bg-emerald-500', label: 'Origination', value: lerp('origination') > 0.5 ? 'as low as 0%' : '—' },
      { dot: 'bg-violet-400', label: 'Loan amounts', value: lerp('range') > 0.5 ? '$100K–$5M' : '—' },
    ];
  } else {
    const purchase = Math.round(lerp('purchase'));
    const days = Math.round(lerp('days'));
    const rehab = Math.round(lerp('rehab'));
    const draws = Math.floor(lerp('draws') + 0.001);
    chips = [
      { dot: 'bg-[#e0ac3a]', label: 'Purchase financed', value: purchase ? `up to ${purchase}%` : '0%' },
      { dot: 'bg-sky-400', label: 'Days to close', value: days ? `as fast as ${days}` : '0' },
      { dot: 'bg-emerald-500', label: 'Rehab funded', value: rehab ? `up to ${rehab}%` : '0%' },
      { dot: 'bg-violet-400', label: 'Draws released', value: `${draws} of 3` },
    ];
  }
  return (
    <ul className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:gap-3" aria-label={rental ? UI.rental.counters : UI.flip.counters}>
      {chips.map((x) => (
        <li key={x.label} className="min-w-0 rounded-2xl border border-white/10 bg-night/60 px-3 py-2 shadow-[0_10px_30px_rgba(0,0,0,0.3)] backdrop-blur-md sm:min-w-[9.5rem] sm:px-4 sm:py-2.5">
          <span className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.08em] text-white/60 sm:text-[11px]">
            <span className={`h-1.5 w-1.5 rounded-full ${x.dot}`} aria-hidden="true" />
            {x.label}
          </span>
          <span className="mt-0.5 block whitespace-nowrap font-display text-lg font-extrabold tabular-nums leading-tight text-white sm:text-2xl">{x.value}</span>
        </li>
      ))}
    </ul>
  );
}

/**
 * `afterHero` (optional) is a regular page section shown right after the hero
 * and before the walk starts. It scrolls over the pinned stage on its own
 * background; the opening shot holds still behind it and the fly-in plays as
 * it scrolls away. Without it, the walk behaves exactly as before.
 */
export default function FlipExperience({ hero, walk = 'home', afterHero }: { hero: ReactNode; walk?: WalkName; afterHero?: ReactNode }) {
  const CHAPTERS = WALKS[walk];
  const N = CHAPTERS.length;
  const rental = walk === 'rental';
  const ui = rental ? UI.rental : UI.flip;
  const wrapRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<FlipSceneHandle | null>(null);
  const cRef = useRef(0);
  const [c, setC] = useState(0);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  // Phones: the hero is tall and see-through, so the counters wait until it has scrolled away.
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const on = () => setNarrow(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  const playRef = useRef(0);

  /** Chapter position for a scroll offset: the hero scrolls away as 0..1, then one screen per chapter. */
  const chapterFor = useCallback((s: number) => {
    const heroH = heroRef.current?.offsetHeight ?? window.innerHeight;
    const introH = introRef.current?.offsetHeight ?? 0;
    if (!introH) {
      if (s < heroH) return s / heroH;
      return clamp(1 + (s - heroH) / window.innerHeight, 0, N - 1);
    }
    // With a section after the hero: hold the opening shot until that section
    // starts to scroll away, then fly in while it uncovers the stage.
    const end = heroH + introH;
    const start = Math.max(0, end - window.innerHeight);
    if (s < start) return 0;
    if (s < end) return (s - start) / (end - start);
    return clamp(1 + (s - end) / window.innerHeight, 0, N - 1);
  }, [N]);

  const scrollForChapter = useCallback((k: number) => {
    const wrap = wrapRef.current;
    if (!wrap) return 0;
    const top = wrap.getBoundingClientRect().top + window.scrollY;
    const heroH = heroRef.current?.offsetHeight ?? window.innerHeight;
    const introH = introRef.current?.offsetHeight ?? 0;
    if (introH) return top + (k <= 0 ? 0 : heroH + introH + (k - 1) * window.innerHeight);
    return top + (k <= 1 ? k * heroH : heroH + (k - 1) * window.innerHeight);
  }, []);

  // The walk's height follows the hero's real height (taller on phones).
  useEffect(() => {
    const hero = heroRef.current;
    const wrap = wrapRef.current;
    if (!hero || !wrap) return;
    const ro = new ResizeObserver(() => wrap.style.setProperty('--flip-hero', `${hero.offsetHeight}px`));
    ro.observe(hero);
    return () => ro.disconnect();
  }, []);

  // True while the section after the hero fills the whole screen, so the
  // stage underneath can stop drawing.
  const [covered, setCovered] = useState(false);

  // Scroll drives the chapter.
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const wrap = wrapRef.current;
      if (!wrap) return;
      const intro = introRef.current;
      if (intro) {
        const r = intro.getBoundingClientRect();
        setCovered(r.height > 0 && r.top <= 0 && r.bottom >= window.innerHeight);
      }
      const s = -wrap.getBoundingClientRect().top;
      const next = chapterFor(Math.max(0, s));
      if (Math.abs(next - cRef.current) < 0.0005 && next !== 0 && next !== N - 1) return;
      cRef.current = next;
      setC(next);
      sceneRef.current?.setProgress(next / (N - 1));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [chapterFor]);

  // Load the 3D scene once the page is idle, unless motion is off or WebGL is missing.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let cancelled = false;
    let onResize: (() => void) | null = null;
    const start = async () => {
      const canvas = canvasRef.current;
      if (!canvas || cancelled) return;
      try {
        const test = document.createElement('canvas');
        if (!(test.getContext('webgl2') || test.getContext('webgl'))) return;
        const { createFlipScene } = await import('@/lib/flip3d/scene');
        if (cancelled) return;
        const lowPower = window.innerWidth < 768 || (navigator.hardwareConcurrency ?? 8) <= 4;
        const handle = createFlipScene(canvas, { lowPower, shots: CHAPTERS.map((x) => x.shot), house: CHAPTERS.map((x) => x.house) });
        handle.setProgress(cRef.current / (N - 1));
        sceneRef.current = handle;
        onResize = () => handle.resize();
        window.addEventListener('resize', onResize);
        setReady(true);
      } catch (err) {
        console.warn('3D walk unavailable, showing photos instead', err);
      }
    };
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    if (idle) idle(start, { timeout: 1200 });
    else setTimeout(start, 300);
    return () => {
      cancelled = true;
      if (onResize) window.removeEventListener('resize', onResize);
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, []);

  // While the walk is off screen, stop drawing the scene and pinning the card.
  const [onScreen, setOnScreen] = useState(true);
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { rootMargin: '200px 0px' });
    io.observe(wrap);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    sceneRef.current?.setActive(onScreen && !covered);
  }, [onScreen, covered, ready]);

  // Keep the floating card pinned to the house.
  useEffect(() => {
    if (!ready || !onScreen || covered) return;
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      const el = cardRef.current;
      const a = sceneRef.current?.anchor();
      if (!el || !a) return;
      // Keep it clear of the counters and inside the screen.
      const x = Math.min(window.innerWidth - 160, Math.max(160, a.x));
      const y = Math.max(window.innerWidth < 1024 ? 310 : 345, 195 + el.offsetHeight, a.y);
      el.style.transform = `translate3d(${Math.round(x)}px, ${Math.round(y)}px, 0) translate(-50%, -100%)`;
      el.dataset.offscreen = a.visible ? 'false' : 'true';
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [ready, onScreen, covered]);

  // Drag to explore (mouse only, so touch scrolling still works).
  const drag = useRef<{ x: number; y: number } | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse' || !sceneRef.current) return;
    drag.current = { x: e.clientX, y: e.clientY };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const el = e.currentTarget as HTMLElement;
    sceneRef.current?.setLook(clamp(((e.clientX - drag.current.x) / el.clientWidth) * 2, -1, 1), clamp(((e.clientY - drag.current.y) / el.clientHeight) * 2, -1, 1));
  };
  const onPointerUp = () => {
    drag.current = null;
    sceneRef.current?.setLook(0, 0);
  };

  // "Watch the flip": scroll through the chapters on its own, until the visitor takes over.
  const stopPlay = useCallback(() => {
    cancelAnimationFrame(playRef.current);
    playRef.current = 0;
    setPlaying(false);
  }, []);
  const play = () => {
    if (playing) return stopPlay();
    const end = scrollForChapter(N - 1);
    let y = Math.max(window.scrollY, scrollForChapter(1) - 2);
    setPlaying(true);
    let last = performance.now();
    const step = (now: number) => {
      const dt = now - last;
      last = now;
      y += (window.innerHeight / 3600) * dt; // about 3.6s per chapter
      window.scrollTo(0, y);
      if (y >= end) return stopPlay();
      playRef.current = requestAnimationFrame(step);
    };
    window.scrollTo(0, y);
    playRef.current = requestAnimationFrame(step);
  };
  useEffect(() => {
    if (!playing) return;
    const stop = () => stopPlay();
    window.addEventListener('wheel', stop, { passive: true });
    window.addEventListener('touchstart', stop, { passive: true });
    window.addEventListener('keydown', stop);
    return () => {
      window.removeEventListener('wheel', stop);
      window.removeEventListener('touchstart', stop);
      window.removeEventListener('keydown', stop);
    };
  }, [playing, stopPlay]);

  const active = Math.round(c);
  const heroFade = clamp(c * 1.6);
  const counterFade = narrow ? clamp((c - 0.9) * 10) : heroFade;
  const chapter = CHAPTERS[active];
  const fallbackPhoto = !rental && active >= 4 && active <= 5 ? '/renovation-funding-hero.png' : '/hero-house.jpg';

  return (
    <div
      ref={wrapRef}
      data-flip3d={ready ? 'on' : 'off'}
      className={afterHero ? 'relative bg-night' : 'dark relative bg-night text-foreground'}
      style={afterHero ? undefined : { height: `calc(var(--flip-hero, 100svh) + ${N - 1} * 100svh)` }}
    >
      {/* The hero scrolls over the opening shot. It comes first in the page so its H1 leads. */}
      <div ref={heroRef} className={afterHero ? 'dark relative z-10 text-foreground' : 'relative z-10'}>
        {hero}
        {/* Scroll hint at the foot of the hero. */}
        <button
          type="button"
          onClick={() => window.scrollTo({ top: scrollForChapter(1), behavior: 'smooth' })}
          className="absolute bottom-6 left-1/2 z-30 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] font-medium text-white/65 transition-colors hover:text-white lg:flex"
        >
          <span className="flex h-8 w-5 justify-center rounded-full border border-white/50 pt-1.5" aria-hidden="true">
            <span className="wheel-nudge h-1.5 w-0.5 rounded-full bg-white" />
          </span>
          {ui.scroll}
        </button>
      </div>
      {/* Optional page section between the hero and the walk, on the page's own theme and background.
          The background is 99% opaque on purpose: a fully opaque layer over most of the canvas lets
          Chrome treat the canvas as hidden and skip presenting it, which left the stage blank as this
          section scrolled away. At 99% the difference is invisible. */}
      {afterHero && (
        <div ref={introRef} className="relative z-10 text-foreground" style={{ backgroundColor: 'hsl(var(--background) / 0.99)' }}>
          {afterHero}
        </div>
      )}
      <span id={rental ? 'walk-the-rental' : 'walk-the-flip'} className="sr-only">
        {ui.name}
      </span>
      {/* With a section after the hero, the walk's length is a plain spacer, so the page height is right before any script runs. */}
      {afterHero && <div aria-hidden="true" style={{ height: `calc(${N - 1} * 100svh)` }} />}

      {/* The stage: pinned for the whole walk, under the hero. */}
      <div className={afterHero ? 'dark absolute inset-0 z-0 text-foreground' : 'absolute inset-0 z-0'}>
      <div
        className="sticky top-0 h-[100svh] select-none overflow-hidden"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        {/* Photos stand in until the 3D scene is running, or instead of it. */}
        <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? 'opacity-0' : 'opacity-100'}`} aria-hidden="true">
          <Image src={fallbackPhoto} alt="" fill sizes="100vw" className="object-cover object-[60%_45%]" />
        </div>
        <canvas ref={canvasRef} className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ${ready ? 'opacity-100' : 'opacity-0'} ${ready ? 'cursor-grab active:cursor-grabbing' : ''}`} aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night/80 via-transparent to-night/30" />

        {/* Live counters. */}
        <div className="pointer-events-none absolute left-4 right-4 top-20 transition-opacity duration-500 sm:left-6 sm:top-24" style={{ opacity: counterFade }}>
          <Counters c={c} chapters={CHAPTERS} rental={rental} />
        </div>

        {/* Chapter rail. */}
        <nav aria-label={`${ui.name} chapters`} className="absolute right-6 top-1/2 hidden -translate-y-1/2 transition-opacity duration-500 lg:block" style={{ opacity: heroFade }}>
          <ol className="space-y-2.5 text-right">
            {CHAPTERS.map((ch, i) => (
              <li key={ch.nav}>
                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: scrollForChapter(i), behavior: 'smooth' })}
                  className={`group inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.12em] transition-colors ${i === active ? 'text-white' : 'text-white/45 hover:text-white/80'}`}
                >
                  {ch.nav}
                  <span className={`h-px transition-all ${i === active ? 'w-8 bg-primary' : 'w-4 bg-white/40'}`} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ol>
        </nav>

        {/* The card pinned to the house. */}
        {ready && chapter.card && (
          <div
            ref={cardRef}
            className="pointer-events-none absolute left-0 top-0 z-10 hidden w-72 rounded-2xl border border-white/40 bg-white/85 p-4 text-[#111418] shadow-[0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-md transition-opacity duration-300 data-[offscreen=true]:opacity-0 sm:block"
          >
            <MapPin className="absolute -top-4 left-4 h-7 w-7 fill-red-500 text-white drop-shadow-[0_4px_8px_rgba(0,0,0,0.35)]" aria-hidden="true" />
            <div className="flex items-baseline justify-between gap-3">
              <p className="font-display text-base font-bold">{ui.card}</p>
              <p className="text-xs text-[#5b6270]">{chapter.card.status}</p>
            </div>
            <ul className="mt-3 space-y-2">
              {chapter.card.lines.map((l) => (
                <li key={l.text} className="flex items-start gap-2 text-[13px] leading-snug">
                  <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${TONE[l.tone]}`} aria-hidden="true" />
                  {l.text}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Story cards, one per chapter. */}
        <div className="pointer-events-none absolute bottom-20 left-4 right-4 sm:bottom-8 sm:left-6 sm:right-auto sm:w-[30rem]">
          {CHAPTERS.map((ch, i) =>
            ch.title ? (
              <article
                key={ch.nav}
                aria-hidden={i !== active}
                className={`absolute bottom-0 left-0 right-0 rounded-3xl border border-white/10 bg-night/70 p-5 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-all duration-500 sm:p-7 ${
                  i === active ? 'pointer-events-auto translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}
              >
                <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-white/85">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                  {ch.tag}
                </p>
                <h2 className="mt-3 font-display text-[1.9rem] font-extrabold leading-[1.05] text-white sm:text-[2.6rem]">
                  {ch.title} <span className="text-primary">{ch.accent}</span>
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">{ch.body}</p>
                {ch.links && (
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {ch.links.map((l) =>
                      l.primary ? (
                        <Link key={l.href} href={l.href} className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
                          {l.label} <ArrowRight className="h-4 w-4" />
                        </Link>
                      ) : (
                        <Link key={l.href} href={l.href} className="inline-flex items-center rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white hover:border-primary hover:text-primary">
                          {l.label}
                        </Link>
                      ),
                    )}
                  </div>
                )}
              </article>
            ) : null,
          )}
        </div>

        {/* Watch the flip, and the honest small print. */}
        <div className="absolute bottom-6 right-4 flex items-center gap-3 transition-opacity duration-500 sm:right-28" style={{ opacity: active === 0 ? 1 : 0.95 }}>
          <p className="hidden text-right text-[11px] leading-tight text-white/60 sm:block">
            {ready ? 'Drag to explore the scene' : ui.scroll}
            <br />
            Illustrative house, not a real property
          </p>
          <button
            type="button"
            onClick={play}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-colors hover:bg-primary/90"
          >
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current" />}
            {playing ? 'Pause' : ui.play}
          </button>
        </div>

        {/* Progress along the walk. */}
        <div className="absolute bottom-0 left-0 h-[3px] bg-primary transition-[width] duration-150" style={{ width: `${(c / (N - 1)) * 100}%` }} aria-hidden="true" />
      </div>
      </div>
    </div>
  );
}
