'use client';

import { useRef, useSyncExternalStore } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, MapPin, Phone, Clock, Mail } from 'lucide-react';
import {
  IconBrandFacebook,
  IconBrandInstagram,
  IconBrandYoutube,
} from '@tabler/icons-react';
import MagneticButton from './kinetic/MagneticButton';

export default function Footer() {
  const footerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });
  const wordY = useTransform(scrollYProgress, [0, 1], ['36%', '0%']);
  const wordOpacity = useTransform(scrollYProgress, [0, 0.85], [0.15, 1]);

  const isOpenNow = useSyncExternalStore(
    () => () => {},
    () => {
      try {
        const now = new Date();
        const ist = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
        const day = ist.getDay();
        const weekOfMonth = Math.ceil(ist.getDate() / 7);
        const isClosedSat = day === 6 && (weekOfMonth === 2 || weekOfMonth === 4);
        const minutes = ist.getHours() * 60 + ist.getMinutes();
        return !isClosedSat && minutes >= 9 * 60 + 30 && minutes <= 20 * 60;
      } catch {
        return null;
      }
    },
    () => null
  );

  return (
    <footer
      ref={footerRef}
      className="relative bg-surface-elevated text-ink-muted border-t border-line overflow-hidden"
    >
      <div
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-champagne/45 to-transparent"
        aria-hidden="true"
      />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pt-20 pb-8">
        {/* Monumental Statement Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 pb-16 border-b border-line">
          <div className="max-w-2xl space-y-5">
            {isOpenNow !== null && (
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-canvas px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isOpenNow ? 'bg-verified animate-atelier-pulse' : 'bg-ink-subtle'
                  }`}
                />
                {isOpenNow ? 'Showroom Open Now · Until 8:00 PM' : 'Opens 9:30 AM · Surat'}
              </span>
            )}
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.04em] leading-[1.01] text-ink">
              Let&apos;s hit the{' '}
              <span className="font-editorial italic font-normal text-champagne-gradient">
                road.
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <MagneticButton>
              <Link
                href="/catalog"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-champagne px-7 text-sm font-semibold text-champagne-ink hover:bg-champagne-hover transition-colors"
              >
                Explore Inventory
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </MagneticButton>
            <MagneticButton>
              <Link
                href="/sell-your-car"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-line-strong px-6 text-sm font-medium text-ink hover:border-champagne hover:text-champagne transition-colors"
              >
                Sell Your Car
              </Link>
            </MagneticButton>
          </div>
        </div>

        {/* Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 py-14">
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-block" aria-label="Hariram Motors">
              <div className="relative w-48 h-10">
                <Image
                  src="/without_background_logo.png"
                  alt="Hariram Motors"
                  fill
                  sizes="192px"
                  className="object-contain object-left brand-logo-mark"
                />
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-ink-muted max-w-sm">
              Certified pre-owned &amp; curated luxury cars in Surat. 100+ point inspected, transparently priced, and delivered with complete RTO documentation.
            </p>
            <div className="flex items-center gap-2.5">
              <a
                href="https://www.instagram.com/hariram_motors?igsh=MTljZmdmOXFvbHRncQ%3D%3D&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink-muted hover:border-champagne hover:text-champagne transition-colors"
              >
                <IconBrandInstagram size={18} stroke={1.6} />
              </a>
              <a
                href="https://www.facebook.com/share/192ndW3BAW/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink-muted hover:border-champagne hover:text-champagne transition-colors"
              >
                <IconBrandFacebook size={18} stroke={1.6} />
              </a>
              <a
                href="https://youtube.com/@harirammotors?si=QgG9YbGyDO2HbCGS"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink-muted hover:border-champagne hover:text-champagne transition-colors"
              >
                <IconBrandYoutube size={18} stroke={1.6} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle mb-5">
              Showroom
            </h3>
            <ul className="space-y-3 text-sm">
              {[
                { label: 'Home', href: '/' },
                { label: 'Inventory', href: '/catalog' },
                { label: 'About Us', href: '/about' },
                { label: 'Contact', href: '/contact' },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="hover:text-ink transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle mb-5">
              Services
            </h3>
            <ul className="space-y-3 text-sm">
              {[
                { label: 'Buy Certified', href: '/catalog' },
                { label: 'Sell in 29 Min', href: '/sell-your-car' },
                { label: 'Car Insurance', href: '/insurance' },
                { label: 'Extended Warranty', href: '/warranty' },
              ].map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="hover:text-ink transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle mb-5">
              Visit Us
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-champagne shrink-0 mt-0.5" />
                <a
                  href="https://maps.app.goo.gl/x78uQPe6dTPCW4uE6"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ink transition-colors leading-relaxed"
                >
                  Simada Canal, BRTS Rd, near Setubandh Hills, Surat 395006
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-champagne shrink-0" />
                <a href="tel:+919898558222" className="tabular-nums hover:text-ink transition-colors">
                  +91 98985 58222
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-champagne shrink-0" />
                <a href="mailto:hariramcars@gmail.com" className="hover:text-ink transition-colors">
                  hariramcars@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="h-4 w-4 text-champagne shrink-0 mt-0.5" />
                <span>
                  Mon – Sun: 9:30 AM – 8:00 PM
                  <br />
                  <span className="text-xs text-ink-subtle">2nd &amp; 4th Saturday Closed</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Monumental Curtain-Reveal Display Mark */}
        <div className="overflow-hidden border-t border-line pt-6 pb-4">
          <motion.p
            style={{ y: wordY, opacity: wordOpacity }}
            className="text-center font-bold uppercase tracking-[-0.045em] leading-[0.86] text-[clamp(2.8rem,11.2vw,10.5rem)] text-ink/[0.08] select-none whitespace-nowrap will-change-transform"
            aria-hidden="true"
          >
            HARIRAM MOTORS
          </motion.p>
        </div>

        {/* Copyright */}
        <div className="pt-4 pb-16 sm:pb-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ink-subtle font-mono">
          <p>© {new Date().getFullYear()} Hariram Motors. All rights reserved.</p>
          <p className="tracking-[0.14em] uppercase">Varachha · Surat · Gujarat</p>
        </div>
      </div>
    </footer>
  );
}
