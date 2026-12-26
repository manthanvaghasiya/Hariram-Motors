'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState, useEffect, useSyncExternalStore } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Sun,
  Moon,
  Menu,
  X,
  ArrowUpRight,
  Phone,
  MessageCircle,
  MapPin,
} from 'lucide-react';
import { useTheme } from '@/components/ThemeProvider';
import CommandSearch from './CommandSearch';
import { EASE_ATELIER } from '@/lib/animations';

const NAV_LINKS = [
  { name: 'Inventory', path: '/catalog' },
  { name: 'Sell Car', path: '/sell-your-car' },
  { name: 'Insurance', path: '/insurance' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const pathname = usePathname();
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCommandOpen, setIsCommandOpen] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();

  const isHomeHero = false;
  const useLightTextOnHero = false;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onEsc = (e) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onEsc);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onEsc);
    };
  }, [isMobileMenuOpen]);

  const toggleTheme = () => {
    setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? 'py-2.5 md:py-3'
            : isHomeHero
              ? 'py-4 md:py-5'
              : 'py-3 md:py-4'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <nav
            aria-label="Primary"
            className={`flex items-center justify-between gap-4 rounded-full px-4 sm:px-5 h-[58px] md:h-[62px] transition-all duration-500 ${
              scrolled
                ? 'atelier-glass shadow-[0_12px_40px_rgba(109,40,217,0.12)] dark:shadow-[0_12px_40px_rgba(0,0,0,0.5)]'
                : 'bg-canvas/95 backdrop-blur-xl border border-line'
            }`}
          >
            {/* Brand Wordmark */}
            <Link
              href="/"
              className="flex items-center gap-2 shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne rounded-full"
              aria-label="Hariram Motors — Home"
            >
              <div className="relative w-28 sm:w-36 h-8 md:h-9 transition-opacity duration-300 group-hover:opacity-85">
                <Image
                  src="/without_background_logo.png"
                  alt="Hariram Motors"
                  fill
                  priority
                  sizes="160px"
                  className={`object-contain object-left transition-all duration-300 ${
                    useLightTextOnHero ? 'filter-none' : 'brand-logo-mark'
                  }`}
                />
              </div>
              <span
                className={`hidden xl:inline-block h-3.5 w-px ${
                  useLightTextOnHero ? 'bg-white/20' : 'bg-line-strong'
                }`}
                aria-hidden="true"
              />
              <span
                className={`hidden xl:inline-block font-mono text-[10px] tracking-[0.18em] uppercase ${
                  useLightTextOnHero ? 'text-white/65' : 'text-ink-subtle'
                }`}
              >
                Surat
              </span>
            </Link>

            {/* Desktop Center Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) => {
                const isActive =
                  pathname === link.path || (link.path !== '/' && pathname.startsWith(link.path));
                return (
                  <Link
                    key={link.path}
                    href={link.path}
                    className={`relative px-4 py-2 text-[13px] font-medium tracking-[0.01em] rounded-full transition-colors duration-250 whitespace-nowrap ${
                      isActive
                        ? useLightTextOnHero
                          ? 'text-[#f4f1ea]'
                          : 'text-ink'
                        : useLightTextOnHero
                          ? 'text-white/70 hover:text-white'
                          : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    <span className="relative z-10">{link.name}</span>
                    {isActive && (
                      <motion.span
                        layoutId="atelier-nav-pill"
                        transition={{ duration: 0.35, ease: EASE_ATELIER }}
                        className={`absolute inset-0 rounded-full border ${
                          useLightTextOnHero
                            ? 'bg-white/12 border-white/20'
                            : 'bg-surface-subtle border-line-strong'
                        }`}
                      />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Action Cluster */}
            <div className="flex items-center gap-2 shrink-0">
              {/* Command Finder Trigger */}
              <button
                type="button"
                onClick={() => setIsCommandOpen(true)}
                aria-label="Search inventory (Command K)"
                className={`inline-flex items-center gap-2.5 h-10 px-3 sm:px-3.5 rounded-full border text-xs transition-all cursor-pointer ${
                  useLightTextOnHero
                    ? 'border-white/15 bg-white/8 text-white/80 hover:bg-white/16 hover:text-white'
                    : 'border-line bg-surface-subtle/70 text-ink-muted hover:border-line-strong hover:text-ink'
                }`}
              >
                <Search className="h-3.5 w-3.5 shrink-0" />
                <span className="hidden sm:inline font-medium">Search</span>
                <kbd
                  className={`hidden md:inline-flex items-center rounded-md px-1.5 py-0.5 font-mono text-[10px] border ${
                    useLightTextOnHero
                      ? 'border-white/15 text-white/60 bg-black/25'
                      : 'border-line text-ink-subtle bg-surface-elevated'
                  }`}
                >
                  ⌘K
                </kbd>
              </button>

              {/* Theme Toggle */}
              {mounted && (
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={resolvedTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-all cursor-pointer ${
                    useLightTextOnHero
                      ? 'border-white/15 bg-white/8 text-white/80 hover:bg-white/16 hover:text-white'
                      : 'border-line bg-surface-subtle/70 text-ink-muted hover:border-line-strong hover:text-ink'
                  }`}
                >
                  {resolvedTheme === 'dark' ? (
                    <Sun className="h-4 w-4" />
                  ) : (
                    <Moon className="h-4 w-4" />
                  )}
                </button>
              )}

              {/* Concierge WhatsApp CTA */}
              <a
                href="https://wa.me/919898558222"
                target="_blank"
                rel="noopener noreferrer"
                className={`hidden sm:inline-flex items-center gap-2 h-10 px-4 rounded-full text-xs font-semibold tracking-[0.01em] transition-all whitespace-nowrap ${
                  useLightTextOnHero
                    ? 'bg-[#7c3aed] text-white hover:bg-[#6d28d9]'
                    : 'bg-ink text-canvas hover:opacity-90'
                }`}
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Concierge</span>
              </a>

              {/* Mobile Menu Trigger */}
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-nav-drawer"
                className={`lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                  useLightTextOnHero
                    ? 'border-white/18 bg-white/10 text-white hover:bg-white/20'
                    : 'border-line bg-surface-subtle text-ink hover:border-line-strong'
                }`}
              >
                <Menu className="h-4 w-4" />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Command Search Palette */}
      <CommandSearch open={isCommandOpen} onOpenChange={setIsCommandOpen} />

      {/* Mobile Full-Height Atelier Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            className="fixed inset-0 z-50 lg:hidden flex justify-end"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-md"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: EASE_ATELIER }}
              className="relative z-10 flex h-full w-full max-w-[400px] flex-col bg-canvas border-l border-line px-6 pt-6 pb-8 overflow-y-auto"
            >
              {/* Top Row */}
              <div className="flex items-center justify-between pb-6 border-b border-line">
                <div className="relative w-36 h-8">
                  <Image
                    src="/without_background_logo.png"
                    alt="Hariram Motors"
                    fill
                    sizes="144px"
                    className="object-contain object-left brand-logo-mark"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink hover:border-line-strong cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Editorial Navigation Links */}
              <nav aria-label="Mobile" className="flex flex-col divide-y divide-line my-6">
                <Link
                  href="/"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="group flex items-center justify-between py-4"
                >
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono text-[11px] text-ink-subtle">00</span>
                    <span className={`text-2xl font-medium tracking-[-0.025em] ${pathname === '/' ? 'text-champagne' : 'text-ink'}`}>
                      Showroom
                    </span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-ink-subtle group-hover:text-champagne transition-colors" />
                </Link>
                {NAV_LINKS.map((link, idx) => {
                  const isActive =
                    pathname === link.path || (link.path !== '/' && pathname.startsWith(link.path));
                  return (
                    <Link
                      key={link.path}
                      href={link.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="group flex items-center justify-between py-4"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono text-[11px] text-ink-subtle">
                          0{idx + 1}
                        </span>
                        <span
                          className={`text-2xl font-medium tracking-[-0.025em] transition-colors ${
                            isActive ? 'text-champagne' : 'text-ink group-hover:text-champagne'
                          }`}
                        >
                          {link.name}
                        </span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-ink-subtle group-hover:text-champagne transition-colors" />
                    </Link>
                  );
                })}
              </nav>

              {/* Showroom Details & Direct Actions */}
              <div className="mt-auto space-y-5 pt-6 border-t border-line">
                <div className="flex items-start gap-2.5 text-xs text-ink-muted leading-relaxed">
                  <MapPin className="h-3.5 w-3.5 text-champagne shrink-0 mt-0.5" />
                  <span>
                    Simada Canal, BRTS Rd, near Setubandh Hills, Varachha, Surat 395006
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-2.5">
                  <a
                    href="https://wa.me/919898558222"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-12 items-center justify-center gap-2 rounded-full bg-champagne text-champagne-ink text-sm font-semibold"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Chat on WhatsApp
                  </a>
                  <a
                    href="tel:+919898558222"
                    className="flex h-12 items-center justify-center gap-2 rounded-full border border-line-strong text-ink text-sm font-medium"
                  >
                    <Phone className="h-4 w-4" />
                    +91 98985 58222
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
