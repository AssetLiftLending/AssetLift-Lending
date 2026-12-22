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

export default function BridgeCalculator() {
  const [propertyValue, setPropertyValue] = useState('400000');
  const [ltvPercent, setLtvPercent] = useState('70');
  const [interestRate, setInterestRate] = useState('10');
  const [points, setPoints] = useState('2');
  const [otherFees, setOtherFees] = useState('3500');
  const [monthsUsed, setMonthsUsed] = useState('9');
  const [extensionMonths, setExtensionMonths] = useState('0');
  const [extensionFee, setExtensionFee] = useState('1');
  const trackedUse = useRef(false);
  const trackedCompleted = useRef(false);
  const [interactions, setInteractions] = useState(0);

  const value = Math.max(0, Number.parseFloat(propertyValue) || 0);
  const ltv = Math.min(100, Math.max(0, Number.parseFloat(ltvPercent) || 0));
  const rate = Math.max(0, Number.parseFloat(interestRate) || 0);
  const pointsPct = Math.max(0, Number.parseFloat(points) || 0);
  const fees = Math.max(0, Number.parseFloat(otherFees) || 0);
  const months = Math.max(0, Number.parseFloat(monthsUsed) || 0);
  const extMonths = Math.max(0, Number.parseFloat(extensionMonths) || 0);
  const extFeePct = Math.max(0, Number.parseFloat(extensionFee) || 0);

  const loanAmount = value * ltv / 100;
  const monthlyInterest = loanAmount * rate / 100 / 12;
  const totalMonths = months + extMonths;
  const interestCost = monthlyInterest * totalMonths;
  const pointsCost = loanAmount * pointsPct / 100;
  const extensionCost = extMonths > 0 ? loanAmount * extFeePct / 100 : 0;
  const totalCost = interestCost + pointsCost + fees + extensionCost;
  const costPctOfLoan = loanAmount > 0 ? totalCost / loanAmount * 100 : 0;
  const annualizedCost = loanAmount > 0 && totalMonths > 0 ? totalCost / loanAmount / totalMonths * 12 * 100 : 0;
  const equityNeeded = value - loanAmount;
  const netProceeds = loanAmount - pointsCost - fees;
  const hasValues = value > 0 && loanAmount > 0 && totalMonths > 0;
  const costBand = annualizedCost >= 16 ? '16% plus' : annualizedCost >= 12 ? '12% to 15.9%' : 'under 12%';

  // Count use only after the visitor changes an input; the page loads with example numbers.
  useEffect(() => {
    if (interactions === 0) return;
    if (!trackedUse.current) {
      trackedUse.current = true;
      gtagEvent('calculator_started', { calculator: 'bridge', query: 'bridge loan calculator' });
    }
    if (trackedCompleted.current || !hasValues) return;
    const timer = window.setTimeout(() => {
      if (trackedCompleted.current) return;
      trackedCompleted.current = true;
      gtagEvent('calculator_completed', { calculator: 'bridge', cost_band: costBand });
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [interactions, hasValues, costBand]);

  const applyParams = new URLSearchParams({
    source: 'bridge-loan-calculator', strategy: 'bridge',
    purchasePrice: propertyValue, ltvPercent, interestRate, points, otherFees, monthsUsed, extensionMonths, extensionFee,
    loanAmount: String(Math.round(loanAmount)), monthlyInterest: String(Math.round(monthlyInterest)), totalCost: String(Math.round(totalCost)), annualizedCost: (Math.round(annualizedCost * 10 + 1e-9) / 10).toFixed(1),
  }).toString();

  const fields = [
    { id: 'property-value', label: 'Purchase price or property value', value: propertyValue, onChange: setPropertyValue, min: 50000, max: 5000000, step: 5000, display: usdAxis, helper: 'Purchase price for an acquisition, or as-is value for a refinance.' },
    { id: 'ltv', label: 'Loan-to-value', value: ltvPercent, onChange: setLtvPercent, min: 0, max: 90, step: 1, display: pct, helper: 'Editable illustrative leverage, not an offer or a program limit.' },
    { id: 'interest-rate', label: 'Annual interest rate', value: interestRate, onChange: setInterestRate, min: 0, max: 24, step: 0.1, display: pct, helper: 'Illustrative rate only; enter the rate from your term sheet.' },
    { id: 'points', label: 'Origination points', value: points, onChange: setPoints, min: 0, max: 6, step: 0.25, display: pct, helper: 'One point is 1% of the loan amount, usually paid at closing.' },
    { id: 'other-fees', label: 'Other lender and third-party fees', value: otherFees, onChange: setOtherFees, min: 0, max: 50000, step: 250, display: usdAxis, helper: 'Underwriting, processing, appraisal, legal and similar fees. Title and taxes are not included.' },
    { id: 'months-used', label: 'Months you expect to hold the loan', value: monthsUsed, onChange: setMonthsUsed, min: 1, max: 36, step: 1, display: (n: number) => `${n} mo`, helper: 'From closing to the sale or refinance that pays it off.' },
    { id: 'extension-months', label: 'Extra months on an extension', value: extensionMonths, onChange: setExtensionMonths, min: 0, max: 12, step: 1, display: (n: number) => `${n} mo`, helper: 'Leave at 0 if you expect to pay off on time.' },
    { id: 'extension-fee', label: 'Extension fee', value: extensionFee, onChange: setExtensionFee, min: 0, max: 3, step: 0.25, display: pct, helper: 'Charged on the loan amount only if extension months are above 0. Terms vary by lender.' },
  ];
  const scaleValue = Math.max(0, Math.min(100, annualizedCost / 24 * 100));
  const noteInteraction = () => setInteractions((n) => n + 1);

  return (
    <div className="min-h-screen bg-[#0b1321] text-white" onInput={noteInteraction} onChange={noteInteraction}>
      <section className="mx-auto max-w-3xl px-4 pb-10 pt-6 md:px-6 md:pt-10">
        <div className="mb-4 text-[10px] font-medium text-white/45">Tools / Short-term financing</div>
        <header className="mb-6">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-gold">Free investor tool</p>
          <h1 className="mb-2 text-3xl font-extrabold tracking-tight text-white md:text-4xl">Free bridge loan calculator</h1>
          <p className="max-w-2xl text-sm leading-relaxed text-white/60">See the monthly interest, upfront cost and total cost of a bridge loan, and what an extension adds. Adjust the example values to match your term sheet.</p>
        </header>

        <section className="rounded-2xl bg-[#172941] p-5" aria-live="polite" aria-label="Live bridge loan estimate">
          <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/55">Total modeled financing cost</div>
          <div className="mt-1 flex items-end justify-between gap-3"><div className="text-[54px] font-black leading-none tracking-[-0.07em] tabular-nums text-white">{usd(totalCost)}</div><span className="mb-2 rounded-full border border-white/20 px-2.5 py-1 text-[9px] font-bold text-white/70">LIVE</span></div>
          <p className="mt-2 text-[11px] text-white/55">Interest for {totalMonths} months + points + fees{extMonths > 0 ? ' + extension fee' : ''}</p>
          <div className="relative mt-4 h-[5px] rounded-full bg-white/15"><div className="h-full rounded-full bg-gold transition-[width]" style={{ width: `${scaleValue}%` }} /><div className="absolute -top-[4px] h-[13px] w-[13px] -translate-x-1/2 rounded-full border-[3px] border-gold bg-white" style={{ left: `${scaleValue}%` }} /></div>
          <div className="mt-1 flex justify-between text-[9px] text-white/40"><span>0%</span><span>12%</span><span>24%+ a year</span></div>
          <p className="mt-2 text-[10px] text-white/55">Total cost {usd(totalCost)} ÷ loan {usd(loanAmount)} ÷ {totalMonths} months × 12 = {(Math.round(annualizedCost * 10 + 1e-9) / 10).toFixed(1)}% a year, all-in</p>
        </section>

        <section className="mt-3 grid grid-cols-2 gap-3" aria-label="Loan and payment estimates">
          <div className="border-b border-white/15 pb-3"><p className="text-[10px] text-white/50">Monthly interest-only payment</p><strong className="mt-1 block text-xl font-extrabold tabular-nums">{usd(monthlyInterest)}</strong><p className="mt-1 text-[9px] leading-relaxed text-white/40">{usd(loanAmount)} × {rate}% ÷ 12</p></div>
          <div className="border-b border-white/15 pb-3"><p className="text-[10px] text-white/50">Loan amount · derived</p><strong className="mt-1 block text-xl font-extrabold tabular-nums">{usd(loanAmount)}</strong><p className="mt-1 text-[9px] text-white/40">{usd(value)} × {ltv}% loan-to-value</p></div>
          <div className="border-b border-white/15 pb-3"><p className="text-[10px] text-white/50">Upfront cost at closing</p><strong className="mt-1 block text-xl font-extrabold tabular-nums">{usd(pointsCost + fees)}</strong><p className="mt-1 text-[9px] leading-relaxed text-white/40">Points {usd(pointsCost)} + fees {usd(fees)}. Net proceeds if paid from the loan: {usd(netProceeds)}.</p></div>
          <div className="border-b border-white/15 pb-3"><p className="text-[10px] text-white/50">Equity in the deal</p><strong className="mt-1 block text-xl font-extrabold tabular-nums">{usd(equityNeeded)}</strong><p className="mt-1 text-[9px] leading-relaxed text-white/40">Value minus loan. On a purchase, this is your down payment before closing costs.</p></div>
        </section>

        <section className="mt-6" aria-labelledby="bridge-scenario-heading">
          <div className="mb-3 flex items-center justify-between"><h2 id="bridge-scenario-heading" className="text-sm font-bold">Set your scenario</h2><span className="rounded-full border border-white/15 px-2 py-1 text-[8px] font-bold tracking-wide text-white/50">EDITABLE EXAMPLES</span></div>
          {fields.map((field) => <NumericControl key={field.id} {...field} />)}
        </section>

        <div className="mt-5 rounded-xl border-l-2 border-gold bg-white/[0.04] px-3 py-3 text-[10px] leading-relaxed text-white/55">
          Interest is modeled as interest-only on the full loan amount for every month entered, with no prepayment penalty, minimum-interest period, default interest or late fees. Points and the extension fee are percentages of the loan amount. Title, recording, transfer taxes, insurance, escrows, reserves and the exit loan's own costs are not included. The starting values are illustrative and are not AssetLift Lending's rates or terms. This is not a loan quote, approval, or commitment to lend.
        </div>

        <Link href={`/apply?${applyParams}`} onClick={() => gtagEvent('calculator_cta_clicked', { calculator: 'bridge', cost_band: costBand })} className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-gold px-4 py-3 text-center text-sm font-extrabold text-[#152137] transition-colors hover:bg-[#f5cd71]">
          Review my bridge scenario <ArrowRight className="h-4 w-4" />
        </Link>
        <p className="mt-3 text-center text-[9px] leading-relaxed text-white/40">The next step carries these figures into the review form. Contact and property-address details are still needed.</p>
        <a href="tel:+19296392284" data-cta-location="calculator_result" className="mt-2 block text-center text-xs font-semibold text-gold hover:text-[#f5cd71]">Rather talk it through? Call 929-639-2284</a>
      </section>
    </div>
  );
}
