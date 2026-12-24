'use client';

import { useState, useMemo, useRef, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Flag, Trophy, RotateCcw, ArrowUpRight, Zap, ArrowLeftRight } from 'lucide-react';
import { IconBrandWhatsapp } from '@tabler/icons-react';
import {
  formatPrice,
  formatKms,
  extractImageUrl,
  getOptimizedImage,
  getCarInquiryLink,
} from '@/lib/utils';

// Compute fair comparative performance & value index from real car attributes
function computeStats(car) {
  const yr = Number(car.registerYear || car.year || 2020);
  const kms = Number(car.kms || 35000);
  const price = Number(car.price || 800000);
  const body = (car.bodyType || '').toLowerCase();
  const fuel = (car.fuelType || '').toLowerCase();

  let perf = 60;
  if (/suv/.test(body)) perf += 14;
  if (/sedan/.test(body)) perf += 12;
  if (/diesel/.test(fuel)) perf += 8;
  if (/turbo|auto|dct|cvt/.test((car.transmission || '').toLowerCase())) perf += 7;
  if (price >= 2000000) perf += 12;
  else if (price >= 1200000) perf += 6;

  // Freshness factor (newer + lower km wins!)
  const yearPct = Math.max(15, Math.min(100, Math.round(((yr - 2012) / 14) * 100)));
  const kmPct = Math.max(12, Math.min(100, Math.round(100 - Math.min(kms, 120000) / 1300)));
  const freshness = Math.max(0, (yr - 2015) * 4) + Math.max(0, (80000 - kms) / 3500);
  const score = Math.min(99, Math.round(perf + freshness * 0.45));

  // Race finish duration in seconds (lower = faster!)
  const duration = Math.max(1.55, Math.min(3.1, 3.05 - (score - 55) * 0.032));
  return { score, duration, yearPct, kmPct };
}

