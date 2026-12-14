'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Play } from 'lucide-react';
import { BUILD_CHAPTERS, BUILD_VIDEO_ID } from '@/lib/construct3d/script';
import { EXTERIOR_WALLS, FOOTPRINT, INTERIOR_WALLS } from '@/lib/construct3d/geometry';
import type { BuildSceneHandle } from '@/lib/construct3d/scene';

/**
 * "Watch the build" on /loans/ground-up-construction: an illustrative concept
 * house going up on an empty lot at dusk as you scroll, from bare land to
 * finished, with one story card per step. Added below the existing hero;
 * nothing already on the page is changed.
 *
 * Every chapter's words are server-rendered HTML. The 3D scene (three.js) is
 * only fetched when the section nears the screen, never under
 * prefers-reduced-motion or without WebGL, and stops drawing when the section
 * is off screen. Until then, or instead, a plan drawing of the same concept
 * stands in. The video loads only when the visitor presses play.
 */

const N = BUILD_CHAPTERS.length;
/** Scroll per chapter, as a share of the screen height. */
const STEP = 0.8;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/** The concept plan as a drawing: the stand-in before 3D loads, and instead of it. */
function PlanDrawing() {
  const pad = 6;
  const vw = FOOTPRINT.width + pad * 2;
  const vh = FOOTPRINT.depth + pad * 2;
  return (
    <svg viewBox={`${-pad} ${-pad} ${vw} ${vh}`} className="h-[62%] max-h-[38rem] w-auto opacity-90" aria-hidden="true" focusable="false">
      <rect x={-pad / 2} y={-pad / 2} width={FOOTPRINT.width + pad} height={FOOTPRINT.depth + pad} fill="none" stroke="#f0c25a" strokeOpacity="0.25" strokeWidth="0.12" strokeDasharray="0.6 0.6" />
      {EXTERIOR_WALLS.map(([x0, y0, x1, y1], i) => (
        <rect key={`e${i}`} x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="#f0c25a" />
      ))}
      {INTERIOR_WALLS.map(([x0, y0, x1, y1], i) => (
        <rect key={`i${i}`} x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="#f0c25a" fillOpacity="0.7" />
      ))}
    </svg>
  );
}

