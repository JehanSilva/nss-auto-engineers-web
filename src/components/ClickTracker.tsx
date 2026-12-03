'use client';

import { useEffect } from 'react';
import { trackEvent } from '@/lib/analytics';

function eventFor(href: string): string | null {
  if (href.startsWith('https://wa.me/')) return 'whatsapp_click';
  if (href.startsWith('tel:')) return 'call_click';
  if (href.startsWith('mailto:')) return 'email_click';
  if (href.startsWith('https://www.google.com/maps/dir/')) return 'directions_click';
  return null;
}

/** Counts clicks on every WhatsApp, call, email and directions link on the site */
export default function ClickTracker() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element ? e.target.closest('a[href]') : null;
      if (!link) return;
      const name = eventFor(link.getAttribute('href') ?? '');
      if (!name) return;
      const label = link.getAttribute('aria-label') || link.textContent?.trim() || 'unlabelled';
      trackEvent(name, { link_label: label.slice(0, 100), page_path: window.location.pathname });
    };
    // Capture phase, so it runs even if a link handles its own click
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  return null;
}
