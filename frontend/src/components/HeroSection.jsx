'use client';

import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import Link from 'next/link';
import {
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Heart,
  Calculator,
  Star,
  Pause,
  Play,
  Fuel,
  Gauge,
  Calendar,
} from 'lucide-react';
import { IconBrandWhatsapp } from '@tabler/icons-react';
import { toast } from 'sonner';
import { HERO_SHOWROOM_ITEMS, START_INDEX, estimateMonthlyEmi } from '@/data/heroShowroom';
import { formatPrice, formatKms, getWhatsAppLink } from '@/lib/utils';
import './AeroHero.css';

export default function HeroSection({ cars = [] }) {
  // Merge live MongoDB prices/slugs/kms into our 12 transparent studio-cutout cars
  const items = useMemo(() => {
    const byId = new Map(cars.filter(Boolean).map((c) => [c._id, c]));
    return HERO_SHOWROOM_ITEMS.map((item) => {
      const live = byId.get(item._id);
      if (!live) return item;
      return {
        ...item,
        slug: live.slug || item.slug,
        price: live.price || item.price,
        year: live.registerYear || live.year || item.year,
        fuelType: live.fuelType || item.fuelType,
        transmission: live.transmission || item.transmission,
        kms: live.kms || item.kms,
      };
    });
  }, [cars]);

  // Refs for 60fps WAAPI & scroll-linked depth animation
  const stageRef = useRef(null);
  const wordmarkRef = useRef(null);
  const turntableRef = useRef(null);
  const shadowWideRef = useRef(null);
  const shadowTightRef = useRef(null);
  const lightSweepRef = useRef(null);
  const carLayerRefs = useRef([]);

  const indexRef = useRef(START_INDEX);
  const busyRef = useRef(false);
  const queuedRef = useRef(null);
  const swapTokenRef = useRef(0);
  const goToRef = useRef(null);
  const reducedRef = useRef(false);
  const pointerRef = useRef({ tx: 0, mx: 0 });
  const scrollRef = useRef({ p: 0 });
  const touchStartRef = useRef(null);

  const [activeIdx, setActiveIdx] = useState(START_INDEX);
  const [isPaused, setIsPaused] = useState(false);
  const [wishlist, setWishlist] = useState([]);

  // Hydrate saved wishlist safely after mount
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        const saved = JSON.parse(localStorage.getItem('hariram_wishlist') || '[]');
        if (Array.isArray(saved) && saved.length > 0) setWishlist(saved);
      } catch {}
    });
    return () => cancelAnimationFrame(id);
  }, []);

  // Build giant split model wordmark letters inside overflow masks
  const buildWordmark = useCallback((words, hiddenDown = false) => {
    const wm = wordmarkRef.current;
    if (!wm) return [];
    wm.innerHTML = '';
    const chars = [];
    words.forEach((word, wi) => {
      if (wi > 0) {
        const gap = document.createElement('span');
        gap.className = 'hm-wGap';
        wm.appendChild(gap);
      }
      const mask = document.createElement('span');
      mask.className = 'hm-wMask';
      [...word].forEach((ch) => {
        const span = document.createElement('span');
        span.className = 'hm-ch';
        span.textContent = ch;
        if (hiddenDown) span.style.transform = 'translateY(105%)';
        mask.appendChild(span);
        chars.push(span);
      });
      wm.appendChild(mask);
    });
    return chars;
  }, []);

  // Diagonal 3D showroom transition: LEFT BACKGROUND → CENTER → RIGHT FRONTSIDE
  const goTo = useCallback(
    (nextIdx, { direction = 1, fromUser = false } = {}) => {
      const len = items.length;
      if (len === 0) return;
      const target = ((nextIdx % len) + len) % len;
      if (target === indexRef.current && !busyRef.current) return;

      if (busyRef.current) {
        queuedRef.current = { target, direction };
        return;
      }

      const prevIdx = indexRef.current;
      const nextItem = items[target];
      const instant = reducedRef.current;

      busyRef.current = true;
      indexRef.current = target;
      setActiveIdx(target);
      if (fromUser) {
        // Keep auto-scroll running after a quick manual peek — just resets the 4s timer via activeIdx!
      }

      const oldLayer = carLayerRefs.current[prevIdx];
      const newLayer = carLayerRefs.current[target];

      if (instant) {
        if (oldLayer) oldLayer.style.opacity = '0';
        if (newLayer) {
          newLayer.style.opacity = '1';
          newLayer.style.transform = 'none';
        }
        buildWordmark(nextItem.words, false);
        busyRef.current = false;
        return;
      }

      if (direction >= 0) {
        // Cinematic ramp-walk choreography (sequential — zero overlap):
        // 1. Present car drives slowly forward to the RIGHT frontside and clears stage
        if (oldLayer) {
          oldLayer.getAnimations().forEach((a) => a.cancel());
          oldLayer.animate(
            [
              { transform: 'translate3d(0%, 0%, 0px) scale(1)', opacity: 1 },
              { transform: 'translate3d(18%, 3%, 40px) scale(1.06)', opacity: 0.92, offset: 0.45 },
              { transform: 'translate3d(48%, 9%, 130px) scale(1.16)', opacity: 0 },
            ],
            { duration: 950, easing: 'cubic-bezier(0.42, 0, 0.72, 0.45)', fill: 'forwards' }
          );
        }

        // 2. After the present car clears stage, next car glides slowly from LEFT background to center
        if (newLayer) {
          newLayer.getAnimations().forEach((a) => a.cancel());
          newLayer.animate(
            [
              { transform: 'translate3d(-44%, -11%, -280px) scale(0.58)', opacity: 0 },
              { transform: 'translate3d(-22%, -5%, -130px) scale(0.78)', opacity: 0.78, offset: 0.38 },
              { transform: 'translate3d(-4%, -1%, -20px) scale(0.96)', opacity: 1, offset: 0.78 },
              { transform: 'translate3d(0%, 0%, 0px) scale(1)', opacity: 1 },
            ],
            { duration: 1450, delay: 980, easing: 'cubic-bezier(0.18, 0.88, 0.28, 1)', fill: 'forwards' }
          );
        }
      } else {
        // Reverse ramp-walk (Prev): graceful slow exit to left-back, then previous enters from right-front
        if (oldLayer) {
          oldLayer.getAnimations().forEach((a) => a.cancel());
          oldLayer.animate(
            [
              { transform: 'translate3d(0%, 0%, 0px) scale(1)', opacity: 1 },
              { transform: 'translate3d(-44%, -11%, -260px) scale(0.58)', opacity: 0 },
            ],
            { duration: 900, easing: 'cubic-bezier(0.42, 0, 0.72, 0.45)', fill: 'forwards' }
          );
        }
        if (newLayer) {
          newLayer.getAnimations().forEach((a) => a.cancel());
          newLayer.animate(
            [
              { transform: 'translate3d(46%, 8%, 120px) scale(1.16)', opacity: 0 },
              { transform: 'translate3d(12%, 2%, 30px) scale(1.04)', opacity: 0.92, offset: 0.55 },
              { transform: 'translate3d(0%, 0%, 0px) scale(1)', opacity: 1 },
            ],
            { duration: 1380, delay: 920, easing: 'cubic-bezier(0.18, 0.88, 0.28, 1)', fill: 'forwards' }
          );
        }
      }

      // Grounded shadow fades gracefully as stage clears, then re-forms slowly under arriving car
      shadowWideRef.current?.animate(
        [
          { transform: 'translateX(-50%) scale(1, 1)', opacity: 1 },
          { transform: 'translateX(-40%) scale(1.12, 0.95)', opacity: 0.14, offset: 0.36 },
          { transform: 'translateX(-60%) scale(0.62, 0.68)', opacity: 0.18, offset: 0.50 },
          { transform: 'translateX(-50%) scale(1, 1)', opacity: 1 },
        ],
        { duration: 2350, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
      );
      shadowTightRef.current?.animate(
        [
          { transform: 'translateX(-50%) scale(1, 1)', opacity: 1 },
          { transform: 'translateX(-40%) scale(0.9, 0.8)', opacity: 0.08, offset: 0.36 },
          { transform: 'translateX(-60%) scale(0.55, 0.6)', opacity: 0.10, offset: 0.50 },
          { transform: 'translateX(-50%) scale(1, 1)', opacity: 1 },
        ],
        { duration: 2350, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
      );

      // Slow diagonal studio light-bar sweep heralding the next car arriving onto the ramp
      lightSweepRef.current?.animate(
        [
          { transform: 'translateX(-65%)', opacity: 0 },
          { transform: 'translateX(0%)', opacity: 0.92, offset: 0.5 },
          { transform: 'translateX(65%)', opacity: 0 },
        ],
        { duration: 1500, delay: 900, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
      );

      // Per-letter masked wordmark swap synced cleanly with the ramp-walk reveal
      const myToken = ++swapTokenRef.current;
      const oldChars = Array.from(wordmarkRef.current?.querySelectorAll('.hm-ch') || []);
      oldChars.forEach((ch, k) => {
        ch.animate(
          [{ transform: 'translateY(0%)' }, { transform: 'translateY(105%)' }],
          { duration: 480, delay: k * 24, easing: 'cubic-bezier(0.5, 0, 0.75, 0)', fill: 'forwards' }
        );
      });

      setTimeout(() => {
        if (swapTokenRef.current !== myToken) return;
        const newChars = buildWordmark(nextItem.words, true);
        newChars.forEach((ch, k) => {
          ch.animate(
            [{ transform: 'translateY(105%)' }, { transform: 'translateY(0%)' }],
            { duration: 920, delay: k * 36, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'forwards' }
          );
        });
      }, 980);

      setTimeout(() => {
        busyRef.current = false;
        if (queuedRef.current) {
          const next = queuedRef.current;
          queuedRef.current = null;
          goToRef.current?.(next.target, { direction: next.direction });
        }
      }, 2480);
    },
    [items, buildWordmark]
  );

  useEffect(() => {
    goToRef.current = goTo;
  }, [goTo]);

  // Initial mount: Mercedes-Benz C250D enters from LEFT BACKGROUND → RIGHT FRONTSIDE → CENTER
  useEffect(() => {
    reducedRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const startItem = items[START_INDEX];
    if (!startItem) return;

    const chars = buildWordmark(startItem.words, !reducedRef.current);
    if (reducedRef.current) return;

    chars.forEach((ch, k) => {
      ch.animate(
        [{ transform: 'translateY(105%)' }, { transform: 'translateY(0%)' }],
        { duration: 920, delay: 90 + k * 34, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'backwards' }
      );
      ch.style.transform = 'translateY(0%)';
    });

    const firstCar = carLayerRefs.current[START_INDEX];
    firstCar?.animate(
      [
        { opacity: 0, transform: 'translate3d(-40%, -10%, -240px) scale(0.6)' },
        { opacity: 1, transform: 'translate3d(-4%, -1%, -15px) scale(0.96)', offset: 0.78 },
        { opacity: 1, transform: 'translate3d(0%, 0%, 0px) scale(1)' },
      ],
      { duration: 1550, delay: 200, easing: 'cubic-bezier(0.18, 0.88, 0.28, 1)', fill: 'backwards' }
    );

    lightSweepRef.current?.animate(
      [
        { transform: 'translateX(-65%)', opacity: 0 },
        { transform: 'translateX(0%)', opacity: 0.9, offset: 0.5 },
        { transform: 'translateX(65%)', opacity: 0 },
      ],
      { duration: 1200, delay: 400, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
    );
  }, [items, buildWordmark]);

  // Calm luxury ramp-walk auto-scroll every 4.8s (runs continuously, even on hover)
  useEffect(() => {
    if (isPaused || reducedRef.current) return;
    const timer = setInterval(() => {
      goToRef.current?.(indexRef.current + 1, { direction: 1, fromUser: false });
    }, 4800);
    return () => clearInterval(timer);
  }, [isPaused, activeIdx]);

  // Live scroll-linked diagonal depth parallax (as you scroll down, car drives from left-back → right-front!)
  useEffect(() => {
    if (reducedRef.current) return;
    const isFine = window.matchMedia('(pointer: fine)').matches;
    const stage = stageRef.current;

    const onMove = (e) => {
      if (!isFine || !stage) return;
      const r = stage.getBoundingClientRect();
      pointerRef.current.tx = ((e.clientX - r.left) / r.width) * 2 - 1;
    };
    const onLeave = () => {
      pointerRef.current.tx = 0;
    };
    const onScroll = () => {
      const h = Math.max(1, window.innerHeight);
      scrollRef.current.p = Math.max(0, Math.min(1, window.scrollY / h));
    };

    stage?.addEventListener('pointermove', onMove, { passive: true });
    stage?.addEventListener('pointerleave', onLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    let rafId = 0;
    const frame = () => {
      const p = pointerRef.current;
      p.mx += (p.tx - p.mx) * 0.065;
      const sp = scrollRef.current.p; // 0 at top -> 1 after 1 viewport scroll

      // Scrolling drives the hero car forward diagonally toward the right frontside!
      const sX = sp * 110;
      const sY = sp * 28;
      const sScale = 1 + sp * 0.12;
      const sRot = p.mx * 3.5 - sp * 4;

      if (turntableRef.current) {
        turntableRef.current.style.transform = `translate3d(${(p.mx * 6 + sX).toFixed(2)}px, ${sY.toFixed(2)}px, 0) scale(${sScale.toFixed(3)}) rotateY(${sRot.toFixed(2)}deg)`;
      }
      if (wordmarkRef.current) {
        wordmarkRef.current.style.transform = `translate(-50%, -50%) translateX(${(-p.mx * 16 - sp * 90).toFixed(2)}px)`;
      }
      rafId = requestAnimationFrame(frame);
    };
    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      stage?.removeEventListener('pointermove', onMove);
      stage?.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Keyboard navigation (← / → arrows when near top)
  useEffect(() => {
    const onKey = (e) => {
      const tag = e.target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.metaKey || e.ctrlKey) return;
      if (window.scrollY > window.innerHeight * 0.55) return;
      if (e.key === 'ArrowRight') goTo(indexRef.current + 1, { direction: 1, fromUser: true });
      else if (e.key === 'ArrowLeft') goTo(indexRef.current - 1, { direction: -1, fromUser: true });
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goTo]);

  // Touch swipe on mobile
  const handleTouchStart = (e) => {
    const t = e.touches[0];
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  };
  const handleTouchEnd = (e) => {
    if (!touchStartRef.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStartRef.current.x;
    const dy = t.clientY - touchStartRef.current.y;
    touchStartRef.current = null;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      goTo(indexRef.current + (dx < 0 ? 1 : -1), { direction: dx < 0 ? 1 : -1, fromUser: true });
    }
  };

  const toggleWishlist = () => {
    const car = items[indexRef.current];
    if (!car) return;
    setWishlist((prev) => {
      const exists = prev.includes(car._id);
      const next = exists ? prev.filter((id) => id !== car._id) : [...prev, car._id];
      try {
        localStorage.setItem('hariram_wishlist', JSON.stringify(next));
      } catch {}
      toast(exists ? `Removed ${car.make} ${car.model} from saved cars` : `Saved ${car.make} ${car.model} to your garage`);
      return next;
    });
  };

  const jumpToEmi = () => {
    const car = items[indexRef.current];
    if (car) {
      window.dispatchEvent(new CustomEvent('select-emi-car', { detail: car._id }));
    }
    document.getElementById('emi-studio')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const len = items.length;
  const active = items[activeIdx] || items[START_INDEX];
  const prevItem = items[(activeIdx - 1 + len) % len];
  const nextItem = items[(activeIdx + 1) % len];
  const isSaved = wishlist.includes(active._id);
  const emiEstimate = estimateMonthlyEmi(active.price);
  const waUrl = getWhatsAppLink(
    process.env.NEXT_PUBLIC_WHATSAPP || '+919898558222',
    `Hi Hariram Motors! I would like to book a test drive for the ${active.year} ${active.make} ${active.model} (${formatPrice(active.price)}).`
  );

  return (
    <section
      ref={stageRef}
      aria-label="Hariram Motors certified showroom showcase"
      className="hm-stage"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Architectural showroom lighting */}
      <div aria-hidden="true" className="hm-ceilingStrip" />
      <div aria-hidden="true" className="hm-floorHorizon" />
      <div ref={lightSweepRef} aria-hidden="true" className="hm-lightSweep" />

      {/* TOP ROW: Clean Editorial Headline (left) | Floating Glass Price & Spec Card (right) */}
      <div className="hm-topRow">
        <div className="hm-brandBlock">
          <div className="hm-headlineAccent">
            <h1 className="hm-heroTitle">
              Gujarat&apos;s trusted{' '}
              <span className="hm-heroTitleAccent">verified</span> car showroom.
            </h1>
            <p className="hm-heroSubtitle">
              100-point inspected pre-owned cars, instant loans &amp; full RC transfer in Surat.
            </p>
          </div>

          <div className="hm-proofCapsule" aria-label="Showroom trust highlights">
            <span className="hm-proofCell">
              <Star className="h-3.5 w-3.5 fill-[#6d28d9] text-[#6d28d9] dark:fill-[#a78bfa] dark:text-[#a78bfa]" />
              <strong>4.3</strong>
              <span className="hm-proofLabel">Google (60)</span>
            </span>
            <span className="hm-proofDivider" aria-hidden="true" />
            <span className="hm-proofCell">
              <strong>3,600+</strong>
              <span className="hm-proofLabel">Families</span>
            </span>
            <span className="hm-proofDivider" aria-hidden="true" />
            <span className="hm-proofCell">
              <strong>150+</strong>
              <span className="hm-proofLabel">Ready Cars</span>
            </span>
          </div>
        </div>

        <aside className="hm-vehicleCard" aria-label="Selected vehicle pricing and specs">
          <div className="hm-vcTopLine" aria-hidden="true" />
          <div className="hm-vcPriceRow">
            <p className="hm-vcPrice">{formatPrice(active.price)}</p>
            <button type="button" onClick={jumpToEmi} className="hm-vcEmiPill">
              Est. {formatPrice(emiEstimate)}/mo
            </button>
          </div>
          <div className="hm-vcGrid">
            <div className="hm-vcStat">
              <span className="hm-vcLabel">
                <Fuel className="h-3 w-3" />
                Powertrain
              </span>
              <span className="hm-vcValue">
                {active.fuelType} · {String(active.transmission || '').replace(/Automatic/i, 'Auto')}
              </span>
            </div>
            <div className="hm-vcStat">
              <span className="hm-vcLabel">
                <Gauge className="h-3 w-3" />
                Driven
              </span>
              <span className="hm-vcValue">{formatKms(active.kms)}</span>
            </div>
            <div className="hm-vcStat">
              <span className="hm-vcLabel">
                <Calendar className="h-3 w-3" />
                Model
              </span>
              <span className="hm-vcValue">
                {active.year} · {active.bodyType}
              </span>
            </div>
          </div>
        </aside>
      </div>

      {/* CENTER 3-SLOT STAGE: [Small Prev Box]  [Hero Car]  [Small Next Box] */}
      <div className="hm-centerStage">
        <p className="hm-makeTag">
          {active.make} · {active.year}
        </p>

        <div className="hm-threeSlot">
          {/* Wrapper becomes 2-col row on mobile/tablet, display:contents on desktop */}
          <div className="hm-sideCardsMobileRow">
            {/* LEFT SMALL BOX — PREVIOUS CAR */}
            <button
              type="button"
              onClick={() => goTo(activeIdx - 1, { direction: -1, fromUser: true })}
              aria-label={`Previous vehicle: ${prevItem.make} ${prevItem.model}`}
              className="hm-sideCard hm-sideCardLeft"
            >
              <div className="hm-sideHeader">
                <span className="hm-sideArrowPill">
                  <ChevronLeft className="h-3.5 w-3.5" strokeWidth={2.5} />
                </span>
                <span>Prev</span>
              </div>
              <div className="hm-sideImgBox">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={prevItem.cutout} alt="" />
              </div>
              <div className="hm-sideInfo">
                <p className="hm-sideName">{prevItem.model}</p>
                <p className="hm-sidePrice">{formatPrice(prevItem.price)}</p>
              </div>
            </button>

            {/* RIGHT SMALL BOX — NEXT CAR */}
            <button
              type="button"
              onClick={() => goTo(activeIdx + 1, { direction: 1, fromUser: true })}
              aria-label={`Next vehicle: ${nextItem.make} ${nextItem.model}`}
              className="hm-sideCard hm-sideCardRight"
            >
              <div className="hm-sideHeader">
                <span>Next</span>
                <span className="hm-sideArrowPill">
                  <ChevronRight className="h-3.5 w-3.5" strokeWidth={2.5} />
                </span>
              </div>
              <div className="hm-sideImgBox">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={nextItem.cutout} alt="" />
              </div>
              <div className="hm-sideInfo">
                <p className="hm-sideName">{nextItem.model}</p>
                <p className="hm-sidePrice">{formatPrice(nextItem.price)}</p>
              </div>
            </button>
          </div>

          {/* CENTER MASSIVE SHOWROOM STAGE */}
          <div className="hm-stageBox">
            <div ref={wordmarkRef} className="hm-wordmark" aria-hidden="true" />
            <div ref={shadowWideRef} className="hm-floorShadowWide" aria-hidden="true" />
            <div ref={shadowTightRef} className="hm-floorShadowTight" aria-hidden="true" />

            <div className="hm-carStage">
              <div ref={turntableRef} className="hm-carTurntable">
                {items.map((item, i) => (
                  <div
                    key={item._id}
                    ref={(el) => {
                      carLayerRefs.current[i] = el;
                    }}
                    className={`hm-carLayer ${i === START_INDEX ? 'hm-active' : ''}`}
                  >
                    <Link
                      href={`/catalog/${item.slug}`}
                      data-cursor="VIEW"
                      aria-label={`Inspect ${item.year} ${item.make} ${item.model}`}
                      className="relative flex flex-col items-center justify-end w-full h-full"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.cutout}
                        alt={`${item.year} ${item.make} ${item.model}`}
                        className="hm-carImg"
                        loading={i === START_INDEX ? 'eager' : 'lazy'}
                        decoding="async"
                      />
                      {/* Glossy Epoxy Showroom Floor Reflection */}
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.cutout}
                        alt=""
                        aria-hidden="true"
                        className="hm-carReflect"
                        loading={i === START_INDEX ? 'eager' : 'lazy'}
                        decoding="async"
                      />
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CLEAN BOTTOM BLOCK: Tagline + Automotive CTAs + Minimal Auto-Play Bar */}
      <div className="hm-bottomBlock">
        <p className="hm-tagline">{active.tagline}</p>

        <div className="hm-ctaRow">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hm-btnPrimary"
          >
            <IconBrandWhatsapp size={18} stroke={2} />
            <span>Book Test Drive</span>
          </a>

          <Link href={`/catalog/${active.slug}`} className="hm-btnSecondary">
            <span>Inspect Vehicle</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>

          <button type="button" onClick={jumpToEmi} className="hm-btnSecondary">
            <Calculator className="h-4 w-4" />
            <span>Calculate EMI</span>
          </button>

          <button
            type="button"
            onClick={toggleWishlist}
            className="hm-btnIcon"
            aria-label={isSaved ? 'Remove from saved garage' : 'Save vehicle to garage'}
            aria-pressed={isSaved}
            title={isSaved ? 'Saved' : 'Save car'}
          >
            <Heart
              className={`h-4 w-4 transition-colors ${
                isSaved ? 'fill-[#6d28d9] text-[#6d28d9] dark:fill-[#a78bfa] dark:text-[#a78bfa]' : ''
              }`}
            />
            {wishlist.length > 0 && <span className="hm-wishCount">{wishlist.length}</span>}
          </button>
        </div>

        <div className="hm-minimalProgress">
          <span className="hm-minimalCounter">
            {active.num} / {String(len).padStart(2, '0')}
          </span>
          <span className="hm-progressTrack" aria-hidden="true">
            <span
              key={`prog-${activeIdx}-${isPaused}`}
              className={`hm-progressFill ${isPaused ? 'hm-pausedBar' : ''}`}
            />
          </span>
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            className="hm-miniPauseBtn"
            aria-label={isPaused ? 'Resume auto-scroll' : 'Pause auto-scroll'}
            title={isPaused ? 'Resume' : 'Pause'}
          >
            {isPaused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
          </button>
        </div>
      </div>
    </section>
  );
}
