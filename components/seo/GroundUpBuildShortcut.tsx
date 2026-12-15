'use client';

import { ArrowDown } from 'lucide-react';

/** Fired when the shortcut is tapped, so the walkthrough starts fetching its scene right away. */
export const START_EVENT = 'ground-up-walkthrough:start';

/** A tiny drawing of the first scene (the lot at dusk): inline SVG, so it costs no request and is never the page's LCP. */
function FirstSceneVignette() {
  return (
    <svg viewBox="0 0 72 48" className="h-12 w-[4.5rem] shrink-0" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="gu-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#141128" />
          <stop offset="0.55" stopColor="#43305c" />
          <stop offset="1" stopColor="#ee8c54" />
        </linearGradient>
      </defs>
      <rect width="72" height="48" fill="url(#gu-sky)" />
      <polygon points="0,26 72,22 72,48 0,48" fill="#1d2a22" />
      <polygon points="6,31 18,27 25,29 13,33" fill="#9b6f5c" />
      <polygon points="50,26 63,24 68,27 55,29" fill="#7f9497" />
      <rect x="9" y="29" width="2" height="2" fill="#ffc56e" />
      <rect x="57" y="26" width="2" height="2" fill="#ffc56e" />
      <polygon points="19,41 37,33 57,36 39,45" fill="#5a4636" />
      <ellipse cx="38" cy="39" rx="21" ry="6.5" fill="none" stroke="#f0c25a" strokeWidth="1.1" />
      <polygon points="0,45 72,34 72,37 0,48" fill="#24262b" />
    </svg>
  );
}

/**
 * Phones only. On a phone the financing hero fills the first two or so
 * screens, so the 3D walkthrough starts well out of sight. This small link
 * sits in the empty top padding of the hero, under the breadcrumbs: it is in
 * the page flow, and a negative bottom margin gives back exactly the space it
 * takes, so nothing on the page moves and it covers no copy, navigation or
 * button. One tap scrolls to step 1 of the walkthrough and starts loading the
 * scene. It never scrolls or advances anything on its own.
 *
 * The hero's top padding on phones is 8rem (pt-32) and the breadcrumbs end
 * right above it; this takes 1.25rem + 4rem of it, leaving 2.75rem of clear
 * space above the hero's first line.
 */
export default function GroundUpBuildShortcut() {
  const start = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById('watch-the-build');
    if (!target) return;
    e.preventDefault();
    window.dispatchEvent(new Event(START_EVENT));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY + 2, behavior: reduce ? 'auto' : 'smooth' });
  };
  return (
    <div className="container relative z-10 -mb-[5.25rem] mt-5 h-16 px-4 sm:hidden">
      <a
        href="#watch-the-build"
        onClick={start}
        className="dark flex h-16 items-center gap-3 overflow-hidden rounded-2xl border border-white/15 bg-night/90 p-2 pr-4 text-white shadow-[0_12px_30px_rgba(0,0,0,0.35)]"
      >
        <span className="overflow-hidden rounded-xl">
          <FirstSceneVignette />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-display text-sm font-extrabold leading-tight">Watch the build</span>
          <span className="mt-0.5 block truncate text-[11px] leading-tight text-white/60">Illustrative concept</span>
        </span>
        <span className="flex shrink-0 items-center gap-1 text-xs font-semibold text-primary">
          Tap to start <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </a>
    </div>
  );
}
