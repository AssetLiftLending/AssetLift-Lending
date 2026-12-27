export interface TriStateRegion {
  name: string;
  markets: string;
  detail: string;
}

export interface TriStateHubContent {
  intro: string;
  regions: TriStateRegion[];
  structures: Array<{ title: string; detail: string }>;
  fileChecklist: string[];
  localLinks: Array<{ label: string; href: string }>;
}

export const TRI_STATE_HUB_CONTENT: Record<string, TriStateHubContent> = {
  'new-york': {
    intro:
      'AssetLift Lending funds business-purpose, non-owner-occupied investment property across New York State. New York is really several markets under one name. A two-family in Buffalo, a mixed-use building in Brooklyn, and a single-family flip in Nassau County get underwritten on different comps, different carrying costs, and different exit timelines. The sections below cover how we look at each region, how deals usually get structured, and what to have ready so a file moves fast.',
    regions: [
      {
        name: 'New York City boroughs',
        markets: 'Brooklyn, Queens, the Bronx, Staten Island, Manhattan',
        detail:
          'Borough files turn on legal unit count, certificate of occupancy, tenant status, and rent regulation. A building that carries rent-stabilized units underwrites very differently from a free-market two- or three-family. Expect lenders to ask for the rent roll, leases, and proof of legal use early. Mixed-use and small multifamily are common and can work well for bridge-to-DSCR plans when the income is documented.',
      },
      {
        name: 'Long Island',
        markets: 'Nassau County and Suffolk County',
        detail:
          'Long Island is mostly single-family and small multifamily with deep resale demand. Flips work when the scope matches the block and the ARV is backed by recent nearby sales, not a town-wide average. Property taxes are a large part of the carrying cost, so hold math should include them from day one.',
      },
      {
        name: 'Westchester and the Hudson Valley',
        markets: 'Yonkers, Mount Vernon, New Rochelle, White Plains, Newburgh, Poughkeepsie, Kingston',
        detail:
          'Older two- to four-family housing stock near rail lines draws both flippers and rental buyers. Lenders look closely at permits, older systems, and whether the finish level fits the local resale bracket. Rental holds in these markets often refinance into DSCR once units are leased.',
      },
      {
        name: 'Upstate',
        markets: 'Buffalo, Rochester, Syracuse, Albany',
        detail:
          'Lower purchase prices and steady rental demand make upstate a cash-flow market. Loan amounts are smaller, so a clean file matters more than leverage. Winter timing, older housing, and realistic rehab scope are the usual underwriting questions. BRRRR-style plans are common: buy and renovate with short-term debt, then refinance into a 30-year DSCR loan.',
      },
    ],
    structures: [
      {
        title: 'Fix and flip',
        detail:
          'Short-term financing on the purchase plus rehab funds released in draws as work is completed. Best when the exit is a resale within about a year and the comps support the ARV.',
      },
      {
        title: 'Bridge to DSCR',
        detail:
          'Bridge financing to buy or reposition a rental, then a long-term DSCR loan once the property is leased. Qualification is based on the property rent covering the payment, not personal income.',
      },
      {
        title: 'Ground-up and major renovation',
        detail:
          'Construction financing with a budget, plans, and permits reviewed up front. Works best with an experienced general contractor and a timeline that allows for inspections and approvals.',
      },
    ],
    fileChecklist: [
      'Property address, purchase price or current value, and contract if under contract',
      'Scope of work and budget for any renovation',
      'Recent comparable sales that support the after-repair value',
      'Rent roll and leases for occupied or rental properties',
      'Entity documents for the borrowing LLC or corporation',
      'Proof of funds for down payment, closing costs, and reserves',
      'Track record of past projects, if any',
    ],
    localLinks: [
      { label: 'DSCR loans in New York', href: '/lending/new-york/dscr-loans' },
      { label: 'Fix and flip loans in New York', href: '/lending/new-york/fix-and-flip-loans' },
      { label: 'DSCR loans in Queens', href: '/lending/new-york/queens' },
      { label: 'Hard money lenders in Babylon', href: '/lending/new-york/babylon' },
      { label: 'Hard money loans in Patchogue', href: '/lending/new-york/patchogue' },
      { label: 'Hard money lender in Mount Vernon', href: '/lending/new-york/mount-vernon' },
      { label: 'Hard money lender in Yonkers', href: '/lending/new-york/yonkers' },
      { label: 'Hard money lender in New Rochelle', href: '/lending/new-york/new-rochelle' },
      { label: 'Westchester County hard money and apartment loans', href: '/lending/new-york/westchester-county' },
      { label: 'Hard money lenders in Nassau County', href: '/lending/new-york/nassau-county' },
      { label: 'Hard money lender in Kingston', href: '/lending/new-york/kingston' },
      { label: 'Hard money lender in Valley Stream', href: '/lending/new-york/valley-stream' },
      { label: 'Hard money lenders in Hempstead', href: '/lending/new-york/hempstead' },
      { label: 'Hard money loans in Smithtown', href: '/lending/new-york/smithtown' },
      { label: 'Hard money lender in Islip', href: '/lending/new-york/islip' },
      { label: 'Brooklyn investor loans', href: '/lending/new-york/brooklyn' },
      { label: 'Buffalo investor loans', href: '/lending/new-york/buffalo' },
      { label: 'Rochester investor loans', href: '/lending/new-york/rochester' },
      { label: 'Syracuse investor loans', href: '/lending/new-york/syracuse' },
    ],
  },
  'new-jersey': {
    intro:
      'AssetLift Lending funds business-purpose, non-owner-occupied investment property across New Jersey. New Jersey is dense, town-driven, and tax-heavy, and every municipality has its own rules. A deal in Camden County, a two-family in Newark, and a shore rental in Ocean County all need different comps and different carrying-cost math. The sections below cover how we look at each region, how deals usually get structured, and what to have ready so a file moves fast.',
    regions: [
      {
        name: 'South Jersey',
        markets: 'Camden County, Cherry Hill, Pennsauken, Camden, Gloucester and Burlington counties',
        detail:
          'Entry prices are lower than North Jersey and rental demand is steady, which makes South Jersey a strong market for both flips and rental holds. Lenders want block-level comps because values can change quickly from one neighborhood to the next. Many towns require a certificate of occupancy or rental inspection on resale or a new tenant, so that timing belongs in the plan.',
      },
      {
        name: 'Hudson and Essex counties',
        markets: 'Jersey City, Hoboken, Bayonne, Union City, West New York, Newark, East Orange, Irvington',
        detail:
          'Two- to four-family houses and small mixed-use buildings dominate. Files move faster when the legal unit count, tenant status, and rent support are documented up front. Jersey City and Hoboken carry higher values and tighter resale bands; Newark and the Oranges offer more spread with more scope risk.',
      },
      {
        name: 'Bergen, Passaic, and Union counties',
        markets: 'Hackensack, Paterson, Passaic, Elizabeth, Plainfield',
        detail:
          'Suburban single-family and older multifamily near transit. Property taxes are high, so they need to be in the carrying cost and the DSCR math from the start. Municipal approvals and inspections can add weeks, which matters for short-term loan terms.',
      },
      {
        name: 'Central Jersey and the Shore',
        markets: 'Middlesex, Monmouth, Ocean, and Cape May counties, Toms River, Lakewood, Asbury Park, Ocean City',
        detail:
          'A mix of year-round rentals, seasonal rentals, and flips. Flood zone status and insurance cost are the first questions on shore properties. Seasonal rental income is underwritten more conservatively than a year-round lease.',
      },
    ],
    structures: [
      {
        title: 'Fix and flip',
        detail:
          'Short-term financing on the purchase plus rehab funds released in draws as work is completed. Plan for municipal inspections and certificate of occupancy timing before listing.',
      },
      {
        title: 'Bridge to DSCR',
        detail:
          'Bridge financing to buy or reposition a rental, then a long-term DSCR loan once the property is leased. Qualification is based on the property rent covering the payment, including New Jersey property taxes.',
      },
      {
        title: 'Ground-up and major renovation',
        detail:
          'Construction financing with plans, permits, and budget reviewed up front. Zoning and local approvals are the usual timeline risk.',
      },
    ],
    fileChecklist: [
      'Property address, purchase price or current value, and contract if under contract',
      'Scope of work and budget for any renovation',
      'Recent comparable sales that support the after-repair value',
      'Current property tax bill and insurance quote',
      'Rent roll and leases for occupied or rental properties',
      'Entity documents for the borrowing LLC or corporation',
      'Proof of funds for down payment, closing costs, and reserves',
    ],
    localLinks: [
      { label: 'DSCR loans in New Jersey', href: '/lending/new-jersey/dscr-loans' },
      { label: 'Fix and flip and fix-to-rent loans in New Jersey', href: '/lending/new-jersey/fix-and-flip-loans' },
      { label: 'Hard money loans in Jersey City', href: '/lending/new-jersey/jersey-city' },
      { label: 'Hard money and fix and flip loans in Newark', href: '/lending/new-jersey/newark' },
      { label: 'Hoboken hard money and asset-based loans', href: '/lending/new-jersey/hoboken' },
      { label: 'Hudson County apartment and multifamily loans', href: '/lending/new-jersey/hudson-county' },
      { label: 'Long Branch hard money loans', href: '/lending/new-jersey/long-branch' },
      { label: 'Hard money lenders in Paterson', href: '/lending/new-jersey/paterson' },
      { label: 'Hard money lenders in Lakewood', href: '/lending/new-jersey/lakewood' },
      { label: 'Cape May County hard money and shore rental loans', href: '/lending/new-jersey/cape-may-county' },
      { label: 'Camden County investor loans', href: '/lending/new-jersey/camden-county' },
      { label: 'Cherry Hill investor loans', href: '/lending/new-jersey/cherry-hill' },
      { label: 'Pennsauken investor loans', href: '/lending/new-jersey/pennsauken' },
      { label: 'Camden investor loans', href: '/lending/new-jersey/camden' },
    ],
  },
  connecticut: {
    intro:
      'AssetLift Lending reviews business-purpose, non-owner-occupied investment-property scenarios across Connecticut. Fairfield County, the New Haven and Hartford areas, and eastern Connecticut have different price, rent, tax, insurance, and resale patterns, so support each project with parcel- and neighborhood-level evidence. Verify unit legality, municipal approvals, scope, title, borrower liquidity, and the planned sale or refinance exit before relying on a schedule or leverage assumption.',
    regions: [
      {
        name: 'Fairfield County',
        markets: 'Stamford, Norwalk, Bridgeport, Danbury',
        detail:
          'Fairfield County markets vary substantially by municipality and neighborhood. For Stamford, Norwalk, Bridgeport, and Danbury projects, support after-repair value with nearby closed sales matched for property type, size, condition, and finish; check taxes, insurance, unit legality, and permit status rather than applying one county-wide price assumption.',
      },
      {
        name: 'New Haven County',
        markets: 'New Haven, Waterbury, Meriden, West Haven',
        detail:
          'For New Haven, Waterbury, Meriden, and West Haven, verify each building’s legal unit count, occupancy, tax and insurance costs, condition, and rent or sale evidence. Older buildings may need added systems and permit diligence; for paid work disturbing painted surfaces in pre-1978 housing, check EPA RRP requirements and include any required lead-safe work in the scope.',
      },
      {
        name: 'Hartford County',
        markets: 'Hartford, New Britain, East Hartford, Bristol',
        detail:
          'For Hartford, New Britain, East Hartford, and Bristol, model actual taxes, insurance, unit-level rent, vacancy, utilities, repairs, and any required municipal work. Support value with close local comparables; do not assume a rental refinance will qualify until the completed property and borrower meet the takeout lender’s separate requirements.',
      },
      {
        name: 'Eastern Connecticut',
        markets: 'New London, Norwich, Groton',
        detail:
          'For New London, Norwich, and Groton, use rent and sale evidence from the same town and property type, and test a slower sale or lease-up. Avoid basing repayment on broad regional averages or assumed appreciation.',
      },
    ],
    structures: [
      {
        title: 'Fix and flip',
        detail:
          'For purchase-and-renovation projects, organize the contract, approved scope, bids, permit status, nearby after-repair-value comparables, cash-to-close, reserves, and exit. Confirm eligible costs, draw inspections, reimbursement timing, fees, maturity, and payoff terms in writing; available terms are project-specific.',
      },
      {
        title: 'Bridge to DSCR',
        detail:
          'A short-term financing plan may be followed by a rental refinance after renovation and lease-up, but the takeout is a separate application. Test rent against the full payment and operating costs, and confirm completed condition, unit legality, occupancy, appraisal, borrower eligibility, and current program criteria before depending on that exit.',
      },
      {
        title: 'Ground-up and major renovation',
        detail:
          'For a ground-up or major-build scenario, organize parcel control, zoning and permit status, plans, itemized budget, contractor, borrower experience, reserves, completed-value support, and exit. Confirm eligible costs and draw mechanics in project-specific written terms before starting work.',
      },
    ],
    fileChecklist: [
      'Property address, purchase price or current value, and contract if under contract',
      'Scope of work and budget for any renovation',
      'Recent comparable sales that support the after-repair value',
      'Rent roll and leases for occupied or rental properties',
      'Entity documents for the borrowing LLC or corporation',
      'Proof of funds for borrower contribution, closing costs, reserves, and draw timing needs',
    ],
    localLinks: [
      { label: 'DSCR loans in Connecticut', href: '/lending/connecticut/dscr-loans' },
      { label: 'Fix and flip loans in Connecticut', href: '/lending/connecticut/fix-and-flip-loans' },
    ],
  },
  "georgia": {
    intro: "AssetLift Lending reviews business-purpose, non-owner-occupied investment property across Georgia. An intown Atlanta renovation, a historic Savannah rowhouse, and a rental near Fort Benning in Columbus get underwritten on different comps, insurance costs, and exit timelines. The sections below cover how we look at each region, how deals usually get structured, and what to have ready so a file moves fast.",
    regions: [{"name": "Metro Atlanta", "markets": "Atlanta, plus Fulton and DeKalb counties", "detail": "Intown neighborhoods on the west and south sides carry most renovation activity, and values change block by block. Atlanta's tree protection rules can add real cost and review time to renovation and infill work, and short-term rentals need a City license."}, {"name": "Coastal Georgia", "markets": "Savannah, Brunswick and Glynn County", "detail": "Historic district review, short-term rental limits, and flood elevation rules shape coastal deals. Flood insurance belongs in the DSCR payment from the first conversation."}, {"name": "Middle and West Georgia", "markets": "Macon-Bibb County, Columbus, Augusta, Athens", "detail": "Lower entry prices make rental holds and modest renovations practical. Columbus sits next to Fort Benning. Files work best with leases or local rent comps rather than citywide medians."}],
    structures: [{"title": "Fix and flip", "detail": "Short-term financing on the purchase plus rehab funds released in draws as work is completed. Georgia's intangible recording tax applies only to notes with principal due more than 62 months out (lengthened from three years in July 2025), so most fix-and-flip loans are not taxed."}, {"title": "Bridge to DSCR", "detail": "Bridge financing to buy or reposition a rental, then a long-term DSCR loan once the property is leased. A long-term DSCR note pays Georgia's intangible recording tax at $1.50 per $500, capped at $25,000."}, {"title": "Ground-up and major renovation", "detail": "Construction financing with plans, permits, and budget reviewed up front. Tree, historic, and flood reviews are the usual timeline risks."}],
    fileChecklist: ["Property address, purchase price or current value, and contract if under contract", "Scope of work and budget, including any tree removal or historic review", "Recent comparable sales that support the after-repair value", "Current property tax bill, flood zone, and insurance quote", "Rent roll and leases for occupied or rental properties", "Entity documents for the borrowing LLC or corporation", "Proof of funds for down payment, closing costs, and reserves"],
    localLinks: [{"label": "Georgia DSCR cash-out refinance: up to 80% LTV, 0% origination", "href": "/lending/georgia/dscr-refinance"}, {"label": "Georgia fix and flip loans", "href": "/lending/georgia/fix-and-flip-loans"}, {"label": "Atlanta investor loans", "href": "/lending/georgia/atlanta"}, {"label": "Savannah investor loans", "href": "/lending/georgia/savannah"}, {"label": "Columbus investor loans", "href": "/lending/georgia/columbus-ga"}, {"label": "Macon-Bibb County investor loans", "href": "/lending/georgia/macon-bibb-county"}, {"label": "Brunswick and Glynn County investor loans", "href": "/lending/georgia/brunswick-glynn-county"}, {"label": "Augusta investor loans", "href": "/lending/georgia/augusta-richmond-county"}, {"label": "Athens investor loans", "href": "/lending/georgia/athens-clarke-county"}, {"label": "DSCR rental loans", "href": "/loans/dscr-rental"}, {"label": "Fix and flip loans", "href": "/loans/fix-and-flip"}],
  },
  "texas": {
    intro: "AssetLift Lending reviews business-purpose, non-owner-occupied investment property across Texas. A Houston infill project, a Dallas rental, and a San Antonio historic-district renovation run into different local rules, flood exposure, and tax bills. The sections below cover how we look at each region, how deals usually get structured, and what to have ready so a file moves fast.",
    regions: [{"name": "Houston", "markets": "City of Houston and Harris County", "detail": "Houston has no zoning but helps enforce recorded deed restrictions, which vary by subdivision, and its floodplain rules require new buildings to sit two feet above the 500-year floodplain. Flood zone, elevation, and insurance come first on every Houston file. In unincorporated Harris County, any development needs a County permit, and new construction in the 100-year floodplain must sit at least 24 inches above the 500-year flood elevation or 12 inches above the nearest street crown, whichever is higher."}, {"name": "Dallas-Fort Worth", "markets": "Dallas, Fort Worth, Plano, Arlington, and surrounding counties", "detail": "Dallas requires annual registration and periodic inspection of rented single-family homes, duplexes, and condos. Plano's 2024 zoning ordinance keeps most new short-term rentals out of single-family zoning and requires every STR to register. Arlington limits STRs to its STR Zone and a few zoning districts and registers and inspects non-owner-occupied duplexes. Elsewhere in Dallas County, Mesquite and Garland license or permit rentals with inspections, and Irving requires a Conditional Use Permit for new STRs in most residential districts. In Fort Worth and the rest of Tarrant County, foreclosure and tax sales are held on the first Tuesday of each month, and tax-sale property is sold as is for exact certified funds due within an hour, so plan to pay cash at the sale and finance afterward. Values vary widely between neighborhoods, so comps must match the area and finish level."}, {"name": "San Antonio and Central Texas", "markets": "San Antonio, Austin", "detail": "San Antonio's historic districts require approval for exterior work, short-term rentals face blockface density limits, and floodplain improvements are capped at 50% of value over ten years. Under Phase 1 of Austin's HOME amendments, lots zoned SF-1, SF-2, and SF-3 can hold up to three housing units, subject to minimum lot area requirements and any private deed restrictions, and every short-term rental in the city (rented for less than 30 consecutive days) needs a City STR license, which is valid for two years; not every property is eligible."}, {"name": "West Texas", "markets": "El Paso", "detail": "El Paso approved collecting its city hotel occupancy tax on short-term rental stays in 2026, exterior work in its nine local historic districts needs a Certificate of Appropriateness before a building permit, and rehabs in a flood zone face the 50% substantial-improvement rule."}, {"name": "East Texas", "markets": "Tyler and Smith County", "detail": "Secondary markets with lower entry prices. Files work best with leases or local rent comps and a realistic resale timeline."}],
    structures: [{"title": "Fix and flip", "detail": "Short-term financing on the purchase plus rehab funds released in draws as work is completed. Property taxes and insurance during the hold belong in the budget from day one."}, {"title": "Bridge to DSCR", "detail": "Bridge financing to buy or reposition a rental, then a long-term DSCR loan once the property is leased. Texas property taxes are set locally and can change after purchase, so DSCR math should use realistic taxes."}, {"title": "Ground-up and major renovation", "detail": "Construction financing with plans, permits, and budget reviewed up front. Deed restrictions, floodplain rules, and historic review are the usual timeline risks."}],
    fileChecklist: ["Property address, purchase price or current value, and contract if under contract", "Scope of work and budget, including floodplain or historic review", "Recent comparable sales that support the after-repair value", "Current property tax bill, flood zone, and insurance quote", "Rent roll, leases, and rental registration status where required", "Entity documents for the borrowing LLC or corporation", "Proof of funds for down payment, closing costs, and reserves"],
    localLinks: [{"label": "Texas DSCR cash-out refinance: up to 80% LTV, 0% origination", "href": "/lending/texas/dscr-refinance"}, {"label": "Texas fix and flip loans", "href": "/lending/texas/fix-and-flip-loans"}, {"label": "Texas DSCR rental loans", "href": "/lending/texas/dscr-loans"}, {"label": "Houston investor loans", "href": "/lending/texas/houston"}, {"label": "Dallas investor loans", "href": "/lending/texas/dallas"}, {"label": "San Antonio hard money and apartment loans", "href": "/lending/texas/san-antonio"}, {"label": "Austin investor loans", "href": "/lending/texas/austin"}, {"label": "Fort Worth investor loans", "href": "/lending/texas/fort-worth"}, {"label": "Plano investor loans", "href": "/lending/texas/plano"}, {"label": "Arlington investor loans", "href": "/lending/texas/arlington"}, {"label": "El Paso investor loans", "href": "/lending/texas/el-paso"}, {"label": "Dallas County investor loans", "href": "/lending/texas/dallas-county"}, {"label": "Harris County investor loans", "href": "/lending/texas/harris-county"}, {"label": "Tyler and Smith County investor loans", "href": "/lending/texas/tyler-smith-county"}, {"label": "DSCR rental loans", "href": "/loans/dscr-rental"}, {"label": "Fix and flip loans", "href": "/loans/fix-and-flip"}],
  },
  "tennessee": {
    intro: "AssetLift Lending reviews business-purpose, non-owner-occupied investment property across Tennessee. A Nashville infill flip, a Memphis single-family rental, and a Knoxville duplex run into different short-term rental rules, tax bills, and exit timelines. The Census Bureau estimates Tennessee's population at 7,315,076 on July 1, 2025, and its 2020-2024 survey reports a $286,700 median owner-occupied value and $1,189 median gross rent. Those statewide figures are context only. Every file is reviewed on nearby comps and rents.",
    regions: [{"name": "Nashville and Middle Tennessee", "markets": "Nashville, Murfreesboro, Clarksville", "detail": "Check the zoning before you underwrite short-term rental income. Metro Nashville does not issue new not-owner-occupied short-term rental permits in AR2a, R, RS, or RM districts, and existing permits in those districts do not transfer when the property is sold. Metro also requires owners of residential rentals to register with its Codes department."}, {"name": "Memphis and West Tennessee", "markets": "Memphis and Shelby County", "detail": "Rental holds and modest renovations are common plans here. Values and rents change from one neighborhood to the next, so files work best with signed leases or rent comps from the same area, a line-item repair scope, and a tax bill that matches how the property is classified."}, {"name": "Knoxville and East Tennessee", "markets": "Knoxville and Knox County", "detail": "Knoxville issues two kinds of short-term rental permit: Type 1 for owner-occupied homes in residential areas, and Type 2 for non-owner-occupied units in non-residential areas. An investor buying in a residential zone should plan on long-term rent or a resale exit."}, {"name": "Chattanooga", "markets": "Chattanooga and Hamilton County", "detail": "Chattanooga allows absentee short-term vacation rentals only in commercial zones that permit hotel or motel use. The city lists a $500 application fee and a $500 renewal fee for absentee certificates, so confirm the zone before you price a deal on nightly income."}],
    structures: [{"title": "Fix and flip", "detail": "Short-term financing on the purchase plus rehab funds released in draws as work is verified. Budget Tennessee's transfer tax on the purchase and its mortgage tax on the recorded loan along with title, insurance, and carrying costs."}, {"title": "Bridge to DSCR", "detail": "Bridge financing to buy or reposition a rental, then a long-term DSCR loan once the property is leased. On a duplex, triplex, or fourplex, run the DSCR with the 40% property tax assessment that applies to two or more rental units, not the 25% residential one."}, {"title": "Ground-up construction", "detail": "Construction financing with plans, permits, budget, and builder experience reviewed up front. Draws are released as work is verified."}],
    fileChecklist: ["Property address, purchase price or current value, and contract if under contract", "Line-item scope of work and budget", "Recent comparable sales that support the after-repair value", "Current property tax bill, including whether it is assessed at 25% or 40%", "Zoning district and permit status if any short-term rental income is planned", "Rent roll and leases for occupied or rental properties", "Insurance quote and flood zone", "Entity documents for the borrowing LLC or corporation", "Proof of funds for down payment, closing costs, and reserves"],
    localLinks: [{"label": "Nashville investor loans", "href": "/lending/tennessee/nashville"}, {"label": "Memphis investor loans", "href": "/lending/tennessee/memphis"}, {"label": "Knoxville investor loans", "href": "/lending/tennessee/knoxville"}, {"label": "Fix and flip loans", "href": "/loans/fix-and-flip"}, {"label": "DSCR rental loans", "href": "/loans/dscr-rental"}, {"label": "Bridge loans", "href": "/loans/bridge"}, {"label": "Ground-up construction loans", "href": "/loans/ground-up-construction"}, {"label": "DSCR calculator", "href": "/tools/dscr-calculator"}],
  },
};
