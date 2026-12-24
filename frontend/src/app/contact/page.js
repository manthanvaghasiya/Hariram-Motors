'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Check,
  ArrowRight,
  ArrowUpRight,
  Clock,
} from 'lucide-react';
import { toast } from 'sonner';
import api from '@/lib/api';
import { getWhatsAppLink } from '@/lib/utils';
import SpotlightCard from '@/components/kinetic/SpotlightCard';
import MagneticButton from '@/components/kinetic/MagneticButton';
import { EASE_ATELIER } from '@/lib/animations';

const inputClass =
  'h-12 w-full rounded-xl border border-line bg-canvas px-4 text-sm text-ink placeholder:text-ink-subtle outline-none focus:border-champagne transition-colors';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validatePhone = (phone) => /^[6-9]\d{9}$/.test(phone.replace(/\s+/g, ''));
  const validateEmail = (email) => !email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (!form.name || !form.phone || !form.message) {
      toast.error('Please fill all required fields');
      return;
    }
    if (!validatePhone(form.phone)) {
      toast.error('Please enter a valid 10-digit Indian phone number');
      return;
    }
    if (!validateEmail(form.email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    setIsSubmitting(true);
    setStatus('loading');
    try {
      await api.post('/messages', { ...form, phone: form.phone.replace(/\s+/g, '') });
      setStatus('success');
      setTimeout(() => {
        setStatus('idle');
        setForm({ name: '', phone: '', email: '', message: '' });
      }, 5000);
    } catch (err) {
      const errorMessage =
        err.response?.data?.details?.[0]?.message ||
        err.response?.data?.error ||
        'Failed to send message. Please try again.';
      toast.error(errorMessage);
      setStatus('idle');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-canvas text-ink pt-28 md:pt-32 pb-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE_ATELIER }}
          className="max-w-3xl pb-12 border-b border-line mb-12"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-line bg-surface-elevated px-3.5 py-1.5 mb-6 font-mono text-[10px] uppercase tracking-[0.16em] text-champagne">
            <span className="h-1.5 w-1.5 rounded-full bg-verified animate-atelier-pulse" />
            Concierge Online · Surat
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.035em] leading-[1.03] text-ink">
            Visit the{' '}
            <span className="font-editorial italic font-normal text-champagne-gradient">
              showroom.
            </span>
          </h1>
          <p className="mt-4 text-[15px] md:text-base leading-relaxed text-ink-muted max-w-xl">
            Buying, selling, or arranging a private test drive? Speak directly with our Varachha showroom team.
          </p>
        </motion.header>

        {/* Bento Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Inquiry Form */}
          <div className="lg:col-span-7 rounded-3xl border border-line bg-surface-elevated p-6 sm:p-10">
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-ink mb-2">
              Send a message
            </h2>
            <p className="text-sm text-ink-muted mb-8">We typically respond within a few hours.</p>

            {status === 'success' ? (
              <div className="py-16 text-center space-y-4">
                <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full border border-verified/30 bg-verified-soft text-verified">
                  <Check className="h-8 w-8" />
                </div>
                <h3 className="text-2xl font-semibold text-ink">Message delivered</h3>
                <p className="text-sm text-ink-muted max-w-sm mx-auto">
                  Thank you for reaching out. Our team will follow up shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label htmlFor="contact-name" className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
                      Full Name *
                    </label>
                    <input id="contact-name" name="name" type="text" required value={form.name} onChange={handleChange} placeholder="Your name" className={inputClass} />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="contact-phone" className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
                      Mobile Number *
                    </label>
                    <input id="contact-phone" name="phone" type="tel" required value={form.phone} onChange={handleChange} placeholder="10-digit Indian number" className={inputClass} />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-email" className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
                    Email Address (Optional)
                  </label>
                  <input id="contact-email" name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" className={inputClass} />
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-message" className="block font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle">
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us which vehicle or service you're interested in..."
                    className="w-full rounded-xl border border-line bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-subtle outline-none focus:border-champagne transition-colors resize-y"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || status === 'loading'}
                  className="inline-flex h-13 w-full items-center justify-center gap-2 rounded-full bg-ink text-canvas text-sm font-semibold hover:opacity-90 disabled:opacity-50 transition-opacity cursor-pointer"
                >
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>

          {/* Right Contact Stack */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <SpotlightCard
              maxTilt={5}
              spotlightColor="rgba(37, 211, 102, 0.16)"
              className="rounded-3xl border border-verified/30 bg-[#0d1510] text-[#f4f1ea] p-8 space-y-5"
            >
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366]/15 text-[#25D366] border border-[#25D366]/30">
                <MessageCircle className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-2xl font-semibold tracking-[-0.02em]">Fastest Response</h2>
                <p className="text-sm text-[#f4f1ea]/70 mt-1">Usually replies under 5 minutes.</p>
              </div>
              <MagneticButton className="w-full">
                <a
                  href={getWhatsAppLink('+919898558222', 'Hi! I have a query about a vehicle at Hariram Motors.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="CHAT"
                  className="inline-flex h-12 w-full items-center justify-between rounded-full bg-[#25D366] px-6 text-sm font-semibold text-[#051b0c] hover:bg-[#1ebe5b] transition-colors"
                >
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </MagneticButton>
            </SpotlightCard>

            <div className="rounded-3xl border border-line bg-surface-elevated p-8 space-y-6 flex-1">
              <div className="flex items-start gap-4">
                <Phone className="h-4 w-4 text-champagne shrink-0 mt-1" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle mb-1">
                    Direct Line
                  </p>
                  <a href="tel:+919898558222" className="text-lg font-semibold text-ink tabular-nums hover:text-champagne transition-colors">
                    +91 98985 58222
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 pt-5 border-t border-line">
                <Mail className="h-4 w-4 text-champagne shrink-0 mt-1" />
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle mb-1">
                    Email
                  </p>
                  <a href="mailto:hariramcars@gmail.com" className="text-base font-medium text-ink hover:text-champagne transition-colors truncate block">
                    hariramcars@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 pt-5 border-t border-line">
                <Clock className="h-4 w-4 text-champagne shrink-0 mt-1" />
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-subtle mb-1">
                    Showroom Hours
                  </p>
                  <p className="text-sm font-medium text-ink">Mon – Sun: 9:30 AM – 8:00 PM</p>
                  <p className="text-xs text-ink-muted mt-0.5">2nd &amp; 4th Saturday Closed</p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width Map */}
          <div className="lg:col-span-12 relative rounded-3xl overflow-hidden border border-line bg-surface-elevated h-[420px] sm:h-[480px]">
            <iframe
              title="Hariram Motors Showroom Location on Google Maps"
              src="https://maps.google.com/maps?q=Hariram+Motors,+Simada+Canal,+BRTS+Rd,+near+Setubandh+Hills,+Surat,+Gujarat+395006&t=&z=16&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale-[35%] contrast-[1.08]"
            />

            <a
              href="https://maps.app.goo.gl/x78uQPe6dTPCW4uE6"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-5 left-5 right-5 sm:right-auto sm:max-w-md atelier-glass rounded-2xl p-5 flex items-center gap-4 hover:border-champagne transition-colors"
            >
              <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-champagne text-champagne-ink">
                <MapPin className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 text-sm font-semibold text-ink">
                  <span>Open in Google Maps</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-champagne" />
                </div>
                <p className="text-xs text-ink-muted mt-0.5 truncate sm:whitespace-normal">
                  Simada Canal, BRTS Rd, near Setubandh Hills, Surat 395006
                </p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
