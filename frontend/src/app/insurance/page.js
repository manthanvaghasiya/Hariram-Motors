'use client';

import { useState } from 'react';
import {
  ShieldCheck,
  CarFront,
  FileCheck2,
  Banknote,
  Phone,
  MessageCircle,
  Check,
  ArrowRight,
  Star,
} from 'lucide-react';
import { toast } from 'sonner';
import api from '@/lib/api';
import SpotlightCard from '@/components/kinetic/SpotlightCard';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const FAQS = [
  {
    q: 'What types of car insurance do you offer?',
    a: 'We offer both Third-Party Liability (mandatory by law) and Comprehensive Car Insurance covering both third-party liabilities and own-vehicle damage.',
  },
  {
    q: 'Do you offer Zero Depreciation cover?',
    a: 'Yes — we strongly recommend Zero Depreciation add-on cover so you receive full claim settlement without deductions for part depreciation.',
  },
  {
    q: 'How long does the claim process take?',
    a: 'Through our cashless garage network, minor repairs and claims are typically approved within 24–48 hours with end-to-end assistance from our team.',
  },
  {
    q: 'Can I renew an expired policy?',
    a: 'Yes. Expired policies can be renewed after a quick physical or digital vehicle inspection before issuance.',
  },
];

const PARTNERS = ['HDFC ERGO', 'ICICI Lombard', 'Tata AIG', 'Bajaj Allianz', 'Digit Insurance', 'SBI General'];

const inputClass =
  'h-12 w-full rounded-xl border border-line bg-canvas px-4 text-sm text-ink placeholder:text-ink-subtle outline-none focus:border-champagne transition-colors';