/** Click-to-play video: nothing from YouTube loads until the visitor asks for it. */
function BuildVideo() {
  const [on, setOn] = useState(false);
  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-3xl border border-white/10 bg-night shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
      {on ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${BUILD_VIDEO_ID}?autoplay=1&rel=0`}
          title="AssetLift Lending video"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setOn(true)}
          className="group absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[radial-gradient(ellipse_at_50%_120%,rgba(238,140,84,0.35),transparent_60%),linear-gradient(to_bottom,#12101f,#241a36)] text-white"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-[0_10px_30px_rgba(0,0,0,0.35)] transition-transform group-hover:scale-105 motion-reduce:transition-none">
            <Play className="h-7 w-7 translate-x-0.5 fill-current" aria-hidden="true" />
          </span>
          <span className="text-sm font-semibold">Play the video</span>
          <span className="text-xs text-white/55">Loads a YouTube player when you press play</span>
        </button>
      )}
    </div>
  );
}

export default function GroundUpWalkthrough() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<BuildSceneHandle | null>(null);
  const cRef = useRef(0);
  const [c, setC] = useState(0);
  const [near, setNear] = useState(false);
  const [onScreen, setOnScreen] = useState(false);
  const [ready, setReady] = useState(false);

  /** Scroll offset of a chapter, for the rail. */
  const scrollForChapter = useCallback((k: number) => {
    const wrap = wrapRef.current;
    if (!wrap) return 0;
    return wrap.getBoundingClientRect().top + window.scrollY + k * STEP * window.innerHeight;
  }, []);

  // Scroll drives the chapter.
  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const wrap = wrapRef.current;
      if (!wrap) return;
      const next = clamp(-wrap.getBoundingClientRect().top / (STEP * window.innerHeight), 0, N - 1);
      if (Math.abs(next - cRef.current) < 0.0005) return;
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
  }, []);

  // Two watchers: one fetches the 3D about half a screen before it is needed, the other pauses it off screen.
  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap || typeof IntersectionObserver === 'undefined') return;
    const early = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setNear(true);
        early.disconnect();
      }
    }, { rootMargin: '50% 0px' });
    const visible = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { rootMargin: '100px 0px' });
    early.observe(wrap);
    visible.observe(wrap);
    return () => {
      early.disconnect();
      visible.disconnect();
    };
  }, []);

  // Load the 3D scene once it is near, unless motion is off or WebGL is missing.
  useEffect(() => {
    if (!near) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduce.matches) return;
    let cancelled = false;
    let onResize: (() => void) | null = null;
    const start = async () => {
      const canvas = canvasRef.current;
      if (!canvas || cancelled) return;
      try {
        const test = document.createElement('canvas');
        if (!(test.getContext('webgl2') || test.getContext('webgl'))) return;
        const { createBuildScene } = await import('@/lib/construct3d/scene');
        if (cancelled) return;
        const lowPower = window.innerWidth < 768 || (navigator.hardwareConcurrency ?? 8) <= 4;
        const handle = createBuildScene(canvas, { lowPower, shots: BUILD_CHAPTERS.map((x) => x.shot), stages: BUILD_CHAPTERS.map((x) => x.stage) });
        handle.setProgress(cRef.current / (N - 1));
        sceneRef.current = handle;
        onResize = () => handle.resize();
        window.addEventListener('resize', onResize);
        setReady(true);
      } catch (err) {
        console.warn('3D build walkthrough unavailable, showing the plan drawing instead', err);
      }
    };
    // If the visitor turns on reduced motion mid-visit, drop back to the drawing.
    const onPref = () => {
      if (!reduce.matches) return;
      sceneRef.current?.dispose();
      sceneRef.current = null;
      setReady(false);
    };
    reduce.addEventListener('change', onPref);
    // Never compete with the page's own load: wait for it, then for an idle moment.
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
    const later = () => (idle ? idle(start, { timeout: 1200 }) : setTimeout(start, 200));
    if (document.readyState === 'complete') later();
    else window.addEventListener('load', later, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener('load', later);
      reduce.removeEventListener('change', onPref);
      if (onResize) window.removeEventListener('resize', onResize);
      sceneRef.current?.dispose();
      sceneRef.current = null;
    };
  }, [near]);

  useEffect(() => {
    sceneRef.current?.setActive(onScreen);
  }, [onScreen, ready]);

  // Drag to look around (mouse only, so touch scrolling still works).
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

  const active = Math.round(c);

  return (
    <section aria-labelledby="ground-up-walkthrough-heading" className="dark bg-night text-foreground">
      <div className="container px-4 pb-10 pt-16 md:px-6 md:pt-20">
        <div className="max-w-3xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-white/85">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
            Watch the build
          </p>
          <h2 id="ground-up-walkthrough-heading" className="mt-5 font-display text-3xl font-extrabold leading-[1.05] text-white sm:text-5xl">
            From bare land to a finished house, <span className="text-primary">one verified draw at a time.</span>
          </h2>
          <p className="mt-4 text-base text-white/70 sm:text-lg">
            Scroll to follow a ground-up project through the steps a construction review looks at.
          </p>
          <p className="mt-3 text-sm font-medium text-white/60">
            Illustrative concept only. Not construction or permit drawings, a real property, or a funded deal.
          </p>
        </div>
      </div>

      <div ref={wrapRef} data-build3d={ready ? 'on' : 'off'} className="relative" style={{ height: `calc(100svh + ${(N - 1) * STEP} * 100svh)` }}>
        <div
          className="sticky top-0 h-[100svh] select-none overflow-hidden"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          {/* The plan drawing stands in until the 3D scene is running, or instead of it. */}
          <div
            className={`absolute inset-0 flex items-center justify-center bg-[radial-gradient(ellipse_at_50%_110%,rgba(238,140,84,0.32),transparent_55%),linear-gradient(to_bottom,#12101f,#2a1f3c)] transition-opacity duration-1000 motion-reduce:transition-none sm:justify-end sm:pr-[12%] ${ready ? 'opacity-0' : 'opacity-100'}`}
            aria-hidden="true"
          >
            <PlanDrawing />
          </div>
          <canvas
            ref={canvasRef}
            className={`absolute inset-0 h-full w-full transition-opacity duration-1000 ${ready ? 'cursor-grab opacity-100 active:cursor-grabbing' : 'opacity-0'}`}
            aria-hidden="true"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night/80 via-transparent to-night/40" />

          {/* Chapter rail. */}
          <nav aria-label="Build walkthrough steps" className="absolute right-6 top-1/2 hidden -translate-y-1/2 lg:block">
            <ol className="space-y-2.5 text-right">
              {BUILD_CHAPTERS.map((ch, i) => (
                <li key={ch.nav}>
                  <button
                    type="button"
                    onClick={() => window.scrollTo({ top: scrollForChapter(i) + 2, behavior: 'smooth' })}
                    className={`group inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.12em] transition-colors ${i === active ? 'text-white' : 'text-white/45 hover:text-white/80'}`}
                  >
                    {ch.nav}
                    <span className={`h-px transition-all ${i === active ? 'w-8 bg-primary' : 'w-4 bg-white/40'}`} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ol>
          </nav>

          {/* Story cards: every step is in the page as text; the current one shows. */}
          <ol className="pointer-events-none absolute bottom-16 left-4 right-4 top-0 sm:bottom-8 sm:left-6 sm:right-auto sm:w-[30rem]">
            {BUILD_CHAPTERS.map((ch, i) => (
              <li
                key={ch.nav}
                className={`absolute bottom-0 left-0 right-0 rounded-3xl border border-white/10 bg-night/75 p-5 shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl transition-all duration-500 motion-reduce:transition-none sm:p-7 ${
                  i === active ? 'pointer-events-auto translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}
              >
                <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-white/85">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                  {ch.tag}
                </p>
                <h3 className="mt-3 font-display text-[1.7rem] font-extrabold leading-[1.05] text-white sm:text-[2.3rem]">
                  {ch.title} <span className="text-primary">{ch.accent}</span>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">{ch.body}</p>
                {ch.links && (
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    {ch.links.map((l) => (
                      <Link
                        key={l.href}
                        href={l.href}
                        tabIndex={i === active ? undefined : -1}
                        className={
                          l.primary
                            ? 'inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90'
                            : 'inline-flex items-center rounded-full border border-white/25 px-5 py-2.5 text-sm font-semibold text-white hover:border-primary hover:text-primary'
                        }
                      >
                        {l.label}
                        {l.primary && <ArrowRight className="h-4 w-4" aria-hidden="true" />}
                      </Link>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ol>

          {/* The honest small print, always on screen. */}
          <p className="pointer-events-none absolute bottom-5 right-4 max-w-[14rem] text-right text-[11px] leading-tight text-white/60 sm:right-6 lg:right-28">
            {ready && <span className="hidden [@media(pointer:fine)]:inline">Drag to look around. </span>}Illustrative concept, not construction or permit drawings
          </p>

          {/* Progress along the build. */}
          <div className="absolute bottom-0 left-0 h-[3px] bg-primary transition-[width] duration-150" style={{ width: `${(c / (N - 1)) * 100}%` }} aria-hidden="true" />
        </div>
      </div>

      <div className="container px-4 pb-20 pt-14 md:px-6 md:pb-24">
        <div className="mx-auto max-w-4xl">
          <BuildVideo />
        </div>
      </div>
    </section>
  );
}
