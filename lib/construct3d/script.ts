/**
 * The script for the ground-up construction walkthrough on
 * /loans/ground-up-construction: what each chapter says, where the camera goes
 * and how far the build has got. Kept apart from the three.js scene so the
 * page renders the words without loading 3D.
 *
 * The words restate what the page already says about a construction review
 * (lib/data/loan-products.ts and the page's direct answer). No rates, leverage,
 * loan amounts or timelines appear here, and the house is an illustrative
 * concept, not a real property, a funded deal, or construction or permit
 * drawings.
 */

/** How far the build has got: 0 bare land, 1 plans staked out, 2 foundation, 3 framing, 4 dried in, 5 complete. */
export type BuildStage = 0 | 1 | 2 | 3 | 4 | 5;

export interface BuildShot {
  pos: [number, number, number];
  look: [number, number, number];
}

export interface BuildChapter {
  nav: string;
  tag: string;
  title: string;
  accent: string;
  body: string;
  links?: Array<{ href: string; label: string; primary?: boolean }>;
  stage: BuildStage;
  shot: BuildShot;
}

export const BUILD_CHAPTERS: BuildChapter[] = [
  {
    nav: 'Land',
    tag: 'Step 1 · The land',
    title: 'It starts with',
    accent: 'the land.',
    body: 'Land or a teardown is where a ground-up file begins. The review looks at the parcel, the acquisition basis, zoning and permitted use, access, utilities, and which approvals the local authority requires.',
    stage: 0,
    shot: { pos: [26, 17, 30], look: [0, 0, 0] },
  },
  {
    nav: 'Plans',
    tag: 'Step 2 · Plans and budget',
    title: 'Plans, permits and',
    accent: 'a line-item budget.',
    body: 'Before money moves, the plans, permit status, itemized hard and soft costs, licensed contractor, schedule and completed-value support should line up so the review covers the actual project, not an estimate.',
    stage: 1,
    shot: { pos: [2, 24, 9], look: [0, 0, -0.5] },
  },
  {
    nav: 'Foundation',
    tag: 'Step 3 · Foundation',
    title: 'Funds follow',
    accent: 'verified work.',
    body: 'Construction funds are generally released in draws as work is verified. Get the draw schedule, inspection method, documentation and timing in writing before you set the budget.',
    stage: 2,
    shot: { pos: [-15, 7, 15], look: [0, 0.5, 0] },
  },
  {
    nav: 'Framing',
    tag: 'Step 4 · Framing',
    title: 'The walls go up,',
    accent: 'draw by draw.',
    body: 'Draw requests may require invoices, photos, inspections or lien waivers. Confirm the steps, fees, retainage, timing and who pays contractors before you rely on construction cash flow.',
    stage: 3,
    shot: { pos: [13, 6, 13], look: [-1, 1.4, 0] },
  },
  {
    nav: 'Dried in',
    tag: 'Step 5 · Dried in',
    title: 'Roof on, windows in,',
    accent: 'weather out.',
    body: 'A build carries entitlement, budget, contractor, draw and schedule risk until it is finished. Plan reserves and a downside case for delays, cost changes and a lower completed value.',
    stage: 4,
    shot: { pos: [18, 8, -12], look: [0, 1.5, 0] },
  },
  {
    nav: 'Complete',
    tag: 'Step 6 · The exit',
    title: 'Finished, then',
    accent: 'sold or refinanced.',
    body: 'The exit is chosen before the first draw: sell the completed property, or refinance into rental financing if the property and borrower qualify. Terms depend on the project, borrower, title, valuation and market.',
    links: [
      { href: '/apply?loanPurpose=ground-up-construction&source=ground-up-3d-walkthrough', label: 'Request Construction Terms', primary: true },
      { href: '/blog/ground-up-construction-loan-requirements', label: 'See the File Checklist' },
    ],
    stage: 5,
    shot: { pos: [-9, 4, 22], look: [1, 2.2, 0] },
  },
];

/** The site's existing video, shown only when the visitor presses play. */
export const BUILD_VIDEO_ID = 'I1qN6ggQcno';
