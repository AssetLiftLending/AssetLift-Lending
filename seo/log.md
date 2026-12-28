# SEO program log

Newest entry first. One dated entry per run.

## 2026-12-28: week 02 PARTIAL

**Done**
- Two new blog posts in `lib/data/blog-posts.ts`, slugs appended to `INDEXABLE_BLOG_SLUGS`: `how-100-percent-rehab-financing-works-fix-and-flip` (one worked example, math checked, rehab draws, fix and flip calculator, /apply, four state hubs) and `can-first-time-flipper-get-fix-and-flip-loan` (loan-focused; links to the existing `first-time-fix-and-flip-guide` and `first-time-flipper-checklist` rather than repeating them).
- Additive FAQs only on Brooklyn (2), Camden (2) and Paterson (2) in `lib/data/cities.ts`: a hypothetical worked fix and flip deal each, plus loan-range, credit-minimum and owner-occupied answers. No existing field changed. Paterson already had sourced `marketEvidence`; Brooklyn and Camden still have none.
- Fix and flip calculator extra: `FlipGuide.tsx` already has formulas, a loan-sizing example, a full worked example and mistakes, and `page.tsx` has the visible FAQ with FAQPage JSON-LD. No change needed.
- Outbox: `seo/outbox/week-02/` gbp-1..3 and fb-1..3 (drafts, nothing posted).

**Not done (PARTIAL)**
- `marketEvidence` and local market numbers for Brooklyn and Camden. Every public data host was blocked by this session's proxy (census.gov, api.census.gov, data.census.gov, huduser.gov, bls.gov, fred, fhfa.gov, nj.gov, nyc.gov, camdencounty.com, zillow, redfin). No number was added. To finish, allow those hosts and re-run.
- No Search Console export in the repo, so all three pages are treated as ranking (additive only).

**Sources used:** program figures from `lib/data/program-terms.ts` and `key-facts.ts` only. Worked-example prices are hypothetical and labeled; 8.25% is the program starting rate and 1.35 points the published starting origination, not quotes.

**[CONFIRM]**
- Whether first-time flippers can reach the top of the standard program (90% purchase / 92.5% cost). The post says "if approved at the top" and that leverage depends on experience.
- Still open from week 1: closing costs or points on the 100% tier; guaranty requirements for entity borrowers.

**Waiting on owner:** allow census.gov, huduser.gov, bls.gov, nyc.gov and nj.gov for sourcing; Search Console export (week 5 picks).

