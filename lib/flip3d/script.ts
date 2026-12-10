/**
 * The scripts for the 3D flip walks: what each chapter says, where the camera
 * goes and how the house looks. Kept apart from the three.js scene so pages
 * can read the words without loading 3D.
 *
 * Every figure here comes from PROGRAM_TERMS and the site's existing program
 * copy. Nothing describes a real property or a funded deal: the house is a
 * sample, and the page says so.
 */
import { PROGRAM_TERMS } from '@/lib/data/program-terms';

export interface HouseState {
  walls: 'old' | 'primer' | 'paint';
  roof: 'old' | 'tarp' | 'new';
  windows: 'boarded' | 'work' | 'new' | 'lit';
  porch: 'old' | 'gone' | 'new';
  yard: 'weeds' | 'dirt' | 'lawn';
  scaffold: boolean;
  dumpster: boolean;
  lamp: boolean;
  sign: null | 'contract' | 'rehab' | 'listed' | 'sold' | 'rent' | 'rented';
  /** Rental walk: moving truck at the curb, boxes on the lawn, people carrying them in. */
  truck?: boolean;
  boxes?: boolean;
  movers?: boolean;
  /** Rental walk: chairs, people and string lights on the porch. */
  porchLife?: boolean;
  /** Gold outline on the house. */
  highlight: boolean;
}

export interface Shot {
  pos: [number, number, number];
  look: [number, number, number];
}

type Tone = 'gold' | 'green' | 'red' | 'blue';

export interface Chapter {
  nav: string;
  tag?: string;
  title?: string;
  accent?: string;
  body?: string;
  card?: { status: string; lines: Array<{ text: string; tone: Tone }> };
  links?: Array<{ href: string; label: string; primary?: boolean }>;
  /** Counter values once this chapter is reached. */
  counters: Record<string, number>;
  shot: Shot;
  house: HouseState;
}

export const DISTRESSED: HouseState = { walls: 'old', roof: 'old', windows: 'boarded', porch: 'old', yard: 'weeds', scaffold: false, dumpster: false, lamp: false, sign: 'contract', highlight: true };
export const REHAB: HouseState = { walls: 'primer', roof: 'tarp', windows: 'work', porch: 'gone', yard: 'dirt', scaffold: true, dumpster: true, lamp: false, sign: 'rehab', highlight: true };
export const FINISHED: HouseState = { walls: 'paint', roof: 'new', windows: 'lit', porch: 'new', yard: 'lawn', scaffold: false, dumpster: false, lamp: true, sign: 'sold', highlight: true };

const ZERO = { purchase: 0, days: 0, rehab: 0, draws: 0 };
const CLOSED = { purchase: 95, days: 5, rehab: 0, draws: 0 };
const ARRIVAL_SHOT: Shot = { pos: [26, 24, 52], look: [-4, 2, -90] };
const PICTURE_SHOT: Shot = { pos: [44, 40, -6], look: [10, 0, -70] };

export const WALKTHROUGH_PATH = '/how-a-fix-and-flip-works';

// ---------------------------------------------------------------- home page

