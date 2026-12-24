'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Upload,
  X,
  Check,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Clock,
  Banknote,
} from 'lucide-react';
import { toast } from 'sonner';
import api from '@/lib/api';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { EASE_ATELIER } from '@/lib/animations';

const SELL_FAQS = [
  {
    q: 'How fast is payment when I sell my car?',
    a: 'Once inspection and digital verification are complete, we transfer payment directly to your bank account in as little as 29 minutes.',
  },
  {
    q: 'What documents do I need?',
    a: 'Original RC Book, active insurance copy, Aadhaar/PAN for digital e-Sign verification, and spare keys.',
  },
  {
    q: 'Is there any inspection charge or commission?',
    a: 'Zero brokerage and 100% free evaluation across Surat. The agreed offer goes directly to your account.',
  },
  {
    q: 'Can I sell a financed or hypothecated car?',
    a: 'Yes. We coordinate loan foreclosure directly with your bank, obtain the NOC, and pay your remaining balance immediately.',
  },
];

const STEPS = [
  { id: 1, label: 'Contact' },
  { id: 2, label: 'Vehicle' },
  { id: 3, label: 'Photos & Submit' },
];

const inputClass =
  'h-12 w-full rounded-xl border border-line bg-canvas px-4 text-sm text-ink placeholder:text-ink-subtle outline-none focus:border-champagne transition-colors';