export default function CompareRaceSection({ cars = [] }) {
  const selectableCars = useMemo(() => cars.slice(0, 16), [cars]);
  const [carAId, setCarAId] = useState(selectableCars[0]?._id || '');
  const [carBId, setCarBId] = useState(selectableCars[1]?._id || selectableCars[0]?._id || '');

  // raceState: 'idle' | 'countdown' | 'racing' | 'finished'
  const [raceState, setRaceState] = useState('idle');
  const [lightStep, setLightStep] = useState(0); // 0=off, 1=red, 2=amber, 3=green
  const timersRef = useRef([]);

  const carA = selectableCars.find((c) => c._id === carAId) || selectableCars[0];
  const carB = selectableCars.find((c) => c._id === carBId) || selectableCars[1] || selectableCars[0];

  const statsA = useMemo(() => (carA ? computeStats(carA) : { score: 80, duration: 2.2 }), [carA]);
  const statsB = useMemo(() => (carB ? computeStats(carB) : { score: 75, duration: 2.5 }), [carB]);

  const winner =
    raceState === 'finished'
      ? statsA.duration <= statsB.duration
        ? 'A'
        : 'B'
      : null;

  const clearTimers = () => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const resetRace = () => {
    clearTimers();
    setRaceState('idle');
    setLightStep(0);
  };

  const startRace = () => {
    clearTimers();
    setRaceState('countdown');
    setLightStep(1);

    timersRef.current.push(setTimeout(() => setLightStep(2), 450));
    timersRef.current.push(
      setTimeout(() => {
        setLightStep(3);
        setRaceState('racing');
      }, 920)
    );
    const finishMs = Math.max(statsA.duration, statsB.duration) * 1000 + 180;
    timersRef.current.push(
      setTimeout(() => {
        setRaceState('finished');
      }, 920 + finishMs)
    );
  };

  const swapCars = () => {
    setCarAId(carBId);
    setCarBId(carAId);
    resetRace();
  };

  if (!carA || !carB) return null;

  const imgUrlOf = (car) => {
    const raw = car?.images?.[0] ? extractImageUrl(car.images[0]) : '/IMG_7914.JPEG';
    return raw.startsWith('/') ? raw : getOptimizedImage(raw, 400, 78);
  };

  const winnerCar = winner === 'A' ? carA : winner === 'B' ? carB : null;

  return (
    <section
      id="compare-race"
      className="relative py-24 md:py-32 bg-[#090713] text-[#f7f5fc] overflow-hidden"
    >
      {/* Dramatic purple atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(50% 45% at 50% 0%, rgba(124,58,237,0.28), transparent 65%), radial-gradient(45% 40% at 85% 90%, rgba(167,139,250,0.14), transparent 65%)',
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* CarVault Headline */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#c4b5fd] mb-3 flex items-center gap-2.5">
              <span className="h-px w-6 bg-[#a78bfa]" aria-hidden="true" />
              02 · Drag Strip
            </p>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-[-0.04em] leading-[1.02]">
              Pick two.{' '}
              <span className="font-editorial italic font-normal text-[#c4b5fd]">
                Settle it.
              </span>
            </h2>
          </div>

          <p className="text-sm sm:text-[15px] text-white/65 max-w-sm leading-relaxed">
            Compare any two Hariram Motors vehicles head-to-head based on spec score, model freshness, and kilometers driven.
          </p>
        </div>

        {/* Selector Controls + Starting Tree Lights */}
        <div className="rounded-3xl border border-white/12 bg-white/[0.03] backdrop-blur-xl p-5 sm:p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            {/* Lane A Picker */}
            <div className="md:col-span-4 space-y-2">
              <label htmlFor="race-car-a" className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#c4b5fd]">
                Lane 01 · Contender A
              </label>
              <select
                id="race-car-a"
                value={carAId}
                onChange={(e) => {
                  setCarAId(e.target.value);
                  resetRace();
                }}
                className="h-12 w-full rounded-xl border border-white/15 bg-[#120e22] px-4 text-sm font-semibold text-white outline-none focus:border-[#a78bfa] cursor-pointer"
              >
                {selectableCars.map((c) => (
                  <option key={c._id} value={c._id} className="bg-[#120e22]">
                    {c.make} {c.model} ({c.registerYear || c.year})
                  </option>
                ))}
              </select>
            </div>

            {/* Swap Button */}
            <div className="md:col-span-1 flex justify-center">
              <button
                type="button"
                onClick={swapCars}
                aria-label="Swap Lane 01 and Lane 02 cars"
                title="Swap contenders"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-[#c4b5fd] hover:bg-[#7c3aed] hover:text-white hover:border-[#7c3aed] transition-colors cursor-pointer"
              >
                <ArrowLeftRight className="h-4 w-4" />
              </button>
            </div>

            {/* Lane B Picker */}
            <div className="md:col-span-4 space-y-2">
              <label htmlFor="race-car-b" className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#a78bfa]">
                Lane 02 · Contender B
              </label>
              <select
                id="race-car-b"
                value={carBId}
                onChange={(e) => {
                  setCarBId(e.target.value);
                  resetRace();
                }}
                className="h-12 w-full rounded-xl border border-white/15 bg-[#120e22] px-4 text-sm font-semibold text-white outline-none focus:border-[#a78bfa] cursor-pointer"
              >
                {selectableCars.map((c) => (
                  <option key={c._id} value={c._id} className="bg-[#120e22]">
                    {c.make} {c.model} ({c.registerYear || c.year})
                  </option>
                ))}
              </select>
            </div>

            {/* Lights + Race Trigger */}
            <div className="md:col-span-3 flex items-center gap-2.5">
              {/* 3 Starting-Tree Lights */}
              <div
                aria-label="Starting lights"
                className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/12 bg-black/50 px-3.5 shrink-0"
              >
                <span
                  className={`h-3 w-3 rounded-full transition-all duration-200 ${
                    lightStep >= 1 && lightStep < 3
                      ? 'bg-red-500 shadow-[0_0_12px_#ef4444]'
                      : 'bg-white/15'
                  }`}
                />
                <span
                  className={`h-3 w-3 rounded-full transition-all duration-200 ${
                    lightStep === 2
                      ? 'bg-amber-400 shadow-[0_0_12px_#fbbf24]'
                      : 'bg-white/15'
                  }`}
                />
                <span
                  className={`h-3 w-3 rounded-full transition-all duration-200 ${
                    lightStep >= 3
                      ? 'bg-emerald-400 shadow-[0_0_14px_#34d399]'
                      : 'bg-white/15'
                  }`}
                />
              </div>

              <button
                type="button"
                onClick={raceState === 'finished' || raceState === 'racing' ? resetRace : startRace}
                className="flex-1 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-sm font-semibold transition-colors cursor-pointer shadow-[0_10px_28px_rgba(124,58,237,0.45)]"
              >
                {raceState === 'racing' || raceState === 'finished' ? (
                  <>
                    <RotateCcw className="h-4 w-4" />
                    Reset
                  </>
                ) : raceState === 'countdown' ? (
                  <span>Get Ready...</span>
                ) : (
                  <>
                    <Zap className="h-4 w-4" />
                    Race
                  </>
                )}
              </button>
            </div>
          </div>

          {/* TWO HORIZONTAL DRAG-STRIP LANES */}
          <div className="space-y-4">
            {[
              { lane: '01', car: carA, stats: statsA, side: 'A', tint: 'from-[#7c3aed] to-[#a78bfa]' },
              { lane: '02', car: carB, stats: statsB, side: 'B', tint: 'from-[#6d28d9] to-[#c4b5fd]' },
            ].map(({ lane, car, stats, side, tint }) => {
              const isRacing = raceState === 'racing' || raceState === 'finished';
              const isWinner = winner === side;

              return (
                <div
                  key={lane}
                  className={`relative rounded-2xl border p-4 sm:p-5 overflow-hidden transition-colors ${
                    isWinner
                      ? 'border-[#a78bfa] bg-[#7c3aed]/15'
                      : 'border-white/10 bg-[#0d0a1a]'
                  }`}
                >
                  {/* Checkered Finish Line */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute right-14 sm:right-16 inset-y-0 w-3 opacity-60"
                    style={{
                      backgroundImage:
                        'repeating-linear-gradient(0deg, #ffffff 0 8px, #090713 8px 16px)',
                    }}
                  />

                  <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-[0.14em] mb-3 pr-20">
                    <span className="text-white/60 truncate">
                      Lane {lane} · <strong className="text-white">{car.make} {car.model}</strong>
                    </span>
                    <span className="text-[#c4b5fd] tabular-nums shrink-0">
                      Index {stats.score}/100
                    </span>
                  </div>

                  {/* Track */}
                  <div className="relative h-16 sm:h-18 flex items-center overflow-hidden">
                    <div className="absolute inset-x-0 right-16 top-1/2 -translate-y-1/2 border-b border-dashed border-white/15" />

                    <motion.div
                      initial={false}
                      animate={{
                        left: isRacing ? 'calc(100% - 168px)' : '0%',
                      }}
                      transition={{
                        duration: isRacing ? stats.duration : 0.35,
                        ease: [0.22, 0.85, 0.32, 1],
                      }}
                      className="absolute top-1/2 -translate-y-1/2 z-10 flex items-center gap-2"
                    >
                      {/* Glowing headlight beam */}
                      <span
                        aria-hidden="true"
                        className={`hidden sm:block absolute -right-12 top-1/2 -translate-y-1/2 h-8 w-16 bg-gradient-to-r ${tint} opacity-0 blur-md rounded-full transition-opacity ${
                          isRacing ? 'opacity-65' : ''
                        }`}
                      />
                      <div className="relative h-12 w-20 sm:h-14 sm:w-24 rounded-xl overflow-hidden border border-white/25 bg-black shadow-lg">
                        <Image
                          src={imgUrlOf(car)}
                          alt={`${car.make} ${car.model}`}
                          fill
                          unoptimized={!imgUrlOf(car).startsWith('/')}
                          sizes="96px"
                          className="object-cover object-[50%_88%]"
                        />
                      </div>
                    </motion.div>

                    {/* Flag icon at finish */}
                    <Flag
                      className={`absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 ${
                        isWinner ? 'text-[#c4b5fd]' : 'text-white/30'
                      }`}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Winner Banner */}
          <AnimatePresence>
            {winnerCar && (
              <motion.div
                initial={{ opacity: 0, y: 14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#a78bfa]/50 bg-[#7c3aed]/20 px-5 py-4"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#7c3aed] text-white shrink-0">
                    <Trophy className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#c4b5fd]">
                      Overall Winner
                    </p>
                    <p className="text-base sm:text-lg font-bold text-white">
                      {winnerCar.make} {winnerCar.model} ({winnerCar.registerYear || winnerCar.year})
                    </p>
                  </div>
                </div>
                <a
                  href={getCarInquiryLink(winnerCar, process.env.NEXT_PUBLIC_WHATSAPP || '+919898558222')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 text-xs sm:text-sm font-semibold text-[#051b0c] hover:bg-[#1ebe5b] transition-colors shrink-0"
                >
                  <IconBrandWhatsapp size={18} stroke={2} />
                  Book Test Drive
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Side-by-Side Comparison Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {[
              { car: carA, stats: statsA, tag: 'Contender A', isWin: winner === 'A' },
              { car: carB, stats: statsB, tag: 'Contender B', isWin: winner === 'B' },
            ].map(({ car, stats, tag, isWin }) => (
              <div
                key={tag}
                className={`rounded-2xl border p-5 space-y-4 transition-colors ${
                  isWin ? 'border-[#a78bfa] bg-[#7c3aed]/12' : 'border-white/10 bg-white/[0.02]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#c4b5fd]">
                      {tag} {isWin ? '· WINNER' : ''}
                    </p>
                    <h3 className="text-lg font-bold text-white">
                      {car.make} {car.model}
                    </h3>
                  </div>
                  <span className="text-lg font-bold text-[#c4b5fd] tabular-nums">
                    {formatPrice(car.price)}
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-2 pt-3 border-t border-white/10 text-xs">
                  <div>
                    <p className="text-[10px] text-white/45 font-mono uppercase">Year</p>
                    <p className="font-semibold text-white tabular-nums mt-0.5">
                      {car.registerYear || car.year || 'N/A'}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-white/45 font-mono uppercase">KMs</p>
                    <p className="font-semibold text-white tabular-nums mt-0.5 truncate">
                      {car.kms ? formatKms(car.kms).replace(' km', '') : 'N/A'}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-white/45 font-mono uppercase">Fuel</p>
                    <p className="font-semibold text-white truncate mt-0.5">
                      {car.fuelType || 'N/A'}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-white/45 font-mono uppercase">Score</p>
                    <p className="font-semibold text-[#c4b5fd] tabular-nums mt-0.5">
                      {stats.score}/100
                    </p>
                  </div>
                </div>

                {/* Live Comparative Metric Bars */}
                <div className="space-y-2.5 pt-3 border-t border-white/10">
                  {[
                    { label: 'Performance Index', val: stats.score },
                    { label: 'Model Freshness', val: stats.yearPct },
                    { label: 'Odometer Efficiency', val: stats.kmPct },
                  ].map((bar) => (
                    <div key={bar.label} className="space-y-1">
                      <div className="flex justify-between font-mono text-[10px] uppercase tracking-[0.1em] text-white/55">
                        <span>{bar.label}</span>
                        <span className="tabular-nums text-white/80">{bar.val}%</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                        <motion.div
                          initial={false}
                          animate={{ width: `${bar.val}%` }}
                          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                          className={`h-full rounded-full ${
                            isWin
                              ? 'bg-gradient-to-r from-[#7c3aed] to-[#c4b5fd]'
                              : 'bg-[#7c3aed]/65'
                          }`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