export const HOME_CHAPTERS: Chapter[] = [
  { nav: 'Start', counters: ZERO, shot: ARRIVAL_SHOT, house: { ...DISTRESSED, highlight: false } },
  {
    nav: 'Street',
    tag: 'Fix & flip, start to finish',
    title: 'Every flip starts on a street',
    accent: 'like this.',
    body: "Walk a fix-and-flip with us, from contract to closing table, and see where AssetLift's capital shows up at each stop.",
    counters: ZERO,
    shot: { pos: [-2, 4.2, 30], look: [4, 3, -40] },
    house: DISTRESSED,
  },
  {
    nav: 'Contract',
    tag: 'Under contract',
    title: 'Send us',
    accent: 'the deal.',
    body: 'Address, purchase price, rehab budget and after-repair value. That is enough for preliminary options within 24 hours, before you spend money on a full file.',
    card: {
      status: 'Under contract',
      lines: [
        { text: 'Boarded up, needs a full rehab', tone: 'red' },
        { text: 'Send address, price, rehab budget, ARV', tone: 'gold' },
        { text: 'Preliminary options within 24 hours', tone: 'blue' },
      ],
    },
    counters: ZERO,
    shot: { pos: [-4, 3.6, -48], look: [22, 3.5, -66] },
    house: DISTRESSED,
  },
  {
    nav: 'Closing',
    tag: 'Closing',
    title: 'Close on',
    accent: 'your timeline.',
    body: 'Up to 95% of the purchase financed, with closings in as fast as 5 business days, subject to underwriting, valuation, title and file complexity.',
    card: {
      status: 'Closing',
      lines: [
        { text: 'Up to 95% of the purchase financed', tone: 'gold' },
        { text: 'As fast as 5 business days, subject to underwriting', tone: 'blue' },
        { text: 'Rehab budget approved with the loan', tone: 'green' },
      ],
    },
    counters: CLOSED,
    shot: { pos: [-7, 9, -78], look: [22, 3, -63] },
    house: DISTRESSED,
  },
  {
    nav: 'Rehab',
    tag: 'Rehab',
    title: 'Rehab money moves',
    accent: 'when the work does.',
    body: 'Up to 100% of the approved rehab budget is held in escrow and released in draws as the work is completed, so capital follows the job, not the calendar.',
    card: {
      status: 'Rehab in progress',
      lines: [
        { text: 'Up to 100% of approved rehab funded', tone: 'gold' },
        { text: 'Held in escrow, released in draws', tone: 'blue' },
        { text: 'Draw 1 released', tone: 'green' },
      ],
    },
    counters: { ...CLOSED, rehab: 100, draws: 1 },
    shot: { pos: [3, 5, -54], look: [23, 4, -64] },
    house: REHAB,
  },
  {
    nav: 'Draws',
    tag: 'Draws',
    title: 'Paid as the work',
    accent: 'gets done.',
    body: 'Each draw is released as work is completed.',
    card: {
      status: 'Rehab in progress',
      lines: [
        { text: 'Draw 1 released', tone: 'green' },
        { text: 'Draw 2 released', tone: 'green' },
        { text: 'Draw 3 on completion', tone: 'gold' },
      ],
    },
    counters: { ...CLOSED, rehab: 100, draws: 2 },
    shot: { pos: [1, 4.2, -80], look: [22, 4, -62] },
    house: REHAB,
  },
  {
    nav: 'Exit',
    tag: 'Exit',
    title: 'Sell it,',
    accent: 'or keep it.',
    body: 'Sell when the work is done. If the numbers say hold, refinance into a DSCR rental loan instead.',
    card: {
      status: 'Sold',
      lines: [
        { text: 'Sell when the work is done', tone: 'green' },
        { text: 'Or refinance into a DSCR rental loan', tone: 'blue' },
      ],
    },
    counters: { ...CLOSED, rehab: 100, draws: 3 },
    shot: { pos: [-2, 3.4, -50], look: [22, 3.4, -66] },
    house: FINISHED,
  },
  {
    nav: 'Full deal',
    tag: 'The whole flip',
    title: 'The whole flip,',
    accent: 'financed.',
    body: `Purchase, rehab and the time to finish, with one lender. ${PROGRAM_TERMS.fixAndFlip.disclosure}`,
    links: [
      { href: '/apply', label: 'Get my loan options', primary: true },
      { href: WALKTHROUGH_PATH, label: 'Watch a full flip, start to finish' },
    ],
    counters: { ...CLOSED, rehab: 100, draws: 3 },
    shot: PICTURE_SHOT,
    house: { ...FINISHED, highlight: false },
  },
];

// ---------------------------------------------------------------- full walkthrough

