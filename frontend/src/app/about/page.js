'use client';

import { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ShieldCheck,
  Receipt,
  FileCheck2,
  ArrowLeftRight,
  Banknote,
  CarFront,
  Check,
  Pause,
  Play,
  ArrowUpRight,
  MessageCircle,
} from 'lucide-react';
import AboutHero from '@/components/AboutHero';
import CustomerDeliveryReels from '@/components/CustomerDeliveryReels';
import SpotlightCard from '@/components/kinetic/SpotlightCard';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import api from '@/lib/api';

const GoogleReviews = dynamic(() => import('@/components/GoogleReviews'), { ssr: false });

const TIMELINE = [
  {
    year: '2020',
    title: 'The Foundation',
    desc: 'Opened our doors in Surat with a handful of hand-picked cars and a single rule: absolute honesty in every deal.',
  },
  {
    year: '2023',
    title: '400+ Annual Deliveries',
    desc: 'Crossed 400 cars delivered in a single year — driven almost entirely by word-of-mouth referrals from happy families.',
  },
  {
    year: '2026',
    title: '3,600+ Happy Families',
    desc: 'Established as one of Surat’s most trusted certified pre-owned showrooms, serving buyers across South Gujarat.',
  },
];

const SERVICES = [
  {
    num: '01',
    icon: CarFront,
    title: 'Buy Certified Pre-Owned',
    desc: 'Every vehicle is strictly inspected with non-accidental assurance and verified RTO history.',
    points: ['100-Point Quality Check', 'Genuine Odometer Record', 'Fast Bank Financing'],
  },
  {
    num: '02',
    icon: Banknote,
    title: 'Sell Your Car Instantly',
    desc: 'Receive a fair market quote and instant bank settlement in as little as 29 minutes.',
    points: ['Zero Brokerage Fee', 'Free Doorstep Evaluation', 'Same-Day Payment'],
  },
  {
    num: '03',
    icon: ArrowLeftRight,
    title: 'Seamless Exchange',
    desc: 'Trade in your existing vehicle with transparent credit directly toward your next upgrade.',
    points: ['Highest Market Value', 'Direct Loan Closure', 'Complete RC Transfer'],
  },
];

const FAQS = [
  {
    q: 'Why should I buy a used car from Hariram Motors?',
    a: 'Every Hariram Certified car passes a thorough inspection with non-accidental and genuine-odometer guarantees, verified RTO records, spot-finance options, and full RC transfer support.',
  },
  {
    q: 'Does Hariram Motors provide loans on pre-owned cars?',
    a: 'Yes — direct partnerships with leading banks and NBFCs deliver fast, low-documentation EMI approvals within hours.',
  },
  {
    q: 'Can I sell or exchange my current car here?',
    a: 'Yes. Get a free valuation in Surat and receive instant bank payment in as little as 29 minutes with free RC transfer — or apply the value toward any vehicle in our showroom.',
  },
];

