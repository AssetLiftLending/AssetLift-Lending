'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { gtagEvent } from '@/lib/gtag';

type NumericControlProps = {
  id: string; label: string; value: string; onChange: (value: string) => void;
  min: number; max: number; step: number; display: (n: number) => string;
  helper?: string;
};

function NumericControl({ id, label, value, onChange, min, max, step, display, helper }: NumericControlProps) {
  const parsed = Number.parseFloat(value);
  const n = Number.isFinite(parsed) ? Math.min(max, Math.max(min, parsed)) : min;
  const rangeStep = Math.min(step, (max - min) / 100 || step);
  const rangeMin = Math.min(min, n);
  const rangeMax = Math.max(max, n);
  const setNumericValue = (next: string) => {
    if (next === '') { onChange(''); return; }
    const parsedNext = Number.parseFloat(next);
    if (Number.isFinite(parsedNext)) onChange(String(Math.min(max, Math.max(min, parsedNext))));
  };
  const formattedValue = display(n);
  const currencyValue = formattedValue.startsWith('$');
  const percentValue = formattedValue.endsWith('%');
  return (
    <div className="border-b border-white/10 py-3">
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={id} className="min-w-0 text-xs text-white/75">{label}</label>
        <div className="flex shrink-0 items-center rounded-lg border border-white/15 bg-white/[0.04] px-2 focus-within:border-gold/70 focus-within:ring-1 focus-within:ring-gold/40">
          {currencyValue && <span className="pr-0.5 text-xs font-semibold text-white/55">$</span>}
          <input id={id} aria-label={`${label}, enter a number`} className={`${percentValue ? 'w-[72px]' : 'w-[88px]'} bg-transparent py-2 text-right text-sm font-bold tabular-nums text-white outline-none`} type="number" inputMode="decimal" min={min} max={max} step={step} value={value} onChange={(event) => setNumericValue(event.target.value)} />
          {percentValue && <span className="pl-0.5 text-xs font-semibold text-white/55">%</span>}
        </div>
      </div>
      <input aria-label={`${label} slider`} className="mt-2 h-1.5 w-full cursor-pointer accent-gold" type="range" min={rangeMin} max={rangeMax} step={rangeStep} value={n} onChange={(event) => onChange(event.target.value)} />
      <div className="flex justify-between text-[9px] tabular-nums text-white/40"><span>{display(min)}</span><span>{display(max)}</span></div>
      {helper && <p className="mt-1 text-[10px] leading-relaxed text-white/45">{helper}</p>}
    </div>
  );
}

const usd = (value: number) => `$${Math.round(value).toLocaleString('en-US')}`;
const usdAxis = (value: number) => value >= 1_000_000 ? `$${(value / 1_000_000).toFixed(value % 1_000_000 ? 1 : 0)}m` : `$${Math.round(value / 1000)}k`;


const pct = (n: number) => `${n}%`;
const months = (n: number) => `${n} mo`;
const num = (v: string) => Math.max(0, Number.parseFloat(v) || 0);

