'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import api from '@/lib/api';

export default function ClientTracker() {
  const pathname = usePathname();
  const tracked = useRef(false);

  useEffect(() => {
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
