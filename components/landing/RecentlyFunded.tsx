import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin } from "lucide-react";
import {
  type FundedDeal,
  formatFundedAmount,
  formatFundedMonth,
  getFundedDealLocationHref,
  getFundedDeals,
} from "@/lib/data/funded-deals";

export const RECENTLY_FUNDED_FOOTNOTE =
  "Loans funded through our capital partners. Past fundings are not a commitment to lend; every loan is subject to underwriting and approval.";

function FundedDealCard({ deal }: { deal: FundedDeal }) {
  const locationLabel = `${deal.city}, ${deal.stateAbbr}`;
  const locationHref = getFundedDealLocationHref(deal);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-primary/50">
      {deal.photo ? (
        <div className="relative aspect-[4/3] bg-zinc-900">
          <Image
            src={deal.photo}
            alt={deal.alt ?? `${deal.propertyType} financed in ${locationLabel}`}
            fill
            sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
          <span className="absolute left-3 top-3 rounded-full bg-zinc-900/80 px-3 py-1 text-xs font-semibold text-primary">
            {deal.loanType}
          </span>
        </div>
      ) : (
        <div
          className="relative flex aspect-[4/3] flex-col justify-between overflow-hidden bg-zinc-900 p-5"
          aria-hidden="true"
        >
          <span className="pointer-events-none absolute -bottom-6 -right-2 select-none font-display text-[7rem] font-bold leading-none tracking-tight text-white/[0.06]">
            {deal.stateAbbr}
          </span>
          <span className="w-fit rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            {deal.loanType}
          </span>
          <div className="relative">
            <p className="text-xs font-semibold text-primary">{deal.propertyType}</p>
            <p className="font-display text-2xl font-bold text-white">{deal.city}</p>
            <p className="text-sm text-white/60">{deal.stateAbbr}</p>
          </div>
        </div>
      )}

      <div className="flex flex-grow flex-col p-5">
        <p className="text-xs font-medium text-muted-foreground">Loan amount</p>
        <p className="mb-4 text-3xl font-bold tracking-tight text-foreground">
          {formatFundedAmount(deal.amount)}
        </p>
        <p className="text-sm font-semibold text-foreground">
          {deal.loanType} <span className="text-muted-foreground">&middot; {deal.purpose}</span>
        </p>
        <p className="mb-4 text-sm text-muted-foreground">{deal.propertyType}</p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-4 w-4 text-primary" />
            {locationHref ? (
              <Link href={locationHref} className="hover:text-primary transition-colors">
                {locationLabel}
              </Link>
            ) : (
              <span>{locationLabel}</span>
            )}
          </span>
          {deal.fundedMonth && (
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4 text-primary" />
              <span>
                Funded <time dateTime={deal.fundedMonth}>{formatFundedMonth(deal.fundedMonth)}</time>
              </span>
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

interface RecentlyFundedGridProps {
  limit?: number;
}

/** Card grid only (no section header); used by the homepage section and the /recently-funded page. */
export function RecentlyFundedGrid({ limit }: RecentlyFundedGridProps) {
  const deals = getFundedDeals(limit);
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {deals.map((deal) => (
        <FundedDealCard key={deal.id} deal={deal} />
      ))}
    </div>
  );
}

export function RecentlyFundedFootnote({ className = "" }: { className?: string }) {
  return (
    <p className={`text-xs leading-relaxed text-muted-foreground ${className}`}>
      {RECENTLY_FUNDED_FOOTNOTE}
    </p>
  );
}

/** Homepage section: newest deals plus a link to the full /recently-funded page. */
export default function RecentlyFunded({ limit = 8 }: { limit?: number }) {
  const total = getFundedDeals().length;

  return (
    <section id="recently-funded" className="py-20 md:py-28 bg-secondary/20">
      <div className="container px-4 md:px-6">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold text-primary">Closed deals</p>
            <h2 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl">Recently funded</h2>
            <p className="text-lg text-muted-foreground">
              A sample of business-purpose investor loans we have funded recently, by market, loan
              type, and amount.
            </p>
          </div>
          <Link
            href="/recently-funded"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
          >
            {total > limit ? "See all recently funded loans" : "More on recently funded loans"}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <RecentlyFundedGrid limit={limit} />

        <RecentlyFundedFootnote className="mx-auto mt-8 max-w-4xl text-center" />
      </div>
    </section>
  );
}
