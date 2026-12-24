'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, ShieldCheck, FileCheck2, Zap } from 'lucide-react';

const STACK_CARDS = [
  {
    index: '01',
    icon: ShieldCheck,
    eyebrow: 'Hariram Certified',
    title: '100-Point Inspection. Zero Surprises.',
    desc: 'Engine, chassis, paint depth, flood check, and genuine odometer verified before any car hits our floor. Optional 2-year Gold warranty included.',
    cta: 'Explore Warranty',
    href: '/warranty',
    image: '/IMG_7914.JPEG',
    surface: 'bg-[#6d28d9] text-white border-[#7c3aed]',
    eyebrowCls: 'text-[#e9d5ff]',
    descCls: 'text-white/80',
    btnCls: 'bg-white text-[#4c1d95] hover:bg-[#f3e8ff]',
    metrics: [
      { value: '100+', label: 'Checks' },
      { value: '2-Yr', label: 'Warranty' },
    ],
    metricCls: 'border-white/20 bg-white/10 text-white',
    topOffset: 'top-24 md:top-28',
  },
  {
    index: '02',
    icon: FileCheck2,
    eyebrow: 'Zero Paperwork Stress',
    title: 'Instant Loan & Full RC Transfer.',
    desc: 'Direct tie-ups with leading Indian banks for fast approvals, low down payments, insurance renewal, and complete RTO transfer under one roof.',
    cta: 'Get Insurance Quote',
    href: '/insurance',
    image: '/hero_bg_real.jpg',
    surface: 'bg-[#ffffff] text-[#120e1c] border-[#6d28d9]/20 dark:bg-[#151122] dark:text-[#f7f5fc] dark:border-white/15',
    eyebrowCls: 'text-[#6d28d9] dark:text-[#c4b5fd]',
    descCls: 'text-[#4e465f] dark:text-[#b2abc4]',
    btnCls: 'bg-[#6d28d9] text-white hover:bg-[#5b21b6]',
    metrics: [
      { value: '12+', label: 'Banks' },
      { value: '2-Hr', label: 'Approval' },
    ],
    metricCls: 'border-[#6d28d9]/18 bg-[#f5f2fc] text-[#120e1c] dark:border-white/15 dark:bg-white/[0.06] dark:text-white',
    topOffset: 'top-28 md:top-32',
  },
  {
    index: '03',
    icon: Zap,
    eyebrow: 'Instant Buyback · Surat',
    title: 'Sell Your Car in 29 Minutes.',
    desc: 'Free doorstep inspection anywhere in Surat, fair market valuation with zero commission, and same-day bank transfer with Aadhaar e-Sign RC.',
    cta: 'Get Free Valuation',
    href: '/sell-your-car',
    image: '/image.png',
    surface: 'bg-[#120b24] text-white border-white/15',
    eyebrowCls: 'text-[#c4b5fd]',
    descCls: 'text-white/75',
    btnCls: 'bg-[#7c3aed] text-white hover:bg-[#6d28d9]',
    metrics: [
      { value: '29 Min', label: 'Inspection' },
      { value: 'Same-Day', label: 'Payout' },
    ],
    metricCls: 'border-white/15 bg-white/[0.06] text-white',
    topOffset: 'top-32 md:top-36',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 md:py-28 bg-canvas">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl mb-14">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-champagne mb-3 flex items-center gap-2.5">
            <span className="h-px w-6 bg-champagne" aria-hidden="true" />
            04 · The Hariram Standard
          </p>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.04] text-ink">
            Built to make buying{' '}
            <span className="font-editorial italic font-normal text-champagne-gradient">
              effortless.
            </span>
          </h2>
        </div>

        {/* Reel 2 Sticky Full-Width Color-Block Stacking Cards */}
        <div className="space-y-8 pb-12">
          {STACK_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.index}
                className={`sticky ${card.topOffset} rounded-[2.25rem] border overflow-hidden shadow-[0_28px_70px_-20px_rgba(18,14,28,0.22)] ${card.surface}`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-7 sm:p-12 lg:p-14">
                  <div className="lg:col-span-6 space-y-6">
                    <div className="flex items-center gap-3">
                      <span className={`font-mono text-xs font-semibold uppercase tracking-[0.18em] ${card.eyebrowCls}`}>
                        {card.index} · {card.eyebrow}
                      </span>
                    </div>

                    <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.032em] leading-[1.05]">
                      {card.title}
                    </h3>

                    <p className={`text-sm sm:text-base leading-relaxed max-w-lg ${card.descCls}`}>
                      {card.desc}
                    </p>

                    <div className="flex flex-wrap gap-3">
                      {card.metrics.map((m) => (
                        <div
                          key={m.label}
                          className={`rounded-2xl border px-4 py-2.5 backdrop-blur-sm ${card.metricCls}`}
                        >
                          <p className="text-lg font-bold tracking-[-0.02em] leading-none tabular-nums">
                            {m.value}
                          </p>
                          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] opacity-75">
                            {m.label}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2">
                      <Link
                        href={card.href}
                        className={`inline-flex h-12 items-center gap-2 rounded-full px-7 text-sm font-semibold transition-colors ${card.btnCls}`}
                      >
                        <Icon className="h-4 w-4" />
                        <span>{card.cta}</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <div className="relative aspect-[16/10] w-full rounded-3xl overflow-hidden border border-white/15 shadow-2xl">
                      <Image
                        src={card.image}
                        alt={card.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
