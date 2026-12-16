'use client';

import { useEffect } from 'react';
import { gtagEvent } from '@/lib/gtag';

/**
 * Sends one `phone_click` event for every tap on a tel: link, sitewide.
 *
 * A single delegated listener covers every page, including links rendered
 * from data files, so individual call buttons must NOT add their own
 * phone_click handler (that would double count). To label where a call
 * button sits, put `data-cta-location="..."` on the link or a parent.
 */
export default function PhoneClickTracker() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const link = target?.closest?.('a[href^="tel:"]') as HTMLAnchorElement | null;
      if (!link) return;

      const labelled = link.closest('[data-cta-location]') as HTMLElement | null;
      gtagEvent('phone_click', {
        location: labelled?.dataset.ctaLocation || 'inline',
        page_path: window.location.pathname,
        link_url: link.getAttribute('href') || '',
      });
    };

    document.addEventListener('click', onClick, { capture: true });
    return () => document.removeEventListener('click', onClick, { capture: true });
  }, []);

  return null;
}
