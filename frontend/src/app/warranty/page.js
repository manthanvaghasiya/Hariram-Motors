'use client';

import {
  ShieldCheck,
  Settings,
  Wrench,
  Award,
  Phone,
  MessageCircle,
  Check,
  Minus,
} from 'lucide-react';
import SpotlightCard from '@/components/kinetic/SpotlightCard';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const FAQS = [
  {
    q: 'What exactly does the extended warranty cover?',
    a: 'Comprehensive coverage for major mechanical and electrical assemblies including the engine, transmission, AC system, and core electrical sensors — protecting you from unexpected repair bills.',
  },
  {
    q: 'Why buy a warranty for a pre-owned car?',
    a: 'Most dealers sell vehicles as-is. Our extended warranty provides new-car peace of mind: if a covered component fails, we repair it with genuine spares at no cost.',
  },
  {
    q: 'Is the extended warranty cashless?',
    a: 'Yes — repairs under the extended warranty are 100% cashless when performed across our authorized service network.',
  },
  {
    q: 'Is the warranty transferable if I sell the car?',
    a: 'Absolutely. Coverage stays with the vehicle, helping preserve higher resale value.',
  },
];

export default function WarrantyPage() {
  return (
    <div className="min-h-screen bg-canvas text-ink pt-28 md:pt-32 pb-24">
      {/* HERO */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pb-20 border-b border-line">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7 space-y-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-champagne">
              Hariram Exclusive Coverage
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-semibold tracking-[-0.036em] leading-[1.03] text-ink">
              Extended{' '}
              <span className="font-editorial italic font-normal text-champagne-gradient">
                warranty.
              </span>
            </h1>
            <p className="text-[15px] sm:text-[17px] leading-relaxed text-ink-muted max-w-xl">
              New-car peace of mind on certified pre-owned automobiles — covering engine, gearbox, labor, and genuine OEM parts for up to two years.
            </p>

            <div className="grid grid-cols-3 gap-6 py-6 border-y border-line max-w-md">
              <div>
                <p className="text-2xl font-semibold text-ink tabular-nums">2 Years</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-subtle mt-1">
                  Gold Cover
                </p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-ink tabular-nums">₹0</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-subtle mt-1">
                  Labor Cost
                </p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-ink tabular-nums">100%</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-subtle mt-1">
                  OEM Spares
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="tel:+919898558222"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-champagne px-7 text-sm font-semibold text-champagne-ink hover:bg-champagne-hover transition-colors"
              >
                <Phone className="h-4 w-4" />
                Enquire Now
              </a>
              <a
                href="https://wa.me/919898558222"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-line-strong px-6 text-sm font-medium text-ink hover:border-verified hover:text-verified transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-verified" />
                WhatsApp Concierge
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <SpotlightCard maxTilt={6} className="rounded-3xl border border-white/12 bg-[#0d0d11] text-[#f4f1ea] p-8 sm:p-10 space-y-8 shadow-2xl">
              <div className="flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-[#c4b5fd]">
                  <Award className="h-5 w-5" />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#c4b5fd]">
                  Gold Certificate
                </span>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/50 mb-1">
                  Hariram Gold Cover
                </p>
                <p className="text-4xl font-semibold tracking-[-0.03em] text-[#c4b5fd]">
                  Up to 2 Years
                </p>
              </div>
              <div className="divide-y divide-white/10 border-t border-white/10 text-sm">
                {[
                  ['Engine & Gearbox', 'Covered'],
                  ['Labor Charges', '100% Free'],
                  ['Replacement Parts', 'Genuine OEM'],
                  ['Transferability', 'Included'],
                ].map(([label, val]) => (
                  <div key={label} className="flex items-center justify-between py-3.5">
                    <span className="text-white/70">{label}</span>
                    <span className="font-medium text-[#f4f1ea]">{val}</span>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20 md:py-28 border-b border-line bg-surface-elevated">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-line rounded-3xl overflow-hidden bg-canvas">
            {[
              { icon: Settings, title: 'Engine & Gearbox', desc: 'Major mechanical drivetrain components covered.' },
              { icon: Wrench, title: 'Zero Labor Cost', desc: 'Free workshop labor on all covered repairs.' },
              { icon: ShieldCheck, title: 'OEM Spares', desc: 'Only genuine manufacturer-certified parts.' },
              { icon: Award, title: 'Transferable', desc: 'Stays with the vehicle to boost resale value.' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="border-b border-r border-line p-8 space-y-5">
                  <Icon className="h-5 w-5 text-champagne" strokeWidth={1.6} />
                  <h3 className="text-lg font-semibold text-ink">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-ink-muted">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* COMPARISON MATRIX */}
      <section className="py-20 md:py-28 border-b border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center mb-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-champagne mb-3">
              Comparison
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-ink">
              Why we stand apart.
            </h2>
          </div>

          <div className="rounded-3xl border border-line bg-surface-elevated overflow-hidden">
            <div className="grid grid-cols-3 border-b border-line bg-surface-subtle/50 px-6 py-4 font-mono text-[11px] uppercase tracking-[0.14em]">
              <span className="text-ink-subtle">Coverage</span>
              <span className="text-center text-ink-subtle">Typical Dealer</span>
              <span className="text-center text-champagne">Hariram Motors</span>
            </div>
            {[
              'Engine Coverage',
              'Transmission Coverage',
              'Electrical Sensors',
              'Zero Labor on Repairs',
              'Transferable Warranty',
            ].map((feat) => (
              <div
                key={feat}
                className="grid grid-cols-3 items-center px-6 py-5 border-b border-line last:border-b-0 text-sm"
              >
                <span className="font-medium text-ink">{feat}</span>
                <span className="flex justify-center text-ink-subtle">
                  <Minus className="h-4 w-4" />
                </span>
                <span className="flex justify-center text-champagne">
                  <Check className="h-4 w-4" strokeWidth={2.4} />
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQS */}
      <section className="py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center mb-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-champagne mb-3">
              Warranty FAQ
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-ink">
              Frequently asked.
            </h2>
          </div>

          <Accordion type="single" collapsible defaultValue="wfaq-0">
            {FAQS.map((item, idx) => (
              <AccordionItem key={item.q} value={`wfaq-${idx}`}>
                <AccordionTrigger>{item.q}</AccordionTrigger>
                <AccordionContent>{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </div>
  );
}
