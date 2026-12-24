'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Clock, ShieldCheck, Banknote } from 'lucide-react';
import MagneticButton from './kinetic/MagneticButton';

const BODY_TYPES = ['Hatchback', 'Sedan', 'SUV', 'MUV'];
const YEARS = ['2024', '2023', '2022', '2021', '2020', '2019 & older'];

const STEPS = [
  { step: '01', icon: Clock, title: 'Share Details', time: '60 sec', desc: 'Send model, year & photos online.' },
  { step: '02', icon: ShieldCheck, title: 'Doorstep Check', time: 'Free', desc: 'Fair on-spot inspection across Surat.' },
  { step: '03', icon: Banknote, title: 'Bank Payout', time: '29 min', desc: 'Instant transfer + digital RTO NOC.' },
];

export default function SellYourCarCtaBanner() {
  const router = useRouter();
  const [bodyType, setBodyType] = useState('SUV');
  const [year, setYear] = useState('2021');
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'center 0.45'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const handleStartValuation = () => {
    const params = new URLSearchParams();
    if (bodyType) params.set('bodyType', bodyType);
    if (year) params.set('year', year.replace(/\D+/g, ''));
    router.push(`/sell-your-car?${params.toString()}`);
  };

  return (
    <section ref={ref} className="py-20 md:py-28 bg-canvas">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-[2.25rem] border border-white/12 bg-[#0c0c10] text-[#f4f1ea] p-7 sm:p-12 lg:p-16">
          {/* Ambient warm glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(50% 70% at 100% 0%, rgba(124,58,237,0.22), transparent 65%), radial-gradient(45% 65% at 0% 100%, rgba(167,139,250,0.16), transparent 65%)',
            }}
          />

          <div className="relative z-10 space-y-12">
            {/* Top Split: Headline + Interactive Quick Configurator */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#c4b5fd]">
                  05 · Instant Buyback Studio
                </p>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.032em] leading-[1.05]">
                  Sell your car &amp; get paid in{' '}
                  <span className="font-editorial italic font-normal text-[#c4b5fd]">
                    29 minutes.
                  </span>
                </h2>
                <p className="text-sm sm:text-[15px] leading-relaxed text-[#f4f1ea]/70 max-w-lg">
                  Select your vehicle type below to launch a zero-brokerage valuation request pre-filled for our Surat specialists.
                </p>
              </div>

              {/* Interactive Teaser Card */}
              <div className="lg:col-span-6 rounded-3xl border border-white/12 bg-white/[0.04] backdrop-blur-md p-6 sm:p-8 space-y-6">
                <div className="space-y-3">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/55">
                    01 · Vehicle Body Type
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {BODY_TYPES.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setBodyType(type)}
                        aria-pressed={bodyType === type}
                        className={`h-10 px-4 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                          bodyType === type
                            ? 'bg-[#7c3aed] text-white border-[#a78bfa] font-semibold'
                            : 'border-white/15 bg-black/25 text-white/75 hover:border-white/35'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/55">
                    02 · Registration Year
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {YEARS.map((yr) => (
                      <button
                        key={yr}
                        type="button"
                        onClick={() => setYear(yr)}
                        aria-pressed={year === yr}
                        className={`h-9 px-3.5 rounded-full font-mono text-[11px] border transition-colors cursor-pointer tabular-nums ${
                          year === yr
                            ? 'bg-[#f4f1ea] text-[#0b0b0e] border-[#f4f1ea] font-semibold'
                            : 'border-white/15 bg-black/25 text-white/70 hover:border-white/35'
                        }`}
                      >
                        {yr}
                      </button>
                    ))}
                  </div>
                </div>

                <MagneticButton className="w-full">
                  <button
                    type="button"
                    onClick={handleStartValuation}
                    data-cursor="QUOTE"
                    className="flex h-13 w-full items-center justify-center gap-2 rounded-full bg-[#7c3aed] text-white text-sm font-semibold hover:bg-[#6d28d9] transition-colors cursor-pointer shadow-[0_10px_28px_rgba(124,58,237,0.4)]"
                  >
                    <span>
                      Get Instant Offer · {year} {bodyType}
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </MagneticButton>
              </div>
            </div>

            {/* Scroll-Drawn Horizontal Timeline */}
            <div className="relative pt-6">
              <div className="hidden md:block absolute top-[44px] left-0 right-0 h-px bg-white/12" aria-hidden="true" />
              <motion.div
                style={{ scaleX: lineScale }}
                aria-hidden="true"
                className="hidden md:block absolute top-[44px] left-0 right-0 h-[1.5px] bg-[#a78bfa] origin-left"
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 relative z-10">
                {STEPS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.step} className="space-y-4">
                      <div className="flex items-center gap-3">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#a78bfa]/50 bg-[#0c0c10] text-[#c4b5fd]">
                          <Icon className="h-4 w-4" strokeWidth={1.7} />
                        </span>
                        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#c4b5fd]">
                          Step {item.step} · {item.time}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-[#f4f1ea]">{item.title}</h3>
                        <p className="text-sm text-[#f4f1ea]/65 mt-1">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