**Checks:** `npx tsc --noEmit` clean; `npm run build` passes; diff grep clean for direct lender, broker, $15M, gap fund, [CONFIRM, excluded states.

**Next (week 3):** posts on asset-based lending and investment property loans Austin; Elizabeth, Bergen County, Hudson County pages.

## 2026-12-25: Tennessee state page reopened (owner request)
- `/lending/tennessee` was set to noindex on Jul 21, 2026 (commit 6be03531, sitemap refocus on NY, NJ, CT, GA, TX), not for a licensing reason. Search Console: 287 impressions at position 67.4 in August, then none from September on.
- Added a sourced Tennessee hub section and 8 FAQs, removed noindex, and put the page in the sitemap. Existing title, H1, meta and copy unchanged.
- **[CONFIRM]** Older Tennessee copy has no source: "$365,000" median, "100 new residents per day", and "9% to 12%, 1-2 points" market rates. The Nashville, Memphis and Knoxville pages stay noindex: they carry similar rate ranges, and Memphis is wrongly called the state's largest city.

## 2026-12-22 (late): owner decisions
- **Merge authority:** the owner now lets the agent merge its own weekly PR without asking, once every check passes: build and Vercel preview green, fact grep clean, no visible [CONFIRM] text, ranking-safety rules met, no blackout. Rates, minimums, maximums, terms, phone numbers, licensing and legal text still need the owner.
- **Week 7 states confirmed:** the owner lends in all nine: MD, PA, CO, FL, OH, IN, TN, MI, NC. In week 7, after real content is added, noindex comes off each one.
- Before merging PR #208, the agent removed two visible "[CONFIRM: ...]" notes from the Newark FAQ and the 100% financing FAQ. Both questions are still open in the [CONFIRM] list below. [CONFIRM] notes go in the log and PR body only, never in page text.

## 2026-12-22: week 01 PARTIAL

**Done**
- Two new blog posts in `lib/data/blog-posts.ts` (grepped first, no existing post targets either query): `how-to-back-into-purchase-price-from-rent-dscr` (worked example, DSCR calculator, /apply, state hubs) and `who-qualifies-100-percent-financing-fix-and-flip` (all four 100% LTC conditions listed, worked example, fix and flip calculator, /apply).
- Additive FAQs only (2 each) on Newark, Jersey City and Nassau County in `lib/data/cities.ts`: interest-carry illustration, LLC borrowing, DSCR rent coverage, credit minimums. No existing field changed.
- DSCR calculator extra: `DSCRGuide.tsx` already has the formula, worked example, bands and documents, and `page.tsx` has the visible FAQ with FAQPage JSON-LD. No change needed.
- Outbox: `seo/outbox/week-01/` with gbp-1..3 and fb-1..3 (drafts for the owner, nothing posted).

**Not done (PARTIAL)**
- `marketEvidence` additions and sourced local market figures for the three pages. This session's network blocks census.gov, api.census.gov, huduser.gov and api.bls.gov, so no new market number could be fetched. None were added. To finish, allow those hosts and re-run.
- No Search Console export was available in the session; the three pages are treated as ranking (additive only).

**Sources used:** program figures from `lib/data/program-terms.ts` and `key-facts.ts`. Worked-example numbers are hypothetical and labeled; the 7.50% and 8.25% rates in examples are an assumption and the program starting rate respectively, not quotes.

**[CONFIRM]**
- Whether closing costs or points can be financed on the 100% LTC tier (FAQ in the 100% post).
- Guaranty requirements for entity (LLC) borrowers (Newark FAQ).
- 1.0 DSCR minimum is taken from `key-facts.ts`; the ratio a given file needs may be higher.

**Existing text that conflicts with owner decisions (not touched, ranking pages or separate PR):** Newark and other city `answerFirst` fields say "direct private lender"; Newark first-time-investor FAQ says "660+ credit is preferred"; many /answers entries say "direct private lender" and a flat 660 minimum.

**Waiting on owner:** approve additive-only handling for these ranking pages and the wording fixes above; allow census.gov, huduser.gov, bls.gov for sourcing.

**Checks:** `npx tsc --noEmit` clean; `npm run build` passes; diff grep clean for direct lender, broker, $15M, gap fund, excluded states.

**Next (week 2):** posts on 100% rehab financing and first-time fix and flip loans; Brooklyn, Camden, Paterson pages; fix and flip calculator guide.

## 2026-12-22: first run (week 1 setup)

**Repo map**
- Blog: `lib/data/blog-posts.ts` and `generated-blog-posts.ts`, rendered by `app/(marketing)/blog/[slug]/page.tsx` (BlogPosting + FAQPage schema when the post has FAQs).
- Answers: `lib/data/geo-answers.json`, rendered by `app/(marketing)/answers/[slug]/page.tsx` (Article + FAQPage + BreadcrumbList).
- Lending pages: states in `lib/data/states.ts` and `state-loan-pages.json`; cities and counties in `lib/data/cities.ts` (fields `marketEvidence`, `answerFirst`, `localChecks`, `faqs`), rendered by `app/(marketing)/lending/[state]/[city]/page.tsx`. Excluded states are in `lib/data/footprint.ts`.
- Calculators: `app/(marketing)/tools/*`; DSCR and flip already have `DSCRGuide.tsx` and `FlipGuide.tsx`.
- Program facts: `lib/data/program-terms.ts`, `key-facts.ts`, `loan-products.ts`.

**Done**
- Sitewide Organization JSON-LD added in `app/layout.tsx`, linked from the existing FinancialService. FinancialService (sitewide and homepage), FAQPage (answers, blog posts with FAQs, city pages) and Article/BlogPosting were already in place.
- GA4 tag `G-ZRYSZ1G1NQ` is present in the live HTML of `/` and `/apply`. Hits still need a browser check (GA4 Realtime or Tag Assistant).
- Created `seo/plan.md` and this log.

**Search Console, Nov 21-Dec 19:** 25 clicks, 9,860 impressions, avg position 34.4. Week-1 targets: Nassau County 581 impr / pos 35.8; Newark 538 / 19.5; Jersey City 400 / 16.7; Brooklyn 344 / 46.6; Camden 337 / 38.5. All have impressions, so additive-only applies.

**Owner decisions (Dec 22)**
- Footprint stays at 40 states; California is out of week 7.
- Fix and flip minimum credit is 620; DSCR stays 660. About 140 places say a flat "minimum 660" (geo answers, scheduled posts, homepage FinancialService schema). They get fixed in their own PR so each change can be checked against Search Console.
- Ranking city pages: add sections only, no rewrites.
- New content says "private lender", never "direct lender".
- Not a conflict: loan minimums differ by program and match `program-terms.ts` (flip $50K, DSCR and bridge $100K, construction $150K). "92.5% LTC" is the standard total-cost cap and 95%/100% are the max-leverage tiers. Pages that mention $75K or 30 states describe competitors.

**Next:** week 1 content (2 posts, Newark, Jersey City, Nassau County, DSCR calculator, outbox) once the fact questions are answered.
