# AssetLift Lending: 90-day SEO content program

Start: week of Mon Dec 21, 2026. A weekly cloud scheduled task runs the next unfinished week every Monday 9am ET. One branch and one pull request per week (`seo/week-NN`).
The agent merges its own weekly PR once every check passes (owner approval, Dec 22, 2026; conditions in `seo/log.md`). Rates, terms, minimums, maximums, licensing and legal text still need the owner.

## Rules for every week
- No redesign, layout or component changes, URL changes, or deleted pages.
- Every loan figure must match `/loans` pages and `lib/data/program-terms.ts`. Anything unsure is marked [CONFIRM].
- No invented rates, terms, close times, funded deals, reviews, or statistics. Market figures need a named source and date.
- Footprint (owner, Dec 22): 40 states. Not lending in AZ, CA, MN, NV, OR, UT, AK, ND, SD, VT (`lib/data/footprint.ts`). No gap funding.
- Minimum credit (owner, Dec 22): fix and flip 620 (620-660 with compensating factors); DSCR 660.
- Wording (owner, Dec 22): "private lender" in new content, never "direct lender" or "mortgage broker". Loan range $50K-$5M.
- Priority states: NJ, NY, CT, TX, GA.
- Pages that already have Search Console impressions get additive changes only (new sections, FAQs, links, schema). Their title, H1, meta description and existing copy are not replaced without the owner's sign-off on that page. This is the never-go-backward rule in `CLAUDE.md`.
- Publication blackout (Shabbat, Jewish holidays and their eves) applies to anything that goes live.

## Weekly checklist
1. Read `seo/log.md`.
2. Two new posts (blog or `/answers`) from the topic queue: answer in the first two sentences, question headings, one worked deal example, links to the matching calculator and `/apply`.
3. Three `/lending` city or county pages: sourced market figures, typical deal profile, local FAQ.
4. Internal links from new posts to calculators and state hubs.
5. `seo/outbox/week-NN/`: 3 Google Business Profile posts, 3 Facebook posts.
6. Log entry.

## Schedule

| Week | Dates (Mon) | Posts | City/county pages | Extra |
|---|---|---|---|---|
| 1 | Dec 21 | Back into purchase price from rent with DSCR; 100% financing fix and flip, who qualifies | Newark, Jersey City, Nassau County | Organization schema; DSCR calculator: how it works, worked example, FAQ |
| 2 | Dec 28 | 100% rehab financing; first-time fix and flip loans | Brooklyn, Camden, Paterson | Fix and flip calculator: how it works, worked example, FAQ |
| 3 | Jan 4 | Asset-based lending for real estate investors; investment property loans Austin | Elizabeth, Bergen County, Hudson County | |
| 4 | Jan 11 | Investment property loans Fort Worth; hard money Atlanta, how much is financed | Queens, Bronx, Suffolk County | |
| 5 | Jan 18 | Bergen County multifamily loans; Search Console pick #1 | Essex County, Union County, Westchester County | Owner sends Search Console export |
| 6 | Jan 25 | Search Console picks #2-3 | Middlesex County, Monmouth County, Staten Island | |
| 7 | Feb 1 | Search Console picks #4-5 | Stamford, New Haven, Bridgeport | Add real content to approved state pages, then remove noindex (owner confirms each state first) |
| 8 | Feb 8 | Search Console picks #6-7 | Austin, Dallas, Houston | |
| 9 | Feb 15 | Search Console picks #8-9 | Fort Worth, San Antonio, Tarrant County | |
| 10 | Feb 22 | Search Console picks #10-11 | Atlanta, Savannah, Augusta-Richmond County | |
| 11 | Mar 1 | Search Console picks #12-13 | Macon-Bibb County, Athens-Clarke County, Columbus GA | |
| 12 | Mar 8 | Search Console picks #14-15 | Next three by impressions (NJ/NY first) | |
| 13 | Mar 15 | Search Console picks #16-17 | Next three by impressions | 90-day review: clicks, positions, leads vs. Nov 21-Dec 19 baseline (25 clicks, avg position 34.4) |

City order within a state follows Search Console impressions, so it can change from week to week; each change is recorded in the log.
Week 7 states: MD, PA, CO, FL, OH, IN, MI, NC, all confirmed by the owner Dec 22. TN was pulled forward and its state page reopened Dec 25 at the owner's request. California dropped: not in the footprint.
