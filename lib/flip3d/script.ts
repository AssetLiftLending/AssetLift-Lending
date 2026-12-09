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
  sign: null | 'contract' | 'rehab' | 'listed' | 'sold';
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
  counters: { purchase: number; days: number; rehab: number; draws: number };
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
  { nav: 'Arrival', counters: ZERO, shot: ARRIVAL_SHOT, house: { ...DISTRESSED, highlight: false } },
  {
    nav: 'The street',
    tag: 'Fix & flip, start to finish',
    title: 'Every flip starts on a street',
    accent: 'like this.',
    body: "Walk a fix-and-flip with us, from contract to closing table, and see where AssetLift's capital shows up at each stop.",
    counters: ZERO,
    shot: { pos: [-2, 4.2, 30], look: [4, 3, -40] },
    house: DISTRESSED,
  },
  {
    nav: 'The house',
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
    nav: 'The close',
    tag: 'Closing',
    title: 'Close on',
    accent: 'your timeline.',
    body: 'Up to 95% of the purchase financed, with closings in as fast as 5 business days, subject to underwriting, valuation, title and file complexity.',
    card: {
      status: 'Closing',
      lines: [
        { text: 'Up to 95% of the purchase financed', tone: 'gold' },
        { text: 'As fast as 5 business days', tone: 'blue' },
        { text: 'Rehab budget approved with the loan', tone: 'green' },
      ],
    },
    counters: CLOSED,
    shot: { pos: [-7, 9, -78], look: [22, 3, -63] },
    house: DISTRESSED,
  },
  {
    nav: 'The rehab',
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
    nav: 'The draws',
    tag: 'Draws',
    title: 'Paid as the work',
    accent: 'gets done.',
    body: 'Each draw is released as work is completed. No interest on undrawn renovation funds when the draw structure supports it.',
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
    nav: 'The sale',
    tag: 'Exit',
    title: 'Sell it,',
    accent: 'or keep it.',
    body: 'No prepayment penalty when you sell early. If the numbers say hold, refinance into a DSCR rental loan instead.',
    card: {
      status: 'Sold',
      lines: [
        { text: 'No prepayment penalty', tone: 'green' },
        { text: 'Or refinance into a DSCR rental loan', tone: 'blue' },
        { text: '6 to 18 month terms', tone: 'gold' },
      ],
    },
    counters: { ...CLOSED, rehab: 100, draws: 3 },
    shot: { pos: [-2, 3.4, -50], look: [22, 3.4, -66] },
    house: FINISHED,
  },
  {
    nav: 'The picture',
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
  { nav: 'Arrival', counters: ZERO, shot: ARRIVAL_SHOT, house: { ...DISTRESSED, sign: null, highlight: false } },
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
        { text: 'No obligation at this stage', tone: 'green' },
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
        { text: 'As fast as 5 business days', tone: 'blue' },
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
    body: 'Fresh paint, a new porch and the final punch list. The last draw follows completed work, and there is no interest on undrawn renovation funds when the draw structure supports it.',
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
    body: 'Landscaping in, lights on, sign in the yard. Fix and flip loans run 6 to 18 months, so there is time to finish and sell without rushing.',
    card: {
      status: 'For sale',
      lines: [
        { text: 'Rehab complete, all draws released', tone: 'green' },
        { text: 'Listed for sale', tone: 'blue' },
        { text: '6 to 18 month terms', tone: 'gold' },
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
    body: 'Sell whenever you are ready. There is no prepayment penalty, so you pay interest only for the time you used the capital.',
    card: {
      status: 'Sold',
      lines: [
        { text: 'Loan paid off at closing', tone: 'green' },
        { text: 'No prepayment penalty', tone: 'gold' },
        { text: 'Interest only for the time used', tone: 'blue' },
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
    body: 'If the market changes or the numbers say hold, refinance into a DSCR rental loan instead of selling, without a prepayment penalty on the flip loan.',
    card: {
      status: 'Rented',
      lines: [
        { text: 'Refinance into a DSCR rental loan', tone: 'blue' },
        { text: 'Qualify on the property’s cash flow', tone: 'gold' },
        { text: 'No prepayment penalty on the flip loan', tone: 'green' },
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

export const WALKS = { home: HOME_CHAPTERS, full: FULL_CHAPTERS };
export type WalkName = keyof typeof WALKS;
