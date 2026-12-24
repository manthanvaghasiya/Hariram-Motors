'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { EASE_ATELIER } from '@/lib/animations';

let cachedShouldPlay = null;

function getShouldPlaySnapshot() {
  if (cachedShouldPlay !== null) return cachedShouldPlay;
  try {
    if (sessionStorage.getItem('hariram_intro_seen') === '1') {
      cachedShouldPlay = false;
    } else if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      cachedShouldPlay = false;
    } else {
      cachedShouldPlay = true;
    }
  } catch {
    cachedShouldPlay = false;
  }
  return cachedShouldPlay;
}

export default function Preloader() {
  const shouldPlay = useSyncExternalStore(
    () => () => {},
    getShouldPlaySnapshot,
    () => false
  );
  const [dismissed, setDismissed] = useState(false);
  const [progress, setProgress] = useState(0);

  const visible = shouldPlay && !dismissed;

  useEffect(() => {
    if (!visible) return;
    try {
      sessionStorage.setItem('hariram_intro_seen', '1');
    } catch {
      // ignore storage errors
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const start = performance.now();
    const duration = 900;
    let rafId;
    let timeoutId;

    const step = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setProgress(Math.round(eased * 100));
      if (p < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        timeoutId = setTimeout(() => {
          cachedShouldPlay = false;
          setDismissed(true);
          document.body.style.overflow = prevOverflow;
        }, 160);
      }
    };

    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timeoutId);
      document.body.style.overflow = prevOverflow;
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="hariram-preloader"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.65, ease: EASE_ATELIER }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#ffffff] text-[#120e1c] px-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE_ATELIER }}
            className="flex flex-col items-center gap-6"
          >
            <div className="relative w-52 sm:w-64 h-12">
              <Image
                src="/without_background_logo.png"
                alt="Hariram Motors"
                fill
                priority
                sizes="256px"
                className="object-contain brand-logo-mark"
              />
            </div>

            {/* Minimal Reel 2 hairline purple progress bar */}
            <div className="w-48 sm:w-60 h-[2px] bg-[#6d28d9]/15 overflow-hidden rounded-full">
              <div
                className="h-full bg-[#6d28d9] transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>

            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#6d28d9] tabular-nums">
              Surat Showroom · {String(progress).padStart(2, '0')}%
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
