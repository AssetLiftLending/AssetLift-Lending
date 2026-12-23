declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * GA4 Measurement ID for the "assetliftlending.com" web stream (property
 * 522343542). Measurement IDs are public (they appear in every page's HTML), so
 * it is kept here as the fallback: from mid-September 2026 the production build
 * had no NEXT_PUBLIC_GA_ID set and GA4 recorded nothing. The env var still
 * overrides it if set.
 */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID?.trim() || 'G-ZRYSZ1G1NQ';
const GOOGLE_ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID?.trim();
const CONVERSION_LABELS = [
  process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL?.trim(),       // Request quote
  process.env.NEXT_PUBLIC_GOOGLE_ADS_SUBMIT_LEAD_FORM_LABEL?.trim(), // Submit lead form
].filter(Boolean) as string[];

/**
 * Fire Google Ads conversion events for all configured labels.
 * Requires NEXT_PUBLIC_GOOGLE_ADS_ID and at least one conversion label.
 */
export function gtagReportConversion(url?: string) {
  if (!GOOGLE_ADS_ID || CONVERSION_LABELS.length === 0 || typeof window === 'undefined' || !window.gtag) {
    return false;
  }

  CONVERSION_LABELS.forEach((label) => {
    window.gtag!('event', 'conversion', {
      send_to: `${GOOGLE_ADS_ID}/${label}`,
      ...(url && { event_callback: () => { window.location.href = url; } }),
    });
  });

  return true;
}

/**
 * Fire a custom gtag event (for GA4 or Google Ads).
 */
export function gtagEvent(action: string, params?: Record<string, unknown>) {
  if (typeof window === 'undefined') return;
  if (window.gtag) {
    window.gtag('event', action, params);
    return;
  }
  // The tag loads afterInteractive, so events from effects that run on page
  // load (quote_started on /apply) used to be dropped. Hold them until the
  // tag is ready, then send them in order, each exactly once.
  pendingEvents.push([action, params]);
  if (!flushListenerAdded) {
    flushListenerAdded = true;
    window.addEventListener('gtag-ready', () => {
      const queued = pendingEvents.splice(0);
      queued.forEach(([queuedAction, queuedParams]) => window.gtag?.('event', queuedAction, queuedParams));
    }, { once: true });
  }
}

const pendingEvents: Array<[string, Record<string, unknown> | undefined]> = [];
let flushListenerAdded = false;

/**
 * Track a page view explicitly for Next.js App Router navigations.
 */
export function trackPageView(path: string) {
  if (!GA_ID || typeof window === 'undefined' || !window.gtag) {
    return false;
  }

  const pageLocation = new URL(path, window.location.origin).toString();

  window.gtag('event', 'page_view', {
    page_title: document.title,
    page_path: path,
    page_location: pageLocation,
    send_to: GA_ID,
  });

  return true;
}
