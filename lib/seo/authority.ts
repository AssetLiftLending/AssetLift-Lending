import { buildActionPlan } from './action-plan';
import { SEO_ARTIFACT_PATHS } from './config';
import { fetchRepoFile, writeRepoFile } from './github';
import { fetchSearchOpportunities, submitSitemapToSearchConsole } from './search-console';

type BacklinkStatus = 'live' | 'in-progress' | 'todo';

interface BacklinkQueueItem {
  tier: string;
  platform: string;
  targetUrl: string;
  anchorTheme: string;
  status: BacklinkStatus;
  notes: string;
}

interface BacklinkOutreachItem {
  platform: string;
  targetUrl: string;
  anchorTheme: string;
  action: string;
  notes: string;
}

interface AuthorityRunResult {
  generatedAt: string;
  published: boolean;
  backlinkQueueCount: number;
  outreachCount: number;
  anchorRotationIndex: number;
  pageRotationIndex: number;
  searchConsole: Awaited<ReturnType<typeof submitSitemapToSearchConsole>>;
  opportunities: Awaited<ReturnType<typeof fetchSearchOpportunities>>;
  actionQueue: ReturnType<typeof buildActionPlan>;
  notes: string[];
}

const HOMEPAGE_URL = 'https://www.assetliftlending.com/';
const BRAND_ANCHOR = 'AssetLift Lending';

// Listings and mentions on other sites only. Update a status by hand once it is
// checked on the live site; this job cannot see third-party pages. This repo is
// public, so outreach contacts do not belong here.
const BACKLINK_ITEMS: BacklinkQueueItem[] = [
  {
    tier: 'Tier 1',
    platform: 'Google Business Profile',
    targetUrl: HOMEPAGE_URL,
    anchorTheme: BRAND_ANCHOR,
    status: 'live',
    notes: 'Verified. Keep details confirmed and reply to reviews.',
  },
  {
    tier: 'Tier 1',
    platform: 'BBB Profile',
    targetUrl: HOMEPAGE_URL,
    anchorTheme: BRAND_ANCHOR,
    status: 'live',
    notes: 'Free listing. Keep phone, website and hours matching Google.',
  },
  {
    tier: 'Tier 1',
    platform: 'LinkedIn Company Page',
    targetUrl: HOMEPAGE_URL,
    anchorTheme: BRAND_ANCHOR,
    status: 'todo',
    notes: 'No public company page found on 2026-12-27.',
  },
  {
    tier: 'Tier 2',
    platform: 'Crunchbase Profile',
    targetUrl: HOMEPAGE_URL,
    anchorTheme: BRAND_ANCHOR,
    status: 'todo',
    notes: 'No public company profile found on 2026-12-27.',
  },
  {
    tier: 'Tier 2',
    platform: 'Private Lender Link Profile',
    targetUrl: HOMEPAGE_URL,
    anchorTheme: BRAND_ANCHOR,
    status: 'todo',
    notes: 'No public lender profile found on 2026-12-27.',
  },
  {
    tier: 'Tier 3',
    platform: 'BiggerPockets Profile',
    targetUrl: HOMEPAGE_URL,
    anchorTheme: BRAND_ANCHOR,
    status: 'todo',
    notes: 'No public profile found on 2026-12-27. Needs real, value-first participation.',
  },
  {
    tier: 'Tier 1',
    platform: 'Investor Groups, Podcasts and Press',
    targetUrl: HOMEPAGE_URL,
    anchorTheme: BRAND_ANCHOR,
    status: 'in-progress',
    notes: 'Personal one-to-one pitches, reviewed and sent by the owner.',
  },
];

// Brand name and homepage only. Rotating keyword-rich anchors across listings is a link-spam pattern.
const ANCHOR_ROTATION = [BRAND_ANCHOR];

const TARGET_PAGE_ROTATION = [HOMEPAGE_URL];

function getRotationSeed(date: string) {
  const digits = date.replace(/\D/g, '');
  return Number(digits.slice(-6)) || 0;
}

function buildOutreachBatch(generatedAt: string) {
  const seed = getRotationSeed(generatedAt);
  const anchorRotationIndex = seed % ANCHOR_ROTATION.length;
  const pageRotationIndex = seed % TARGET_PAGE_ROTATION.length;

  const items: BacklinkOutreachItem[] = BACKLINK_ITEMS.filter((item) => item.status !== 'live')
    .slice(0, 4)
    .map((item, index) => ({
    platform: item.platform,
    targetUrl: TARGET_PAGE_ROTATION[(pageRotationIndex + index) % TARGET_PAGE_ROTATION.length],
    anchorTheme: ANCHOR_ROTATION[(anchorRotationIndex + index) % ANCHOR_ROTATION.length],
    action:
      item.status === 'in-progress'
        ? 'Send the drafted pitches and follow up on earlier ones.'
        : 'Finish the listing with the brand name and homepage link.',
    notes: item.notes,
  }));

  return {
    anchorRotationIndex,
    pageRotationIndex,
    items,
  };
}

function stringifyWithTrailingNewline(value: unknown) {
  return `${JSON.stringify(value, null, 2)}\n`;
}