export default function InsurancePage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [leadSuccess, setLeadSuccess] = useState(false);
  const [quoteForm, setQuoteForm] = useState({
    ownerName: '',
    phone: '',
    registrationNumber: '',
    carBrand: '',
    carModel: '',
    policyType: 'Comprehensive',
    expiryDate: '',
    notes: '',
  });

  const handleQuoteSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    const cleanedPhone = quoteForm.phone.replace(/\s+/g, '');
    if (!quoteForm.ownerName.trim() || !/^[6-9]\d{9}$/.test(cleanedPhone)) {
      toast.error('Please enter your name and a valid 10-digit Indian mobile number.');
      return;
    }

    setIsSubmitting(true);
    try {
      await api.post('/insurance-leads', { ...quoteForm, phone: cleanedPhone });
      setLeadSuccess(true);
      toast.success('Quote request received. Our advisor will contact you shortly.');
      setQuoteForm({
        ownerName: '',
        phone: '',
        registrationNumber: '',
        carBrand: '',
        carModel: '',
        policyType: 'Comprehensive',
        expiryDate: '',
        notes: '',
      });
    } catch (err) {
      toast.error(err?.response?.data?.error || 'Could not submit request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-canvas text-ink pt-28 md:pt-32 pb-24">
      {/* HERO */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 pb-20 border-b border-line">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-7 space-y-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-champagne">
              Hariram Insurance Desk · Surat
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-semibold tracking-[-0.036em] leading-[1.03] text-ink">
              Protect your drive with{' '}
              <span className="font-editorial italic font-normal text-champagne-gradient">
                total clarity.
              </span>
            </h1>
            <p className="text-[15px] sm:text-[17px] leading-relaxed text-ink-muted max-w-xl">
              Compare leading Indian insurers, unlock Zero Depreciation add-ons, and receive your policy PDF on WhatsApp in as little as 5 minutes.
            </p>

            <div className="grid grid-cols-3 gap-6 py-6 border-y border-line max-w-md">
              <div>
                <p className="text-2xl font-semibold text-ink tabular-nums">5,000+</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-subtle mt-1">
                  Garages
                </p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-ink tabular-nums">5 Min</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-subtle mt-1">
                  Issuance
                </p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-ink tabular-nums">24×7</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-subtle mt-1">
                  Support
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#insurance-quote-form"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-champagne px-7 text-sm font-semibold text-champagne-ink hover:bg-champagne-hover transition-colors"
              >
                Get Instant Quote
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="https://wa.me/919898558222"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-line-strong px-6 text-sm font-medium text-ink hover:border-verified hover:text-verified transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-verified" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Minimal Policy Summary Card */}
          <div className="lg:col-span-5">
            <SpotlightCard maxTilt={6} className="rounded-3xl border border-white/12 bg-[#0d0d11] text-[#f4f1ea] p-8 sm:p-10 space-y-8 shadow-2xl">
              <div className="flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-[#c4b5fd]">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-atelier-pulse" />
                  Active Cover
                </span>
              </div>

              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/50 mb-1">
                  Sample Comprehensive Policy
                </p>
                <p className="text-4xl font-semibold tracking-[-0.03em] text-[#c4b5fd] tabular-nums">
                  ₹18,50,000
                </p>
              </div>

              <div className="divide-y divide-white/10 border-t border-white/10 text-sm">
                {[
                  ['Zero Depreciation', 'Included'],
                  ['Cashless Garages', '5,000+ Network'],
                  ['Roadside Assistance', '24 × 7 India'],
                  ['Claim Guidance', 'Dedicated Desk'],
                ].map(([label, val]) => (
                  <div key={label} className="flex items-center justify-between py-3.5">
                    <span className="text-white/70">{label}</span>
                    <span className="font-medium text-[#f4f1ea] tabular-nums">{val}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 text-xs text-white/60">
                <Star className="h-3.5 w-3.5 fill-[#a78bfa] text-[#a78bfa]" />
                <span className="tabular-nums">4.3 / 5 customer rating across Surat</span>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* INSURER PARTNERS */}
      <section className="py-12 border-b border-line bg-surface-elevated">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <p className="text-center font-mono text-[10px] uppercase tracking-[0.18em] text-ink-subtle mb-8">
            Authorized Insurance Partners
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-5">
            {PARTNERS.map((partner) => (
              <span
                key={partner}
                className="text-lg sm:text-xl font-semibold tracking-[-0.02em] text-ink-muted/80"
              >
                {partner}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* QUOTE FORM */}
      <section id="insurance-quote-form" className="py-20 md:py-28 border-b border-line">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="rounded-3xl border border-line bg-surface-elevated p-6 sm:p-10 md:p-12">
            <div className="mb-8 space-y-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-champagne">
                Zero Paperwork · 5-Min Quote
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-[-0.025em] text-ink">
                Check your renewal price
              </h2>
            </div>

            {leadSuccess ? (
              <div className="py-12 text-center space-y-5">
                <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full border border-verified/30 bg-verified-soft text-verified">
                  <Check className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-semibold text-ink">Quote request received</h3>
                <p className="text-sm text-ink-muted max-w-sm mx-auto">
                  Our insurance advisor will share top insurer comparisons on WhatsApp shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setLeadSuccess(false)}
                  className="inline-flex h-11 items-center rounded-full bg-ink px-6 text-sm font-semibold text-canvas cursor-pointer"
                >
                  Check Another Vehicle
                </button>
              </div>
            ) : (
              <form onSubmit={handleQuoteSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label htmlFor="ins-name" className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
                      Full Name *
                    </label>
                    <input
                      id="ins-name"
                      type="text"
                      required
                      value={quoteForm.ownerName}
                      onChange={(e) => setQuoteForm({ ...quoteForm, ownerName: e.target.value })}
                      placeholder="Your full name"
                      className={inputClass}
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="ins-phone" className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
                      Mobile Number *
                    </label>
                    <input
                      id="ins-phone"
                      type="tel"
                      required
                      maxLength={10}
                      value={quoteForm.phone}
                      onChange={(e) => setQuoteForm({ ...quoteForm, phone: e.target.value })}
                      placeholder="10-digit mobile number"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div className="space-y-2">
                    <label htmlFor="ins-reg" className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
                      Reg. Number
                    </label>
                    <input
                      id="ins-reg"
                      type="text"
                      value={quoteForm.registrationNumber}
                      onChange={(e) =>
                        setQuoteForm({ ...quoteForm, registrationNumber: e.target.value.toUpperCase() })
                      }
                      placeholder="GJ05AB1234"
                      className={`${inputClass} uppercase font-mono`}
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="ins-brand" className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
                      Make
                    </label>
                    <input
                      id="ins-brand"
                      type="text"
                      value={quoteForm.carBrand}
                      onChange={(e) => setQuoteForm({ ...quoteForm, carBrand: e.target.value })}
                      placeholder="e.g. Hyundai"
                      className={inputClass}
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="ins-model" className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
                      Model
                    </label>
                    <input
                      id="ins-model"
                      type="text"
                      value={quoteForm.carModel}
                      onChange={(e) => setQuoteForm({ ...quoteForm, carModel: e.target.value })}
                      placeholder="e.g. Creta"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label htmlFor="ins-type" className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
                      Coverage Type
                    </label>
                    <select
                      id="ins-type"
                      value={quoteForm.policyType}
                      onChange={(e) => setQuoteForm({ ...quoteForm, policyType: e.target.value })}
                      className={inputClass}
                    >
                      <option value="Comprehensive">Comprehensive Cover</option>
                      <option value="Zero Dep">Zero Depreciation (Bumper-to-Bumper)</option>
                      <option value="Third-Party">Third-Party Liability</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="ins-expiry" className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
                      Policy Expiry (Optional)
                    </label>
                    <input
                      id="ins-expiry"
                      type="date"
                      value={quoteForm.expiryDate}
                      onChange={(e) => setQuoteForm({ ...quoteForm, expiryDate: e.target.value })}
                      className={inputClass}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-champagne text-champagne-ink text-sm font-semibold hover:bg-champagne-hover disabled:opacity-60 transition-colors cursor-pointer"
                >
                  <span>{isSubmitting ? 'Submitting...' : 'Get Best Quote'}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* COVERAGE PILLARS */}
      <section className="py-20 md:py-28 border-b border-line bg-surface-elevated">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-xl mb-14">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-champagne mb-3">
              Coverage Highlights
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-ink">
              Fast, cashless &amp;{' '}
              <span className="font-editorial italic font-normal text-champagne-gradient">
                transparent.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-line rounded-3xl overflow-hidden bg-canvas">
            {[
              { icon: ShieldCheck, title: 'Zero Depreciation', desc: '100% parts payout without depreciation cuts.' },
              { icon: Banknote, title: 'Cashless Repairs', desc: '5,000+ authorized network garages across India.' },
              { icon: FileCheck2, title: 'Instant Policy PDF', desc: 'Delivered straight to WhatsApp in 5 minutes.' },
              { icon: CarFront, title: '24/7 Road Assist', desc: 'Towing, puncture, and battery jump support.' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="border-b border-r border-line p-8 space-y-5">
                  <Icon className="h-5 w-5 text-champagne" strokeWidth={1.6} />
                  <h3 className="text-lg font-semibold tracking-[-0.015em] text-ink">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-muted">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQS */}
      <section className="py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center mb-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-champagne mb-3">
              Insurance FAQ
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-ink">
              Frequently asked.
            </h2>
          </div>

          <Accordion type="single" collapsible defaultValue="ifaq-0">
            {FAQS.map((item, idx) => (
              <AccordionItem key={item.q} value={`ifaq-${idx}`}>
                <AccordionTrigger>{item.q}</AccordionTrigger>
                <AccordionContent>{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="rounded-[2rem] border border-white/12 bg-[#0d0d11] text-[#f4f1ea] p-10 sm:p-16 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em]">
            Renew or insure in 5 minutes.
          </h2>
          <p className="text-sm sm:text-base text-white/70 max-w-md mx-auto">
            Speak directly with our insurance advisor for honest comparisons.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <a
              href="tel:+919898558222"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-[#7c3aed] px-7 text-sm font-semibold text-white hover:bg-[#6d28d9] transition-colors"
            >
              <Phone className="h-4 w-4" />
              Call +91 98985 58222
            </a>
            <a
              href="https://wa.me/919898558222"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/20 px-7 text-sm font-medium text-[#f4f1ea] hover:border-[#a78bfa]"
            >
              <MessageCircle className="h-4 w-4 text-[#25D366]" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
