'use client';

import { useState, useEffect, useSyncExternalStore } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { X } from 'lucide-react';
import Image from 'next/image';
import api from '@/lib/api';
import { EASE_ATELIER } from '@/lib/animations';

export default function PwaInstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showPrompt, setShowPrompt] = useState(false);
  const [installedOverride, setInstalledOverride] = useState(false);
  const pathname = usePathname();

  const isIOS = useSyncExternalStore(
    () => () => {},
    () => /iphone|ipad|ipod/.test(window.navigator.userAgent.toLowerCase()),
    () => false
  );
  const isStandaloneInit = useSyncExternalStore(
    () => () => {},
    () =>
      Boolean(
        (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
          window.navigator.standalone === true
      ),
    () => false
  );
  const isInstalled = installedOverride || isStandaloneInit;

  useEffect(() => {
    try {
      if (sessionStorage.getItem('pwaPromptDismissed') === 'true') return;
    } catch (_) {}
    if (isStandaloneInit) return;

    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      window.globalDeferredPrompt = e;
      if (
        !(window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) &&
        window.navigator.standalone !== true
      ) {
        setShowPrompt(true);
      }
    };

    if (window.globalDeferredPrompt) {
      queueMicrotask(() => setDeferredPrompt(window.globalDeferredPrompt));
    }
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    const handleAppInstalled = () => {
      setInstalledOverride(true);
      setShowPrompt(false);
      setDeferredPrompt(null);
      if (!localStorage.getItem('appInstalledTracked')) {
        localStorage.setItem('appInstalledTracked', 'true');
        api.post('/analytics/app-install').catch(() => {});
      }
    };
    window.addEventListener('appinstalled', handleAppInstalled);

    const timer = setTimeout(() => {
      if (
        !(window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) &&
        window.navigator.standalone !== true &&
        (isIOS || window.globalDeferredPrompt)
      ) {
        setShowPrompt(true);
      }
    }, 3500);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
      clearTimeout(timer);
    };
  }, [isIOS, isStandaloneInit]);

  const handleDismiss = () => {
    setShowPrompt(false);
    try {
      sessionStorage.setItem('pwaPromptDismissed', 'true');
    } catch (_) {}
  };

  const handleInstallClick = async () => {
    const promptEvent = deferredPrompt || window.globalDeferredPrompt;
    if (!promptEvent) {
      if (isIOS) {
        alert('To install on iOS, tap Share and select "Add to Home Screen".');
      } else {
        alert('Open your browser menu and select "Install app".');
      }
      handleDismiss();
      return;
    }
    setShowPrompt(false);
    promptEvent.prompt();
    const { outcome } = await promptEvent.userChoice;
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
      window.globalDeferredPrompt = null;
      setIsInstalled(true);
      if (!localStorage.getItem('appInstalledTracked')) {
        localStorage.setItem('appInstalledTracked', 'true');
        api.post('/analytics/app-install').catch(() => {});
      }
    } else {
      handleDismiss();
    }
  };

  if (pathname && (pathname.startsWith('/admin') || pathname.startsWith('/login'))) return null;
  if (!showPrompt || isInstalled) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 24 }}
        transition={{ duration: 0.35, ease: EASE_ATELIER }}
        className="fixed bottom-4 inset-x-4 sm:left-auto sm:right-6 sm:bottom-6 sm:w-[360px] z-50 rounded-2xl border border-line-strong bg-surface-elevated p-4 shadow-[0_24px_60px_rgba(0,0,0,0.35)]"
      >
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Dismiss install prompt"
          className="absolute top-3 right-3 inline-flex h-7 w-7 items-center justify-center rounded-full text-ink-subtle hover:text-ink cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-3.5 pr-6">
          <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-line bg-black">
            <Image src="/logo-192.jpg" alt="Hariram Motors" width={48} height={48} className="h-full w-full object-cover" unoptimized />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-ink">Hariram Motors App</p>
            <p className="text-xs text-ink-muted">Faster browsing &amp; instant alerts.</p>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <button
            type="button"
            onClick={handleDismiss}
            className="flex-1 h-9 rounded-full border border-line text-xs font-medium text-ink-muted hover:text-ink cursor-pointer"
          >
            Not now
          </button>
          <button
            type="button"
            onClick={handleInstallClick}
            className="flex-1 h-9 rounded-full bg-champagne text-champagne-ink text-xs font-semibold hover:bg-champagne-hover cursor-pointer"
          >
            Install
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
