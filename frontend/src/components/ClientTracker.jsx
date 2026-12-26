'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import api from '@/lib/api';

export default function ClientTracker() {
  const pathname = usePathname();
  const tracked = useRef(false);

  useEffect(() => {
    // Auto-clear stale production PWA service workers when running on localhost
    // so browsers never serve outdated client chunks alongside fresh HTML.
    if (
      typeof window !== 'undefined' &&
      'serviceWorker' in navigator &&
      (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
    ) {
      const hadController = Boolean(navigator.serviceWorker.controller);
      navigator.serviceWorker.getRegistrations().then(async (regs) => {
        if (regs.length === 0) return;
        await Promise.all(regs.map((r) => r.unregister()));
        if ('caches' in window) {
          const keys = await caches.keys();
          await Promise.all(keys.map((k) => caches.delete(k)));
        }
        if (hadController && !sessionStorage.getItem('hm_sw_cleared')) {
          sessionStorage.setItem('hm_sw_cleared', '1');
          window.location.reload();
        }
      }).catch(() => {});
    }

    // We only want to track once per session/page load to avoid double counting on hydration
    if (tracked.current) return;
    
    // We can also let the backend handle duplicates based on IP and daily date,
    // but tracking once here is cleaner.
    const trackVisit = async () => {
      try {
        await api.post('/analytics/track', {});
        tracked.current = true;
      } catch {
        // Silent analytics failure — never block or interrupt the showroom UI
      }
    };

    trackVisit();
  }, [pathname]);

  return null; // Silent component
}
