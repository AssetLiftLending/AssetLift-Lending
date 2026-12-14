// Index status check + IndexNow ping.
// For every URL in the live sitemap: ask Google's URL Inspection API whether it
// is indexed (read-only; Google offers no API to request indexing for ordinary
// pages), then submit the whole list to IndexNow (Bing, Yandex, Seznam, Naver).
// Writes index-report.json and index-report.md; prints the summary.
//
// Env: GOOGLE_SERVICE_ACCOUNT_EMAIL, GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY,
//      GOOGLE_SEARCH_CONSOLE_SITE_URL, INDEXNOW_KEY (optional)
import { createSign } from 'node:crypto';
import { writeFileSync } from 'node:fs';

const BASE = 'https://www.assetliftlending.com';
const SITEMAP = `${BASE}/sitemap.xml`;

const b64url = (s) => Buffer.from(s).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');

async function googleToken() {
  const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const key = process.env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY?.replace(/\\n/g, '\n');
  if (!email || !key) throw new Error('Missing Google service account env vars');
  const now = Math.floor(Date.now() / 1000);
  const unsigned = `${b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))}.${b64url(
    JSON.stringify({ iss: email, scope: 'https://www.googleapis.com/auth/webmasters', aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 }),
  )}`;
  const signer = createSign('RSA-SHA256');
  signer.update(unsigned);
  const sig = signer.sign(key, 'base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${unsigned}.${sig}` }),
  });
  if (!res.ok) throw new Error(`Token request failed: ${res.status} ${await res.text()}`);
  return (await res.json()).access_token;
}

async function sitemapUrls() {
  const xml = await (await fetch(SITEMAP)).text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

async function inspect(token, property, url) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const res = await fetch('https://searchconsole.googleapis.com/v1/urlInspection/index:inspect', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ inspectionUrl: url, siteUrl: property }),
    });
    if (res.status === 429) { await new Promise((r) => setTimeout(r, 5000 * (attempt + 1))); continue; }
    if (!res.ok) return { url, error: `${res.status} ${(await res.text()).slice(0, 200)}` };
    const r = (await res.json()).inspectionResult?.indexStatusResult ?? {};
    return {
      url,
      verdict: r.verdict,
      coverageState: r.coverageState,
      indexingState: r.indexingState,
      robotsTxtState: r.robotsTxtState,
      pageFetchState: r.pageFetchState,
      googleCanonical: r.googleCanonical,
      userCanonical: r.userCanonical,
      lastCrawlTime: r.lastCrawlTime,
    };
  }
  return { url, error: 'rate limited' };
}

async function indexNow(urls) {
  const key = process.env.INDEXNOW_KEY;
  if (!key) return { submitted: false, reason: 'INDEXNOW_KEY not set' };
  const keyFile = await fetch(`${BASE}/${key}.txt`);
  const keyOk = keyFile.ok && (await keyFile.text()).trim() === key;
  if (!keyOk) return { submitted: false, reason: `Key file ${BASE}/<key>.txt is missing or does not match INDEXNOW_KEY` };
  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: new URL(BASE).host, key, keyLocation: `${BASE}/${key}.txt`, urlList: urls }),
  });
  return { submitted: res.ok, status: res.status };
}

const urls = await sitemapUrls();
console.log(`Sitemap URLs: ${urls.length}`);

const token = await googleToken();
const property = process.env.GOOGLE_SEARCH_CONSOLE_SITE_URL;
const results = [];
for (const url of urls) {
  results.push(await inspect(token, property, url));
  await new Promise((r) => setTimeout(r, 300));
}

const now = await indexNow(urls);

const byState = {};
for (const r of results) {
  const k = r.error ? `ERROR` : r.coverageState || 'unknown';
  byState[k] = (byState[k] || 0) + 1;
}
const notIndexed = results.filter((r) => r.verdict !== 'PASS');

writeFileSync('index-report.json', JSON.stringify({ generatedAt: new Date().toISOString(), total: urls.length, byState, indexNow: now, results }, null, 2));
const md = [
  `# Index status ${new Date().toISOString().slice(0, 10)}`,
  `Sitemap URLs: ${urls.length}`,
  '',
  '| Coverage state | Pages |', '|---|---|',
  ...Object.entries(byState).sort((a, b) => b[1] - a[1]).map(([k, v]) => `| ${k} | ${v} |`),
  '',
  `IndexNow: ${JSON.stringify(now)}`,
  '',
  '## Not indexed',
  ...notIndexed.map((r) => `- ${r.url} — ${r.error || r.coverageState}${r.lastCrawlTime ? ` (last crawl ${r.lastCrawlTime.slice(0, 10)})` : ''}`),
].join('\n');
writeFileSync('index-report.md', md);
console.log(md);
