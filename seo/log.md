# SEO program log

Newest entry first. One dated entry per run.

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

**Waiting on owner**
- Which figure is correct for each conflicting fact (state list, fix and flip credit minimum, loan minimums, leverage wording, lender wording).
- OK to treat the "rewrite" of ranking city pages as additive sections only.
- Week 7 state list, including California.

**Next:** week 1 content (2 posts, Newark, Jersey City, Nassau County, DSCR calculator, outbox) once the fact questions are answered.