export const FULL_CHAPTERS: Chapter[] = [
  { nav: 'Start', counters: ZERO, shot: ARRIVAL_SHOT, house: { ...DISTRESSED, sign: null, highlight: false } },
  {
    nav: 'Find it',
    tag: 'Find the deal',
    title: 'Find the house',
    accent: 'nobody else wants.',
    body: 'Dated, vacant or boarded up: the value is in what the house can become. Start with the price, the work it needs and what renovated homes nearby have sold for.',
    card: {
      status: 'For sale, needs work',
      lines: [
        { text: 'Vacant and boarded up', tone: 'red' },
        { text: 'Needs roof, windows, paint and yard', tone: 'gold' },
        { text: 'The value is in the after-repair price', tone: 'blue' },
      ],
    },
    counters: ZERO,
    shot: { pos: [-3, 4, -30], look: [20, 3, -64] },
    house: { ...DISTRESSED, sign: null },
  },
  {
    nav: 'The numbers',
    tag: 'Run the numbers',
    title: 'Run the numbers',
    accent: 'before you offer.',
    body: 'Estimate the after-repair value from nearby closed sales, build a line-item rehab budget with a contingency, and count holding and selling costs before you commit.',
    card: {
      status: 'Deal analysis',
      lines: [
        { text: 'After-repair value from nearby closed sales', tone: 'blue' },
        { text: 'Line-item rehab budget with contingency', tone: 'gold' },
        { text: 'Holding and selling costs counted', tone: 'green' },
      ],
    },
    links: [{ href: '/tools/fix-and-flip-calculator', label: 'Open the fix & flip calculator' }],
    counters: ZERO,
    shot: { pos: [-12, 15, -42], look: [22, 2, -64] },
    house: { ...DISTRESSED, sign: null },
  },
  {
    nav: 'Contract',
    tag: 'Under contract',
    title: 'Get it under contract.',
    accent: 'Send us the deal.',
    body: 'Address, purchase price, rehab budget and after-repair value. That is enough for preliminary options within 24 hours, before you spend money on a full file.',
    card: {
      status: 'Under contract',
      lines: [
        { text: 'Address, price, rehab budget, ARV', tone: 'gold' },
        { text: 'Preliminary options within 24 hours', tone: 'blue' },
      ],
    },
    links: [{ href: '/resources/fix-and-flip-borrower-package', label: 'What to send: the borrower package' }],
    counters: ZERO,
    shot: { pos: [-4, 3.6, -48], look: [22, 3.5, -66] },
    house: DISTRESSED,
  },
  {
    nav: 'Underwriting',
    tag: 'Underwriting',
    title: 'Valuation, title and insurance,',
    accent: 'in parallel.',
    body: `Valuation, title, insurance and borrower items move at the same time to keep the file moving. ${PROGRAM_TERMS.fixAndFlip.disclosure}`,
    card: {
      status: 'Underwriting',
      lines: [
        { text: 'Valuation ordered', tone: 'blue' },
        { text: 'Title and insurance in motion', tone: 'gold' },
        { text: 'Scope of work and budget reviewed', tone: 'green' },
      ],
    },
    counters: ZERO,
    shot: { pos: [-12, 7, -58], look: [22, 3, -64] },
    house: DISTRESSED,
  },
  {
    nav: 'Close',
    tag: 'Closing',
    title: 'Close on',
    accent: 'your timeline.',
    body: 'Up to 95% of the purchase financed, with closings in as fast as 5 business days, subject to underwriting, valuation, title and file complexity.',
    card: {
      status: 'Closed',
      lines: [
        { text: 'Up to 95% of the purchase financed', tone: 'gold' },
        { text: 'As fast as 5 business days, subject to underwriting', tone: 'blue' },
        { text: 'Rehab budget held in escrow', tone: 'green' },
      ],
    },
    counters: CLOSED,
    shot: { pos: [-7, 9, -78], look: [22, 3, -63] },
    house: DISTRESSED,
  },
  {
    nav: 'Demo',
    tag: 'Demo',
    title: 'Demo day.',
    accent: 'The rehab starts.',
    body: 'Boards come off, the porch comes down and the dumpster fills up. Up to 100% of the approved rehab budget is waiting in escrow, released in draws as the work is completed.',
    card: {
      status: 'Rehab: demo',
      lines: [
        { text: 'Up to 100% of approved rehab funded', tone: 'gold' },
        { text: 'Held in escrow until work is done', tone: 'blue' },
        { text: 'Draw 1 follows completed work', tone: 'green' },
      ],
    },
    counters: { ...CLOSED, rehab: 100 },
    shot: { pos: [-3, 5, -42], look: [22, 2.5, -62] },
    house: { walls: 'old', roof: 'tarp', windows: 'work', porch: 'gone', yard: 'dirt', scaffold: false, dumpster: true, lamp: false, sign: 'rehab', highlight: true },
  },
  {
    nav: 'Roof & windows',
    tag: 'Exterior',
    title: 'New roof, new windows.',
    accent: 'Draws keep pace.',
    body: 'Each phase of work is completed, then the next draw is released, so the money follows the job, not the calendar.',
    card: {
      status: 'Rehab: exterior',
      lines: [
        { text: 'Draw 1 released', tone: 'green' },
        { text: 'Draw 2 released', tone: 'green' },
        { text: 'Draw 3 on completion', tone: 'gold' },
      ],
    },
    counters: { ...CLOSED, rehab: 100, draws: 2 },
    shot: { pos: [0, 10, -82], look: [22, 5, -63] },
    house: { walls: 'primer', roof: 'new', windows: 'new', porch: 'gone', yard: 'dirt', scaffold: true, dumpster: true, lamp: false, sign: 'rehab', highlight: true },
  },
  {
    nav: 'Finishes',
    tag: 'Finishes',
    title: 'Paint, porch and',
    accent: 'the punch list.',
    body: 'Fresh paint, a new porch and the final punch list. The last draw follows completed work.',
    card: {
      status: 'Rehab: finishes',
      lines: [
        { text: 'Paint and trim done', tone: 'green' },
        { text: 'New porch and steps', tone: 'green' },
        { text: 'Final draw follows completed work', tone: 'gold' },
      ],
    },
    counters: { ...CLOSED, rehab: 100, draws: 2 },
    shot: { pos: [6, 3.2, -56], look: [22, 3, -64] },
    house: { walls: 'paint', roof: 'new', windows: 'new', porch: 'new', yard: 'dirt', scaffold: false, dumpster: true, lamp: false, sign: 'rehab', highlight: true },
  },
  {
    nav: 'Listed',
    tag: 'Listed',
    title: 'List it',
    accent: 'looking its best.',
    body: 'Landscaping in, lights on, sign in the yard. The rehab is done and the house goes on the market.',
    card: {
      status: 'For sale',
      lines: [
        { text: 'Rehab complete, all draws released', tone: 'green' },
        { text: 'Listed for sale', tone: 'blue' },
        { text: 'Ready for showings', tone: 'gold' },
      ],
    },
    counters: { ...CLOSED, rehab: 100, draws: 3 },
    shot: { pos: [-2, 3.4, -50], look: [22, 3.4, -66] },
    house: { ...FINISHED, sign: 'listed' },
  },
  {
    nav: 'Sold',
    tag: 'Exit',
    title: 'Sold.',
    accent: 'Pay off the loan.',
    body: 'The house sells and the loan is paid off at closing. What is left after payoff and selling costs is your profit.',
    card: {
      status: 'Sold',
      lines: [
        { text: 'Loan paid off at closing', tone: 'green' },
        { text: 'Ready for the next deal', tone: 'blue' },
      ],
    },
    counters: { ...CLOSED, rehab: 100, draws: 3 },
    shot: { pos: [-6, 4, -74], look: [20, 3, -62] },
    house: FINISHED,
  },
  {
    nav: 'Or keep it',
    tag: 'Another exit',
    title: 'Or keep it',
    accent: 'as a rental.',
    body: 'If the market changes or the numbers say hold, refinance into a DSCR rental loan instead of selling.',
    card: {
      status: 'Rented',
      lines: [
        { text: 'Refinance into a DSCR rental loan', tone: 'blue' },
        { text: 'Qualify on the property’s cash flow', tone: 'gold' },
      ],
    },
    links: [{ href: '/loans/dscr-rental', label: 'See DSCR rental loans' }],
    counters: { ...CLOSED, rehab: 100, draws: 3 },
    shot: { pos: [-4, 5.5, -60], look: [22, 3, -66] },
    house: { ...FINISHED, sign: null },
  },
  {
    nav: 'Next deal',
    tag: 'Next deal',
    title: 'On to',
    accent: 'the next one.',
    body: `Repeat investors want less friction, tighter communication and a team that already understands how they buy, rehab, refinance and exit. ${PROGRAM_TERMS.fixAndFlip.disclosure}`,
    links: [
      { href: '/apply', label: 'Get my loan options', primary: true },
      { href: '/loans/fix-and-flip', label: 'See the fix & flip program' },
    ],
    counters: { ...CLOSED, rehab: 100, draws: 3 },
    shot: PICTURE_SHOT,
    house: { ...FINISHED, highlight: false },
  },
];