function SellCarContent() {
  const searchParams = useSearchParams();
  const initialYear = searchParams.get('year') || '';
  const initialBody = searchParams.get('bodyType') || '';

  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    ownerName: '',
    phone: '',
    email: '',
    carBrand: '',
    carModel: '',
    year: initialYear,
    kmDriven: '',
    fuelType: '',
    expectedPrice: '',
    notes: initialBody ? `Body type: ${initialBody}` : '',
  });
  const [photos, setPhotos] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [status, setStatus] = useState('idle');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validatePhone = (phone) => /^[6-9]\d{9}$/.test(phone.replace(/\s+/g, ''));
  const validateEmail = (email) => !email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handlePhotos = (e) => {
    const files = Array.from(e.target.files || []);
    if (photos.length + files.length > 10) {
      toast.error('Maximum 10 photos allowed');
      return;
    }
    setPhotos((prev) => [...prev, ...files]);
    setPreviews((prev) => [...prev, ...files.map((f) => URL.createObjectURL(f))]);
  };

  const removePhoto = (index) => {
    URL.revokeObjectURL(previews[index]);
    setPhotos((prev) => prev.filter((_, i) => i !== index));
    setPreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const nextStep = () => {
    if (step === 1) {
      if (!form.ownerName.trim() || !validatePhone(form.phone)) {
        toast.error('Enter your full name and a valid 10-digit Indian mobile number.');
        return;
      }
      if (!validateEmail(form.email)) {
        toast.error('Enter a valid email address.');
        return;
      }
    }
    if (step === 2) {
      if (!form.carBrand.trim() || !form.carModel.trim()) {
        toast.error('Enter both the car make and model.');
        return;
      }
    }
    setStep((s) => Math.min(3, s + 1));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    setStatus('loading');
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        if (value) formData.append(key, key === 'phone' ? value.replace(/\s+/g, '') : value);
      });
      photos.forEach((photo) => formData.append('photos', photo));
      await api.post('/sell-requests', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      setStatus('success');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      toast.error('Could not submit request. Please try again.');
      setStatus('idle');
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setStatus('idle');
    setStep(1);
    setForm({
      ownerName: '',
      phone: '',
      email: '',
      carBrand: '',
      carModel: '',
      year: '',
      kmDriven: '',
      fuelType: '',
      expectedPrice: '',
      notes: '',
    });
    setPhotos([]);
    setPreviews([]);
  };

  if (status === 'success') {
    return (
      <div className="min-h-screen bg-canvas text-ink flex items-center justify-center px-4 pt-28 pb-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-xl w-full rounded-3xl border border-line bg-surface-elevated p-10 sm:p-14 text-center space-y-6"
        >
          <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full border border-verified/30 bg-verified-soft text-verified">
            <Check className="h-8 w-8" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-ink">
            Valuation request{' '}
            <span className="font-editorial italic font-normal text-champagne-gradient">
              received.
            </span>
          </h1>
          <p className="text-sm sm:text-[15px] leading-relaxed text-ink-muted">
            Our specialists are reviewing your vehicle details and will contact you within 24 hours with a competitive market offer.
          </p>
          <button
            type="button"
            onClick={resetForm}
            className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-7 text-sm font-semibold text-canvas cursor-pointer"
          >
            Submit Another Vehicle
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-canvas text-ink pt-28 md:pt-32 pb-28">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Sticky Editorial Guide */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-8">
            <div className="space-y-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-champagne">
                Instant Buyback · Surat
              </p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.035em] leading-[1.03] text-ink">
                Sell your car in{' '}
                <span className="font-editorial italic font-normal text-champagne-gradient">
                  29 minutes.
                </span>
              </h1>
              <p className="text-[15px] leading-relaxed text-ink-muted max-w-md">
                Complete three quick steps for a zero-brokerage valuation offer from our Varachha showroom specialists.
              </p>
            </div>

            <div className="grid grid-cols-3 border-y border-line py-5 gap-4">
              <div>
                <p className="text-xl sm:text-2xl font-semibold text-ink tabular-nums">29 Min</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-subtle mt-1">
                  Evaluation
                </p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-semibold text-ink tabular-nums">₹0</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-subtle mt-1">
                  Commission
                </p>
              </div>
              <div>
                <p className="text-xl sm:text-2xl font-semibold text-ink tabular-nums">100%</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-subtle mt-1">
                  RTO Handled
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {[
                { icon: Clock, title: 'Instant Market Quote', desc: 'Honest pricing based on live Surat demand.' },
                { icon: Banknote, title: 'Same-Day Transfer', desc: 'Direct bank payout upon handover.' },
                { icon: ShieldCheck, title: 'Zero Paperwork', desc: 'RC transfer & loan closure managed in-house.' },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line bg-surface-elevated text-champagne">
                      <Icon className="h-4 w-4" strokeWidth={1.6} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-ink">{item.title}</p>
                      <p className="text-xs text-ink-muted mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Animated 3-Step Wizard */}
          <div className="lg:col-span-7 rounded-3xl border border-line bg-surface-elevated p-6 sm:p-10 space-y-8 overflow-hidden">
            {/* Step Indicator */}
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                {STEPS.map((s) => {
                  const active = s.id === step;
                  const done = s.id < step;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => done && setStep(s.id)}
                      className={`flex items-center gap-2 text-xs font-mono uppercase tracking-[0.12em] transition-colors ${
                        active
                          ? 'text-champagne'
                          : done
                            ? 'text-ink cursor-pointer'
                            : 'text-ink-subtle cursor-default'
                      }`}
                    >
                      <span
                        className={`inline-flex h-7 w-7 items-center justify-center rounded-full border text-[11px] font-semibold ${
                          active
                            ? 'border-champagne bg-champagne text-champagne-ink'
                            : done
                              ? 'border-verified bg-verified-soft text-verified'
                              : 'border-line text-ink-subtle'
                        }`}
                      >
                        {done ? <Check className="h-3.5 w-3.5" /> : s.id}
                      </span>
                      <span className="hidden sm:inline">{s.label}</span>
                    </button>
                  );
                })}
              </div>
              <div className="h-[2px] w-full rounded-full bg-surface-subtle overflow-hidden">
                <motion.div
                  animate={{ width: `${(step / 3) * 100}%` }}
                  transition={{ duration: 0.4, ease: EASE_ATELIER }}
                  className="h-full bg-champagne"
                />
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.32, ease: EASE_ATELIER }}
                    className="space-y-5"
                  >
                    <h2 className="text-2xl font-semibold tracking-[-0.02em] text-ink">
                      Where should we send your offer?
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label htmlFor="ownerName" className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
                          Full Name *
                        </label>
                        <input id="ownerName" name="ownerName" type="text" required value={form.ownerName} onChange={handleChange} placeholder="Your full name" className={inputClass} />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="phone" className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
                          Mobile Number *
                        </label>
                        <input id="phone" name="phone" type="tel" required value={form.phone} onChange={handleChange} placeholder="10-digit mobile" className={inputClass} />
                      </div>
                      <div className="sm:col-span-2 space-y-2">
                        <label htmlFor="email" className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
                          Email Address (Optional)
                        </label>
                        <input id="email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" className={inputClass} />
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.32, ease: EASE_ATELIER }}
                    className="space-y-6"
                  >
                    <h2 className="text-2xl font-semibold tracking-[-0.02em] text-ink">
                      Tell us about your vehicle
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label htmlFor="carBrand" className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
                          Make *
                        </label>
                        <input id="carBrand" name="carBrand" type="text" required value={form.carBrand} onChange={handleChange} placeholder="e.g. Hyundai" className={inputClass} />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="carModel" className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
                          Model &amp; Variant *
                        </label>
                        <input id="carModel" name="carModel" type="text" required value={form.carModel} onChange={handleChange} placeholder="e.g. Creta SX(O)" className={inputClass} />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="year" className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
                          Reg. Year
                        </label>
                        <input id="year" name="year" type="number" value={form.year} onChange={handleChange} placeholder="e.g. 2021" className={inputClass} />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="kmDriven" className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
                          Kilometers Driven
                        </label>
                        <input id="kmDriven" name="kmDriven" type="number" value={form.kmDriven} onChange={handleChange} placeholder="e.g. 42000" className={inputClass} />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">Fuel Type</p>
                      <div className="flex flex-wrap gap-2">
                        {['Petrol', 'Diesel', 'CNG', 'Electric', 'Hybrid'].map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setForm({ ...form, fuelType: type })}
                            aria-pressed={form.fuelType === type}
                            className={`h-10 px-5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                              form.fuelType === type
                                ? 'bg-ink text-canvas border-ink'
                                : 'border-line bg-canvas text-ink-muted hover:border-line-strong'
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="expectedPrice" className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
                        Expected Price (₹)
                      </label>
                      <input id="expectedPrice" name="expectedPrice" type="number" value={form.expectedPrice} onChange={handleChange} placeholder="e.g. 750000" className={inputClass} />
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.32, ease: EASE_ATELIER }}
                    className="space-y-6"
                  >
                    <h2 className="text-2xl font-semibold tracking-[-0.02em] text-ink">
                      Add photos &amp; final notes
                    </h2>

                    <label
                      htmlFor="photo-upload"
                      className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-line-strong bg-canvas px-6 py-10 text-center hover:border-champagne transition-colors cursor-pointer"
                    >
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-line bg-surface-elevated text-champagne mb-4">
                        <Upload className="h-5 w-5" />
                      </div>
                      <p className="text-sm font-semibold text-ink">Upload vehicle photos</p>
                      <p className="text-xs text-ink-muted mt-1">Up to 10 images · JPG / PNG</p>
                      <input id="photo-upload" type="file" accept="image/*" multiple onChange={handlePhotos} className="hidden" />
                    </label>

                    {previews.length > 0 && (
                      <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                        {previews.map((src, i) => (
                          <div key={src} className="relative aspect-square overflow-hidden rounded-xl border border-line">
                            <Image src={src} alt={`Upload ${i + 1}`} fill className="object-cover" />
                            <button
                              type="button"
                              aria-label={`Remove photo ${i + 1}`}
                              onClick={() => removePhoto(i)}
                              className="absolute top-1.5 right-1.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-black/80 text-white cursor-pointer"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    <div className="space-y-2">
                      <label htmlFor="notes" className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
                        Additional Notes
                      </label>
                      <textarea
                        id="notes"
                        name="notes"
                        rows={4}
                        value={form.notes}
                        onChange={handleChange}
                        placeholder="Service history, modifications, or preferred call time..."
                        className="w-full rounded-xl border border-line bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-subtle outline-none focus:border-champagne transition-colors resize-y"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Step Actions */}
              <div className="mt-8 pt-6 border-t border-line flex items-center justify-between gap-3">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep((s) => Math.max(1, s - 1))}
                    className="inline-flex h-12 items-center gap-2 rounded-full border border-line-strong px-5 text-sm font-medium text-ink hover:border-champagne transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                  </button>
                ) : (
                  <span />
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={nextStep}
                    className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-7 text-sm font-semibold text-canvas hover:opacity-90 transition-opacity cursor-pointer"
                  >
                    Continue
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={isSubmitting || status === 'loading'}
                    className="inline-flex h-12 items-center gap-2 rounded-full bg-champagne px-8 text-sm font-semibold text-champagne-ink hover:bg-champagne-hover disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    <span>{isSubmitting ? 'Submitting...' : 'Submit Valuation Request'}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Full-Width FAQ */}
        <section className="mt-24 pt-20 border-t border-line max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-champagne mb-3">
              Selling FAQ
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-ink">
              Quick answers.
            </h2>
          </div>
          <Accordion type="single" collapsible defaultValue="sfaq-0">
            {SELL_FAQS.map((item, idx) => (
              <AccordionItem key={item.q} value={`sfaq-${idx}`}>
                <AccordionTrigger>{item.q}</AccordionTrigger>
                <AccordionContent>{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </section>
      </div>
    </div>
  );
}

export default function SellYourCarPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-canvas pt-36 text-center font-mono text-xs uppercase tracking-widest text-ink-subtle">
          Loading valuation studio...
        </div>
      }
    >
      <SellCarContent />
    </Suspense>
  );
}