export default function ConstructionCalculator() {
  const [landCost, setLandCost] = useState('150000');
  const [hardCosts, setHardCosts] = useState('450000');
  const [softCosts, setSoftCosts] = useState('40000');
  const [contingencyPercent, setContingencyPercent] = useState('10');
  const [ltcPercent, setLtcPercent] = useState('80');
  const [interestRate, setInterestRate] = useState('10');
  const [points, setPoints] = useState('2');
  const [buildMonths, setBuildMonths] = useState('10');
  const [exitMonths, setExitMonths] = useState('3');
  const [completedValue, setCompletedValue] = useState('900000');
  const [sellingCostPercent, setSellingCostPercent] = useState('6');
  const [interestOnFullLoan, setInterestOnFullLoan] = useState(false);
  const trackedUse = useRef(false);
  const trackedCompleted = useRef(false);
  const [interactions, setInteractions] = useState(0);

  const land = num(landCost);
  const hard = num(hardCosts);
  const soft = num(softCosts);
  const contingency = hard * num(contingencyPercent) / 100;
  const totalCost = land + hard + soft + contingency;
  const ltc = Math.min(100, num(ltcPercent));
  const loanAmount = totalCost * ltc / 100;
  const equity = totalCost - loanAmount;
  const monthlyRate = num(interestRate) / 100 / 12;
  const build = num(buildMonths);
  const exit = num(exitMonths);
  const termMonths = build + exit;
  // The loan's share of the land is advanced at closing; the rest is drawn in
  // equal amounts across the build, so on average half of it is out during the build.
  const landAdvance = Math.min(loanAmount, land * ltc / 100);
  const drawnFunds = loanAmount - landAdvance;
  const interestOnDraws = landAdvance * monthlyRate * termMonths + drawnFunds * monthlyRate * (build / 2 + exit);
  const interestFull = loanAmount * monthlyRate * termMonths;
  const interestCost = interestOnFullLoan ? interestFull : interestOnDraws;
  const pointsCost = loanAmount * num(points) / 100;
  const financingCost = interestCost + pointsCost;
  const monthlyAtFullDraw = loanAmount * monthlyRate;
  const value = num(completedValue);
  const sellingCosts = value * num(sellingCostPercent) / 100;
  const spread = value - totalCost - financingCost - sellingCosts;
  const loanToValue = value > 0 ? loanAmount / value * 100 : 0;
  const spreadPct = value > 0 ? spread / value * 100 : 0;
  const hasValues = totalCost > 0 && loanAmount > 0 && termMonths > 0;
  const spreadBand = spreadPct >= 20 ? '20% plus' : spreadPct >= 10 ? '10% to 19.9%' : spreadPct >= 0 ? '0% to 9.9%' : 'negative';

  // Count use only after the visitor changes an input; the page loads with example numbers.
  useEffect(() => {
    if (interactions === 0) return;
    if (!trackedUse.current) {
      trackedUse.current = true;
      gtagEvent('calculator_started', { calculator: 'construction', query: 'construction loan calculator' });
    }
    if (trackedCompleted.current || !hasValues) return;
    const timer = window.setTimeout(() => {
      if (trackedCompleted.current) return;
      trackedCompleted.current = true;
      gtagEvent('calculator_completed', { calculator: 'construction', spread_band: spreadBand });
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [interactions, hasValues, spreadBand]);

  const applyParams = new URLSearchParams({
    source: 'construction-loan-calculator', strategy: 'ground-up', loanPurpose: 'purchase',
    purchasePrice: landCost, rehabAmount: String(Math.round(hard + soft + contingency)), arv: completedValue,
    landCost, hardCosts, softCosts, contingencyPercent, ltcPercent, interestRate, points, buildMonths, exitMonths,
    interestBasis: interestOnFullLoan ? 'full-loan' : 'drawn-funds',
    totalCost: String(Math.round(totalCost)), loanAmount: String(Math.round(loanAmount)), equity: String(Math.round(equity)),
    financingCost: String(Math.round(financingCost)), spread: String(Math.round(spread)),
  }).toString();

  const fields = [
    { id: 'land-cost', label: 'Land or lot cost', value: landCost, onChange: setLandCost, min: 0, max: 3000000, step: 5000, display: usdAxis, helper: 'Purchase price of the lot, or its value if you already own it.' },
    { id: 'hard-costs', label: 'Hard costs (construction budget)', value: hardCosts, onChange: setHardCosts, min: 0, max: 5000000, step: 5000, display: usdAxis, helper: "Your builder's line-item budget for the vertical work and site work." },
    { id: 'soft-costs', label: 'Soft costs', value: softCosts, onChange: setSoftCosts, min: 0, max: 500000, step: 1000, display: usdAxis, helper: 'Plans, engineering, permits, impact and utility fees, insurance during the build.' },
    { id: 'contingency', label: 'Contingency on hard costs', value: contingencyPercent, onChange: setContingencyPercent, min: 0, max: 25, step: 1, display: pct, helper: 'A cushion for overruns, added on top of the hard-cost budget.' },
    { id: 'ltc', label: 'Loan-to-cost', value: ltcPercent, onChange: setLtcPercent, min: 0, max: 95, step: 1, display: pct, helper: 'Editable illustrative leverage on total project cost, not an offer or a program limit.' },
    { id: 'interest-rate', label: 'Annual interest rate', value: interestRate, onChange: setInterestRate, min: 0, max: 24, step: 0.1, display: pct, helper: 'Illustrative rate only; enter the rate from your term sheet.' },
    { id: 'points', label: 'Origination points', value: points, onChange: setPoints, min: 0, max: 6, step: 0.25, display: pct, helper: 'One point is 1% of the total loan amount.' },
    { id: 'build-months', label: 'Build time', value: buildMonths, onChange: setBuildMonths, min: 1, max: 36, step: 1, display: months, helper: 'From closing to certificate of occupancy.' },
    { id: 'exit-months', label: 'Months to sell or refinance after completion', value: exitMonths, onChange: setExitMonths, min: 0, max: 24, step: 1, display: months, helper: 'Listing, escrow or lease-up time with the loan fully drawn.' },
    { id: 'completed-value', label: 'Completed value', value: completedValue, onChange: setCompletedValue, min: 0, max: 10000000, step: 5000, display: usdAxis, helper: 'Support it with recent sales of comparable new construction nearby.' },
    { id: 'selling-costs', label: 'Selling costs', value: sellingCostPercent, onChange: setSellingCostPercent, min: 0, max: 12, step: 0.5, display: pct, helper: 'Commissions, transfer taxes and closing costs on the sale. Use 0 for a refinance exit.' },
  ];
  const scaleValue = Math.max(0, Math.min(100, spreadPct / 30 * 100));
  const noteInteraction = () => setInteractions((n) => n + 1);

  return (
    <div className="min-h-screen bg-[#0b1321] text-white" onInput={noteInteraction} onChange={noteInteraction}>
      <section className="mx-auto max-w-3xl px-4 pb-10 pt-6 md:px-6 md:pt-10">
        <div className="mb-4 text-[10px] font-medium text-white/45">Tools / Ground-up construction</div>
        <header className="mb-6">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-gold">Free investor tool</p>
          <h1 className="mb-2 text-3xl font-extrabold tracking-tight text-white md:text-4xl">Free construction loan calculator</h1>
          <p className="max-w-2xl text-sm leading-relaxed text-white/60">Size a ground-up project: total cost with contingency, loan and equity, interest on draws during the build, and the spread left after the sale. Adjust the example values to match your budget and term sheet.</p>
        </header>

        <section className="rounded-2xl bg-[#172941] p-5" aria-live="polite" aria-label="Live construction loan estimate">
          <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/55">Modeled spread after the exit</div>
          <div className="mt-1 flex items-end justify-between gap-3"><div className={`text-[54px] font-black leading-none tracking-[-0.07em] tabular-nums ${spread < 0 ? 'text-rose-200' : 'text-white'}`}>{usd(spread)}</div><span className="mb-2 rounded-full border border-white/20 px-2.5 py-1 text-[9px] font-bold text-white/70">LIVE</span></div>
          <p className="mt-2 text-[11px] text-white/55">Completed value minus project cost, financing cost and selling costs</p>
          <div className="relative mt-4 h-[5px] rounded-full bg-white/15"><div className="h-full rounded-full bg-gold transition-[width]" style={{ width: `${scaleValue}%` }} /><div className="absolute -top-[4px] h-[13px] w-[13px] -translate-x-1/2 rounded-full border-[3px] border-gold bg-white" style={{ left: `${scaleValue}%` }} /></div>
          <div className="mt-1 flex justify-between text-[9px] text-white/40"><span>0%</span><span>15%</span><span>30%+ of value</span></div>
          <p className="mt-2 text-[10px] text-white/55">Spread {usd(spread)} ÷ completed value {usd(value)} = {spreadPct.toFixed(1)}%</p>
        </section>

        <section className="mt-3 grid grid-cols-2 gap-3" aria-label="Cost, loan and interest estimates">
          <div className="border-b border-white/15 pb-3"><p className="text-[10px] text-white/50">Total project cost</p><strong className="mt-1 block text-xl font-extrabold tabular-nums">{usd(totalCost)}</strong><p className="mt-1 text-[9px] leading-relaxed text-white/40">Land + hard + soft + {usd(contingency)} contingency</p></div>
          <div className="border-b border-white/15 pb-3"><p className="text-[10px] text-white/50">Loan amount · derived</p><strong className="mt-1 block text-xl font-extrabold tabular-nums">{usd(loanAmount)}</strong><p className="mt-1 text-[9px] leading-relaxed text-white/40">{ltc}% of cost · {loanToValue.toFixed(1)}% of completed value</p></div>
          <div className="border-b border-white/15 pb-3"><p className="text-[10px] text-white/50">Your equity in the project</p><strong className="mt-1 block text-xl font-extrabold tabular-nums">{usd(equity)}</strong><p className="mt-1 text-[9px] leading-relaxed text-white/40">Total cost minus loan, before points and closing costs</p></div>
          <div className="border-b border-white/15 pb-3"><p className="text-[10px] text-white/50">Interest over {termMonths} months</p><strong className="mt-1 block text-xl font-extrabold tabular-nums">{usd(interestCost)}</strong><p className="mt-1 text-[9px] leading-relaxed text-white/40">{interestOnFullLoan ? 'Charged on the full loan from closing' : 'Charged on funds drawn'} · {usd(monthlyAtFullDraw)}/mo once fully drawn</p></div>
          <div className="border-b border-white/15 pb-3"><p className="text-[10px] text-white/50">Points</p><strong className="mt-1 block text-xl font-extrabold tabular-nums">{usd(pointsCost)}</strong><p className="mt-1 text-[9px] leading-relaxed text-white/40">{num(points)}% of the loan amount</p></div>
          <div className="border-b border-white/15 pb-3"><p className="text-[10px] text-white/50">Total financing cost</p><strong className="mt-1 block text-xl font-extrabold tabular-nums">{usd(financingCost)}</strong><p className="mt-1 text-[9px] leading-relaxed text-white/40">Interest + points</p></div>
        </section>

        <section className="mt-6" aria-labelledby="construction-scenario-heading">
          <div className="mb-3 flex items-center justify-between"><h2 id="construction-scenario-heading" className="text-sm font-bold">Set your scenario</h2><span className="rounded-full border border-white/15 px-2 py-1 text-[8px] font-bold tracking-wide text-white/50">EDITABLE EXAMPLES</span></div>
          {fields.map((field) => <NumericControl key={field.id} {...field} />)}
          <label htmlFor="interest-basis" className="flex cursor-pointer items-start gap-3 border-b border-white/10 py-3 text-xs text-white/75">
            <input id="interest-basis" type="checkbox" className="mt-0.5 h-4 w-4 accent-gold" checked={interestOnFullLoan} onChange={(event) => setInterestOnFullLoan(event.target.checked)} />
            <span>My lender charges interest on the full loan from closing, not only on funds drawn<span className="mt-1 block text-[10px] text-white/45">Some construction loans work this way. Check your term sheet.</span></span>
          </label>
        </section>

        <div className="mt-5 rounded-xl border-l-2 border-gold bg-white/[0.04] px-3 py-3 text-[10px] leading-relaxed text-white/55">
          Loan = loan-to-cost × (land + hard costs + soft costs + contingency). The loan&apos;s share of the land is advanced at closing; the rest is modeled as drawn in equal amounts across the build, so about half of it is outstanding on average during construction and all of it during the sale or refinance period. Real draw schedules follow inspections and can be uneven. Interest is simple, interest-only. Not included: closing costs, title, draw and inspection fees, interest reserves, property taxes, extension fees, and the exit loan&apos;s own costs. The starting values are illustrative and are not AssetLift Lending&apos;s rates or terms. This is not a loan quote, approval, or commitment to lend.
        </div>

        <Link href={`/apply?${applyParams}`} onClick={() => gtagEvent('calculator_cta_clicked', { calculator: 'construction', spread_band: spreadBand })} className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-gold px-4 py-3 text-center text-sm font-extrabold text-[#152137] transition-colors hover:bg-[#f5cd71]">
          Review my construction project <ArrowRight className="h-4 w-4" />
        </Link>
        <p className="mt-3 text-center text-[9px] leading-relaxed text-white/40">The next step carries these figures into the review form. Contact and property-address details are still needed.</p>
        <a href="tel:+19296392284" data-cta-location="calculator_result" className="mt-2 block text-center text-xs font-semibold text-gold hover:text-[#f5cd71]">Rather talk it through? Call 929-639-2284</a>
      </section>
    </div>
  );
}