// ---------------------------------------------------------------- DSCR rental

/*
 * The DSCR page walk: a finished rental, move-in day, life on the porch, then a
 * cash-out refinance. Purchase 85%, cash-out 80% and zero origination are the
 * owner's stated program terms; every other line is the existing DSCR program
 * copy (lib/data/loan-products.ts, lib/data/program-terms.ts).
 */
const RENTAL: HouseState = { ...FINISHED, sign: 'rent', highlight: true };
const NO_TERMS = { purchase: 0, cashout: 0, origination: 0, range: 0 };

export const RENTAL_CHAPTERS: Chapter[] = [
  { nav: 'Start', counters: NO_TERMS, shot: ARRIVAL_SHOT, house: { ...RENTAL, highlight: false } },
  {
    nav: 'For rent',
    tag: 'Purchase',
    title: 'Buy the rental,',
    accent: 'up to 85% LTV.',
    body: 'Up to 85% LTV on qualifying purchases, with qualification based on the property’s rent, not tax returns, W-2s or 1099s.',
    card: {
      status: 'For rent',
      lines: [
        { text: 'Up to 85% LTV on qualifying purchases', tone: 'gold' },
        { text: 'Qualify on the rent, not tax returns', tone: 'blue' },
        { text: 'Loan amounts $100K–$5M', tone: 'green' },
      ],
    },
    counters: { purchase: 85, cashout: 0, origination: 0, range: 1 },
    shot: { pos: [-4, 3.6, -48], look: [22, 3.5, -66] },
    house: RENTAL,
  },
  {
    nav: 'Move-in',
    tag: 'Move-in day',
    title: 'Keys handed over.',
    accent: 'Move-in day.',
    body: 'Close in your LLC or entity name, on a 30-year fixed or 5/6 ARM, with origination as low as 0%.',
    card: {
      status: 'Move-in day',
      lines: [
        { text: 'Origination as low as 0%', tone: 'green' },
        { text: '30-year fixed or 5/6 ARM', tone: 'gold' },
        { text: 'Close in your LLC or entity name', tone: 'blue' },
      ],
    },
    counters: { purchase: 85, cashout: 0, origination: 1, range: 1 },
    shot: { pos: [1, 4.2, -80], look: [22, 3, -62] },
    house: { ...RENTAL, sign: 'rented', truck: true, boxes: true, movers: true },
  },
  {
    nav: 'Home',
    tag: 'Cash flow',
    title: 'The rent',
    accent: 'carries the loan.',
    body: 'A DSCR lender compares the property’s rent to the full monthly housing payment. Minimum DSCR of 1.0, lower available with adjustments.',
    card: {
      status: 'Rented',
      lines: [
        { text: 'Minimum DSCR of 1.0 (lower available with adjustments)', tone: 'gold' },
        { text: 'Interest-only option for the first 5 to 10 years', tone: 'blue' },
        { text: '660 minimum credit score', tone: 'green' },
      ],
    },
    counters: { purchase: 85, cashout: 0, origination: 1, range: 1 },
    shot: { pos: [3, 5, -54], look: [23, 3.2, -64] },
    house: { ...RENTAL, sign: 'rented', porchLife: true },
  },
  {
    nav: 'Cash out',
    tag: 'Cash-out refinance',
    title: 'Cash out,',
    accent: 'up to 80% LTV.',
    body: 'Access the equity in your rentals through cash-out refinances at up to 80% LTV, and use the proceeds to fund the next acquisition.',
    card: {
      status: 'Rented',
      lines: [
        { text: 'Up to 80% LTV on qualifying cash-out refinances', tone: 'gold' },
        { text: 'Purchases, rate-term refinances and cash-out refinances', tone: 'blue' },
        { text: 'Single-family, 2-4 unit, condos, townhomes and eligible STRs', tone: 'green' },
      ],
    },
    counters: { purchase: 85, cashout: 80, origination: 1, range: 1 },
    shot: { pos: [-6, 4, -74], look: [20, 3, -62] },
    house: { ...RENTAL, sign: 'rented', porchLife: true },
  },
  {
    nav: 'Full program',
    tag: 'The DSCR program',
    title: 'One program,',
    accent: 'the whole rental.',
    body: `Maximum leverage is not available on every file and depends on credit, DSCR, property type, liquidity, rent support, value, seasoning, and program guidelines. ${PROGRAM_TERMS.dscr.disclosure}`,
    links: [
      { href: '/apply?loanPurpose=dscr&source=dscr-program-band', label: 'Request DSCR Terms', primary: true },
      { href: '/tools/dscr-calculator', label: 'Calculate DSCR First' },
    ],
    counters: { purchase: 85, cashout: 80, origination: 1, range: 1 },
    shot: PICTURE_SHOT,
    house: { ...RENTAL, sign: 'rented', porchLife: true, highlight: false },
  },
];

export const WALKS = { home: HOME_CHAPTERS, full: FULL_CHAPTERS, rental: RENTAL_CHAPTERS };
export type WalkName = keyof typeof WALKS;