export default function AboutPage() {
  const [testimonials, setTestimonials] = useState([]);
  const [paused, setPaused] = useState(false);
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 0.72', 'end 0.55'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    api
      .get('/happy-customers?limit=6')
      .then((res) => {
        const list = Array.isArray(res.data)
          ? res.data
          : Array.isArray(res.data?.data)
            ? res.data.data
            : [];
        setTestimonials(list);
      })
      .catch(() => setTestimonials([]));
  }, []);

  return (
    <div className="bg-canvas text-ink">
      <AboutHero />

      {/* SCROLL-DRAWN STORY TIMELINE */}
      <section id="our-story" className="py-24 md:py-32 bg-canvas border-b border-line">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-champagne">
                Our Story
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] leading-[1.06] text-ink">
                A legacy of{' '}
                <span className="font-editorial italic font-normal text-champagne-gradient">
                  honest deals.
                </span>
              </h2>
              <p className="text-[15px] leading-relaxed text-ink-muted max-w-md">
                Transparent pricing, thorough 100-point inspections, and complete RTO paperwork — treating every buyer like family since day one in Varachha, Surat.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {['100-Point Inspection', 'RC Transfer Support', 'Non-Accidental Guarantee'].map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface-elevated px-3.5 py-1.5 text-xs font-medium text-ink-muted"
                  >
                    <Check className="h-3.5 w-3.5 text-verified" />
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div ref={timelineRef} className="lg:col-span-7 relative pl-8 sm:pl-12 space-y-12">
              <div aria-hidden="true" className="absolute left-2 sm:left-3 top-2 bottom-2 w-px bg-line" />
              <motion.div
                aria-hidden="true"
                style={{ scaleY: lineScaleY }}
                className="absolute left-2 sm:left-3 top-2 bottom-2 w-[2px] -ml-[0.5px] bg-champagne origin-top"
              />

              {TIMELINE.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: 28 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.65, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="relative"
                >
                  <span className="absolute -left-[29px] sm:-left-[41px] top-2 h-3.5 w-3.5 rounded-full border-2 border-champagne bg-canvas" />
                  <SpotlightCard className="atelier-card rounded-3xl p-7 sm:p-9 space-y-3">
                    <span className="font-mono text-3xl sm:text-4xl font-semibold text-champagne tabular-nums">
                      {item.year}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-ink">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-ink-muted">
                      {item.desc}
                    </p>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="py-24 md:py-32 bg-surface-elevated border-b border-line">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl mb-14">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-champagne mb-4">
              What Drives Us
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-ink">
              Built on two{' '}
              <span className="font-editorial italic font-normal text-champagne-gradient">
                promises.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                tag: '01 · Mission',
                title: 'Give every customer the fairest deal possible.',
                desc: 'Certified pre-owned vehicles at transparent market prices with zero hidden costs or unnecessary middlemen.',
              },
              {
                tag: '02 · Vision',
                title: 'Set Gujarat’s gold standard in pre-owned mobility.',
                desc: 'Building a family-first automotive brand recognized across Gujarat for transparency, precision, and enduring trust.',
              },
            ].map((card) => (
              <SpotlightCard key={card.tag} className="atelier-card rounded-3xl p-8 sm:p-12 space-y-5 bg-canvas">
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-champagne">
                  {card.tag}
                </span>
                <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] leading-[1.15] text-ink">
                  {card.title}
                </h3>
                <p className="text-sm sm:text-[15px] leading-relaxed text-ink-muted max-w-md">
                  {card.desc}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      <CustomerDeliveryReels />

      {/* SERVICES */}
      <section className="py-24 md:py-32 bg-canvas border-b border-line">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl mb-14">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-champagne mb-4">
              Full-Service Showroom
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-ink">
              Every automotive need in{' '}
              <span className="font-editorial italic font-normal text-champagne-gradient">
                one place.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICES.map((service, idx) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.num}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.6, delay: idx * 0.08 }}
                >
                  <SpotlightCard className="atelier-card h-full rounded-3xl p-8 md:p-10 flex flex-col justify-between gap-8">
                    <div>
                      <div className="flex items-center justify-between mb-8">
                        <span className="font-mono text-xs tracking-[0.14em] text-champagne">
                          {service.num}
                        </span>
                        <div className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface-subtle text-ink">
                          <Icon className="h-5 w-5" strokeWidth={1.6} />
                        </div>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-ink mb-3">
                        {service.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-ink-muted">{service.desc}</p>
                    </div>
                    <ul className="pt-6 border-t border-line space-y-2.5 text-sm text-ink-muted">
                      {service.points.map((pt) => (
                        <li key={pt} className="flex items-center gap-2.5">
                          <Check className="h-3.5 w-3.5 text-champagne shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* THREE PILLARS */}
      <section className="py-20 md:py-24 bg-surface-elevated border-b border-line">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { icon: ShieldCheck, title: 'Verified Stock Only', desc: 'Multi-point mechanical and structural checks with a non-accidental guarantee.' },
            { icon: Receipt, title: 'Honest Pricing', desc: 'Clear upfront quotes with zero hidden charges or surprise brokerage fees.' },
            { icon: FileCheck2, title: 'Full Paperwork', desc: 'In-house RC transfer, NOC, loan closure, and motor insurance under one roof.' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="space-y-3">
                <Icon className="h-6 w-6 text-champagne" strokeWidth={1.5} />
                <h3 className="text-xl font-semibold tracking-[-0.02em] text-ink">{item.title}</h3>
                <p className="text-sm leading-relaxed text-ink-muted max-w-sm">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="py-20 md:py-28 bg-canvas overflow-hidden">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 mb-10 flex items-end justify-between gap-4">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-ink">
              Happy customers.
            </h2>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-line px-4 text-xs font-mono uppercase tracking-[0.12em] text-ink-muted cursor-pointer"
            >
              {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
              {paused ? 'Play' : 'Pause'}
            </button>
          </div>
          <div className="group/marquee overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
            <div data-paused={paused ? 'true' : 'false'} className="animate-atelier-marquee flex gap-5 w-max px-4">
              {[...testimonials, ...testimonials].map((t, idx) => (
                <div key={`${t._id}-${idx}`} className="w-[270px] sm:w-[310px] aspect-[3/4] shrink-0 relative rounded-2xl overflow-hidden border border-line">
                  {t.photo?.url && <Image src={t.photo.url} alt={t.customerName} fill sizes="310px" className="object-cover" />}
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/85 to-transparent" />
                  <p className="absolute bottom-5 left-5 right-5 text-sm font-semibold uppercase tracking-wide text-[#f4f1ea]">{t.customerName}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <GoogleReviews />

      <section className="py-24 md:py-32 bg-canvas border-b border-line">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center mb-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-champagne mb-3">
              Common Questions
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-ink">
              Frequently asked.
            </h2>
          </div>
          <Accordion type="single" collapsible defaultValue="faq-0">
            {FAQS.map((item, idx) => (
              <AccordionItem key={item.q} value={`faq-${idx}`}>
                <AccordionTrigger>{item.q}</AccordionTrigger>
                <AccordionContent>{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* EXECUTIVE SHOWROOM INVITATION CTA */}
      <section className="py-20 md:py-24 bg-canvas">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="rounded-[2.25rem] bg-[#6d28d9] text-white p-8 sm:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-[0_28px_70px_-20px_rgba(109,40,217,0.45)] overflow-hidden relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl"
            />
            <div className="relative z-10 max-w-xl space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#e9d5ff]">
                Varachha · Surat · Open 9:30 AM – 8:00 PM
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] leading-[1.06]">
                Experience our showroom in person.
              </h2>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                Test drive any certified vehicle, explore instant bank finance, or get a 29-minute buyback valuation on your current car.
              </p>
            </div>
            <div className="relative z-10 flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/catalog"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-[#4c1d95] hover:bg-[#f3e8ff] transition-colors"
              >
                Browse Inventory
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <a
                href="https://wa.me/919898558222?text=Hi%20Hariram%20Motors!%20I%27d%20like%20to%20schedule%20a%20showroom%20visit."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                Book a Visit
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
