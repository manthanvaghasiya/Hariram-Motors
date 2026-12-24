'use client';

import { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Star, Pause, Play, ShieldCheck } from 'lucide-react';
import MagneticButton from './kinetic/MagneticButton';
import { EASE_ATELIER } from '@/lib/animations';

function AnimatedNumber({ target, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          if (prefersReduced) { setCount(target); return; }
          const duration = 1400;
          const start = performance.now();
          const tick = (now) => {
            const p = Math.min(1, (now - start) / duration);
            setCount(Math.round((1 - Math.pow(1 - p, 3)) * target));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count.toLocaleString('en-IN')}
      <span className="text-[#a78bfa]">{suffix}</span>
    </span>
  );
}

const TICKER_ITEMS = [
  { name: 'Rahul D.', action: 'drove home a Hyundai Creta' },
  { name: 'Priya S.', action: 'sold her Swift in 29 minutes' },
  { name: 'Amit P.', action: 'upgraded to a Toyota Fortuner' },
  { name: 'Neha M.', action: 'found her first family car' },
  { name: 'Vikram T.', action: 'exchanged his Hyundai i20' },
  { name: 'Sneha K.', action: 'picked up a Honda City' },
];

export default function AboutHero() {
  const [tickerPaused, setTickerPaused] = useState(false);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.0, 1.09]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-10%']);

  return (
    <section
      ref={ref}
      className="relative w-full min-h-[96svh] flex flex-col justify-between bg-[#08080a] text-[#f4f1ea] overflow-hidden pt-28 md:pt-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(50% 45% at 75% 20%, rgba(124,58,237,0.22), transparent 65%), radial-gradient(45% 40% at 15% 80%, rgba(167,139,250,0.14), transparent 65%)',
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto w-full px-4 sm:px-6 lg:px-10 py-10 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          <motion.div style={{ y: textY }} className="lg:col-span-6 space-y-7 will-change-transform">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_ATELIER }}
              className="inline-flex items-center gap-2 rounded-full border border-[#a78bfa]/35 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#c4b5fd]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#a78bfa] animate-atelier-pulse" />
              Established 2020 · Varachha, Surat
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.08, ease: EASE_ATELIER }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[72px] font-semibold tracking-[-0.038em] leading-[1.01]"
            >
              We don&apos;t just sell cars. We build{' '}
              <span className="font-editorial italic font-normal text-[#c4b5fd]">
                trust.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.18, ease: EASE_ATELIER }}
              className="text-[15px] sm:text-[17px] leading-relaxed text-[#f4f1ea]/72 max-w-lg"
            >
              Over 3,600 families across Surat have trusted Hariram Motors with one of their most important purchases — guided by honest pricing, thorough inspections, and human warmth.
            </motion.p>

            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/12 max-w-lg">
              <div>
                <div className="text-2xl sm:text-3xl font-semibold leading-none">
                  <AnimatedNumber target={3600} suffix="+" />
                </div>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-white/55">
                  Happy Families
                </p>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-semibold leading-none">
                  <AnimatedNumber target={150} suffix="+" />
                </div>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-white/55">
                  In Stock
                </p>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-semibold leading-none">
                  <AnimatedNumber target={10} suffix="+" />
                </div>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-white/55">
                  Years Exp.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <MagneticButton>
                <a
                  href="#our-story"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-[#7c3aed] px-6 text-sm font-semibold text-white hover:bg-[#6d28d9] transition-colors"
                >
                  Explore Our Story
                  <ArrowDown className="h-4 w-4" />
                </a>
              </MagneticButton>
              <MagneticButton>
                <Link
                  href="/catalog"
                  className="inline-flex h-12 items-center gap-2 rounded-full border border-white/20 px-6 text-sm font-medium text-[#f4f1ea] hover:border-[#a78bfa]/70 hover:text-[#c4b5fd] transition-colors"
                >
                  View Collection
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </MagneticButton>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: EASE_ATELIER }}
            className="lg:col-span-6"
          >
            <div className="relative rounded-3xl overflow-hidden border border-white/12 bg-[#111116] aspect-[4/3]">
              <motion.div style={{ y: imgY, scale: imgScale }} className="absolute inset-0 will-change-transform">
                <Image
                  src="/hero_bg_real.jpg"
                  alt="Hariram Motors physical showroom exterior in Surat"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#c4b5fd] mb-1">
                    Flagship Showroom
                  </p>
                  <p className="text-lg font-semibold text-[#f4f1ea]">
                    Simada Canal · Varachha, Surat
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/55 backdrop-blur-md px-3 py-1.5 text-xs font-medium text-[#f4f1ea] tabular-nums">
                    <Star className="h-3.5 w-3.5 fill-[#a78bfa] text-[#a78bfa]" />
                    4.3 Google
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/55 backdrop-blur-md px-3 py-1.5 text-xs font-medium text-[#f4f1ea]">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#34d399]" />
                    Verified
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Pauseable Social Proof Strip */}
      <div className="relative z-10 border-t border-white/10 bg-white/[0.02] flex items-center">
        <button
          type="button"
          onClick={() => setTickerPaused((p) => !p)}
          aria-label={tickerPaused ? 'Resume customer marquee' : 'Pause customer marquee'}
          className="relative z-20 shrink-0 inline-flex h-12 w-12 items-center justify-center border-r border-white/10 bg-[#08080a] text-white/65 hover:text-[#c4b5fd] transition-colors cursor-pointer"
        >
          {tickerPaused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
        </button>

        <div className="group/marquee relative flex-1 overflow-hidden py-3.5">
          <div
            data-paused={tickerPaused ? 'true' : 'false'}
            className="animate-atelier-marquee flex whitespace-nowrap w-max"
          >
            {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
              <span key={i} className="inline-flex items-center text-xs text-white/60">
                <span className="mx-5 h-1 w-1 rounded-full bg-[#a78bfa]" aria-hidden="true" />
                <strong className="font-medium text-[#f4f1ea] mr-1.5">{item.name}</strong>
                {item.action}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