export async function runAuthorityJob(options?: { dryRun?: boolean }): Promise<AuthorityRunResult> {
  const generatedAt = new Date().toISOString();
  const searchConsole = await submitSitemapToSearchConsole();
  const opportunities = await fetchSearchOpportunities();
  const actionQueue = buildActionPlan(opportunities);
  const outreach = buildOutreachBatch(generatedAt);

  const backlinkQueuePayload = {
    generatedAt,
    items: BACKLINK_ITEMS,
  };

  const backlinkOutreachPayload = {
    generatedAt,
    anchorRotationIndex: outreach.anchorRotationIndex,
    pageRotationIndex: outreach.pageRotationIndex,
    items: outreach.items,
  };

  const searchConsolePayload = {
    generatedAt,
    connected: searchConsole.connected,
    submitted: searchConsole.submitted,
    property: searchConsole.property,
    sitemap: searchConsole.sitemap,
    message: searchConsole.message,
    ...(typeof searchConsole.status === 'number' ? { status: searchConsole.status } : {}),
  };

  const notes = [
    'Backlink queue refreshed from existing authority plan.',
    searchConsole.message,
    opportunities.message,
    actionQueue.summary,
    'AI visibility targets refreshed: llms.txt, llms-full.txt, entity facts, product pages, and high-authority citation targets.',
    'AI platforms such as ChatGPT, Perplexity, Claude, Gemini, and Copilot generally discover brands through crawlable pages, citations, backlinks, structured data, and trusted third-party mentions; this job improves those inputs but cannot force inclusion in a model index.',
    'This job cannot create third-party backlinks by itself; it can only keep the queue current and update submission status.',
    'Google Search Console sitemap submission is supported here. Google indexing for ordinary webpages is not directly force-triggered via the public Indexing API.',
  ];

  const published = Boolean(
    !options?.dryRun && process.env.SEO_GITHUB_TOKEN && process.env.SEO_GITHUB_REPO,
  );

  if (published) {
    const backlinkCurrent = await fetchRepoFile('internal/seo/data/backlink-queue.json');
    await writeRepoFile(
      'internal/seo/data/backlink-queue.json',
      stringifyWithTrailingNewline(backlinkQueuePayload),
      'chore(seo): refresh backlink queue',
      backlinkCurrent.sha,
    );

    const consoleCurrent = await fetchRepoFile('internal/seo/data/search-console-status.json');
    await writeRepoFile(
      'internal/seo/data/search-console-status.json',
      stringifyWithTrailingNewline(searchConsolePayload),
      'chore(seo): refresh search console status',
      consoleCurrent.sha,
    );

    const opportunitiesCurrent = await fetchRepoFile(SEO_ARTIFACT_PATHS.opportunities);
    await writeRepoFile(
      SEO_ARTIFACT_PATHS.opportunities,
      stringifyWithTrailingNewline(opportunities),
      'chore(seo): refresh search opportunities',
      opportunitiesCurrent.sha,
    );

    const actionQueueCurrent = await fetchRepoFile(SEO_ARTIFACT_PATHS.actionQueue);
    await writeRepoFile(
      SEO_ARTIFACT_PATHS.actionQueue,
      stringifyWithTrailingNewline(actionQueue),
      'chore(seo): refresh action queue',
      actionQueueCurrent.sha,
    );

    const days = opportunities.dailyMetrics;
    const latest = days[days.length - 1];
    const prior = days[days.length - 2];
    const metricsPayload = {
      generatedAt,
      latestDay: latest ?? null,
      dayOverDay:
        latest && prior
          ? {
              clicks: latest.clicks - prior.clicks,
              impressions: latest.impressions - prior.impressions,
              positionChange: Number((prior.position - latest.position).toFixed(1)),
            }
          : null,
      days,
    };
    const metricsCurrent = await fetchRepoFile(SEO_ARTIFACT_PATHS.metricsHistory);
    await writeRepoFile(
      SEO_ARTIFACT_PATHS.metricsHistory,
      stringifyWithTrailingNewline(metricsPayload),
      'chore(seo): refresh daily metrics history',
      metricsCurrent.sha,
    );

    const outreachCurrent = await fetchRepoFile('internal/seo/data/backlink-outreach.json');
    await writeRepoFile(
      'internal/seo/data/backlink-outreach.json',
      stringifyWithTrailingNewline(backlinkOutreachPayload),
      'chore(seo): refresh backlink outreach batch',
      outreachCurrent.sha,
    );

    const lastRunCurrent = await fetchRepoFile(SEO_ARTIFACT_PATHS.lastRun);
    await writeRepoFile(
      SEO_ARTIFACT_PATHS.lastRun,
      stringifyWithTrailingNewline({
        generatedAt,
        job: 'authority',
        published: true,
        changedUrls: searchConsole.submitted && searchConsole.sitemap ? [searchConsole.sitemap] : [],
        notes: [
          ...notes,
          `Anchor rotation index: ${outreach.anchorRotationIndex}`,
          `Page rotation index: ${outreach.pageRotationIndex}`,
        ],
      }),
      'chore(seo): record authority run',
      lastRunCurrent.sha,
    );
  }

  return {
    generatedAt,
    published,
    backlinkQueueCount: BACKLINK_ITEMS.length,
    outreachCount: outreach.items.length,
    anchorRotationIndex: outreach.anchorRotationIndex,
    pageRotationIndex: outreach.pageRotationIndex,
    searchConsole,
    opportunities,
    actionQueue,
    notes,
  };
}
