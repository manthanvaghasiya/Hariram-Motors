'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import dynamic from 'next/dynamic';
import {
  ArrowLeft,
  ArrowUpRight,
  Maximize2,
  Calendar,
  Gauge,
  Fuel,
  Settings2,
  User,
  ShieldCheck,
  MessageCircle,
  Phone,
  ChevronLeft,
  ChevronRight,
  Share2,
  Download,
  X,
} from 'lucide-react';
import { toast } from 'sonner';
import {
  formatPrice,
  formatKms,
  getOptimizedImage,
  getCarInquiryLink,
  generateBlurPlaceholder,
  extractImageUrl,
} from '@/lib/utils';
import imagekitLoader from '@/lib/imagekitLoader';
import CarCard from '@/components/CarCard';
import { Badge } from '@/components/ui/badge';

const EmiCalculator = dynamic(() => import('@/components/EmiCalculator'), { ssr: false });

export default function CarDetailPageClient({ initialCar, initialSimilarCars }) {
  const router = useRouter();
  const [car] = useState(initialCar);
  const [similarCars] = useState(initialSimilarCars || []);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [visiblePhotoCount, setVisiblePhotoCount] = useState(10);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);
  const [loadedImages, setLoadedImages] = useState({});
  const rightColumnRef = useRef(null);

  const images = car?.images || [];

  useEffect(() => {
    if (!isLightboxOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setIsLightboxOpen(false);
      if (e.key === 'ArrowLeft') {
        setActiveImageIdx((p) => (p === 0 ? images.length - 1 : p - 1));
      }
      if (e.key === 'ArrowRight') {
        setActiveImageIdx((p) => (p === images.length - 1 ? 0 : p + 1));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [isLightboxOpen, images.length]);

  const onTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };
  const onTouchMove = (e) => setTouchEnd(e.targetTouches[0].clientX);
  const onTouchEnd = () => {
    if (!touchStart || !touchEnd || images.length < 2) return;
    const distance = touchStart - touchEnd;
    if (distance > 50) {
      setActiveImageIdx((prev) => {
        const next = prev === images.length - 1 ? 0 : prev + 1;
        if (next >= 8) setVisiblePhotoCount(images.length);
        return next;
      });
    } else if (distance < -50) {
      setActiveImageIdx((prev) => {
        const next = prev === 0 ? images.length - 1 : prev - 1;
        if (next >= 8) setVisiblePhotoCount(images.length);
        return next;
      });
    }
  };

  if (!car) {
    return (
      <div className="min-h-screen bg-canvas pt-40 pb-24 px-4 text-center">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-champagne mb-4">
          Listing Unavailable
        </p>
        <h1 className="text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-ink mb-4">
          Vehicle not found
        </h1>
        <p className="text-sm text-ink-muted max-w-md mx-auto mb-8">
          This vehicle may have been sold or removed from our active collection.
        </p>
        <Link
          href="/catalog"
          className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-7 text-sm font-semibold text-canvas"
        >
          Back to Collection
        </Link>
      </div>
    );
  }

  const displayYear = car.registerYear || car.year;
  const title = `${car.make} ${car.model}${displayYear ? ` (${displayYear})` : ''}`.trim();
  const isSold = car.status === 'sold';

  const specialBadgeNames = ['Certified', 'Peti-pack', 'Valid Vimo'];
  const photoBadges = [];
  let isLoanAvailable = car.loanAvailable;

  if (Array.isArray(car.badges) && car.badges.length > 0) {
    photoBadges.push(...car.badges.filter((b) => specialBadgeNames.includes(b)));
  } else {
    (car.features || []).forEach((feat) => {
      if (typeof feat === 'string') {
        if (specialBadgeNames.some((b) => feat.toLowerCase().includes(b.toLowerCase()))) {
          if (!photoBadges.includes(feat)) photoBadges.push(feat);
        } else if (feat.toLowerCase().includes('loan available')) {
          isLoanAvailable = true;
        }
      }
    });
  }

  const normalizedFeatures = [];
  (car.features || []).forEach((feat) => {
    if (typeof feat === 'string') {
      const isBadge =
        specialBadgeNames.some((b) => feat.toLowerCase().includes(b.toLowerCase())) ||
        feat.toLowerCase().includes('loan available');
      if (!isBadge) normalizedFeatures.push({ key: feat, value: '' });
    } else if (typeof feat === 'object' && feat.key) {
      normalizedFeatures.push(feat);
    }
  });

  const handleShareImages = async (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (!images.length) {
      toast.error('No images available');
      return;
    }
    const toastId = toast.loading('Preparing photos...');
    try {
      const filesArray = [];
      for (let i = 0; i < Math.min(images.length, 10); i++) {
        const res = await fetch(getOptimizedImage(extractImageUrl(images[i]), 800));
        const blob = await res.blob();
        filesArray.push(
          new File([blob], `${car.make}-${car.model}-${i + 1}.jpg`, {
            type: blob.type || 'image/jpeg',
          })
        );
      }
      if (navigator.canShare && navigator.canShare({ files: filesArray })) {
        await navigator.share({ files: filesArray, title, text: `Check out this ${title}` });
        toast.success('Photos shared', { id: toastId });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        toast.success('Vehicle link copied to clipboard', { id: toastId });
      }
    } catch (error) {
      if (error.name !== 'AbortError') toast.error('Could not share photos', { id: toastId });
      else toast.dismiss(toastId);
    }
  };

  const handleDownloadImages = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (!images.length) {
      toast.error('No images available');
      return;
    }
    toast.success('Downloading gallery photos...');
    images.forEach((img, i) => {
      setTimeout(async () => {
        const url = extractImageUrl(img);
        try {
          const res = await fetch(getOptimizedImage(url, 1200));
          const blob = await res.blob();
          const blobUrl = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = blobUrl;
          link.download = `${car.make}-${car.model}-${i + 1}.jpg`;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          URL.revokeObjectURL(blobUrl);
        } catch {
          const link = document.createElement('a');
          link.href = getOptimizedImage(url, 1200);
          link.download = `${car.make}-${car.model}-${i + 1}.jpg`;
          link.target = '_blank';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        }
      }, i * 500);
    });
  };

  const specs = [
    { icon: Calendar, label: 'Mfg. Year', value: car.year || 'N/A' },
    { icon: Gauge, label: 'Kilometers', value: car.kms ? formatKms(car.kms) : 'N/A' },
    { icon: Fuel, label: 'Fuel Type', value: car.fuelType || 'N/A' },
    { icon: Settings2, label: 'Transmission', value: car.transmission || 'N/A' },
    { icon: User, label: 'Ownership', value: car.owners || '1st Owner' },
    { icon: ShieldCheck, label: 'Insurance', value: car.insurance || 'N/A' },
  ];

  return (
    <div className="min-h-screen bg-canvas text-ink pt-26 md:pt-30 pb-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Top Utility Bar */}
        <div className="flex items-center justify-between gap-4 pb-6 mb-8 border-b border-line">
          <button
            type="button"
            onClick={() => router.back()}
            className="inline-flex h-10 items-center gap-2 rounded-full border border-line px-4 text-xs sm:text-sm font-medium text-ink-muted hover:border-line-strong hover:text-ink transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Collection</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleShareImages}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-line px-4 text-xs sm:text-sm font-medium text-ink hover:border-line-strong transition-colors cursor-pointer"
            >
              <Share2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Share</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadImages}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-line px-4 text-xs sm:text-sm font-medium text-ink hover:border-line-strong transition-colors cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Save Photos</span>
            </button>
          </div>
        </div>

        {/* Main 2-Column Dossier */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left: Gallery + Narrative + EMI */}
          <div className="lg:col-span-7 space-y-8 min-w-0">
            {/* Gallery Stage */}
            <div className="space-y-3">
              <div
                onClick={() => images.length > 0 && setIsLightboxOpen(true)}
                className="relative aspect-[4/3] sm:aspect-[16/10] w-full rounded-3xl overflow-hidden border border-line bg-surface-elevated cursor-pointer group"
              >
                {images.length > 0 ? (
                  <>
                    {images.map((img, idx) => {
                      if (Math.abs(idx - activeImageIdx) > 1 && idx !== activeImageIdx) return null;
                      return (
                        <Image
                          loader={imagekitLoader}
                          key={idx}
                          src={getOptimizedImage(extractImageUrl(img), 1200, 80)}
                          alt={`${title} view ${idx + 1}`}
                          fill
                          sizes="(max-width: 1024px) 100vw, 60vw"
                          placeholder="blur"
                          blurDataURL={generateBlurPlaceholder()}
                          priority={idx === 0 && activeImageIdx === 0}
                          className={`object-contain transition-opacity duration-500 ${
                            idx === activeImageIdx ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                          }`}
                        />
                      );
                    })}

                    <div className="absolute top-4 left-4 z-20 font-mono text-[11px] rounded-full border border-white/15 bg-black/65 backdrop-blur-md px-3 py-1 text-[#f4f1ea] tabular-nums">
                      {activeImageIdx + 1} / {images.length}
                    </div>

                    <button
                      type="button"
                      aria-label="Open fullscreen gallery"
                      onClick={(e) => {
                        e.stopPropagation();
                        setIsLightboxOpen(true);
                      }}
                      className="absolute bottom-4 right-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/65 text-white backdrop-blur-md hover:bg-black/85 transition-colors cursor-pointer"
                    >
                      <Maximize2 className="h-4 w-4" />
                    </button>

                    {images.length > 1 && (
                      <>
                        <button
                          type="button"
                          aria-label="Previous photo"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveImageIdx((prev) => {
                              const next = prev === 0 ? images.length - 1 : prev - 1;
                              if (next >= 8) setVisiblePhotoCount(images.length);
                              return next;
                            });
                          }}
                          className="absolute left-3 top-1/2 -translate-y-1/2 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-md opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity cursor-pointer"
                        >
                          <ChevronLeft className="h-5 w-5" />
                        </button>
                        <button
                          type="button"
                          aria-label="Next photo"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveImageIdx((prev) => {
                              const next = prev === images.length - 1 ? 0 : prev + 1;
                              if (next >= 8) setVisiblePhotoCount(images.length);
                              return next;
                            });
                          }}
                          className="absolute right-3 top-1/2 -translate-y-1/2 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/60 text-white backdrop-blur-md opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity cursor-pointer"
                        >
                          <ChevronRight className="h-5 w-5" />
                        </button>
                      </>
                    )}
                  </>
                ) : (
                  <div className="flex h-full w-full items-center justify-center font-mono text-xs uppercase tracking-widest text-ink-subtle">
                    No Photos Available
                  </div>
                )}

                {isSold && (
                  <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-black/35">
                    <span className="rounded-full border border-red-400/60 bg-red-950/85 px-8 py-3 font-mono text-2xl font-semibold tracking-[0.2em] text-red-200 uppercase backdrop-blur-md">
                      Sold
                    </span>
                  </div>
                )}
              </div>

              {/* Thumbnail Strip */}
              {images.length > 1 && (
                <div
                  onScroll={(e) => {
                    const { scrollLeft, scrollWidth, clientWidth } = e.currentTarget;
                    if (scrollLeft + clientWidth >= scrollWidth - 120 && visiblePhotoCount < images.length) {
                      setVisiblePhotoCount(images.length);
                    }
                  }}
                  className="flex gap-2.5 overflow-x-auto pb-1 hide-scrollbar snap-x"
                >
                  {images.slice(0, visiblePhotoCount).map((img, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      aria-label={`View photo ${idx + 1}`}
                      className={`relative shrink-0 w-24 sm:w-28 aspect-[4/3] rounded-xl overflow-hidden border transition-all snap-start cursor-pointer ${
                        activeImageIdx === idx
                          ? 'border-champagne opacity-100 ring-1 ring-champagne'
                          : 'border-line opacity-60 hover:opacity-100'
                      }`}
                    >
                      <Image
                        loader={imagekitLoader}
                        src={getOptimizedImage(extractImageUrl(img), 240, 70)}
                        alt={`${title} thumbnail ${idx + 1}`}
                        fill
                        sizes="112px"
                        loading="lazy"
                        placeholder="blur"
                        blurDataURL={generateBlurPlaceholder()}
                        className="object-cover"
                      />
                    </button>
                  ))}
                  {visiblePhotoCount < images.length && (
                    <button
                      type="button"
                      onClick={() => setVisiblePhotoCount(images.length)}
                      className="shrink-0 w-24 sm:w-28 aspect-[4/3] rounded-xl border border-dashed border-line-strong bg-surface-subtle/50 flex flex-col items-center justify-center font-mono text-[10px] uppercase tracking-wider text-ink-muted hover:border-champagne hover:text-champagne cursor-pointer"
                    >
                      +{images.length - visiblePhotoCount} More
                    </button>
                  )}
                </div>
              )}
            </div>

            {/* Description & Specifications */}
            <div className="rounded-3xl border border-line bg-surface-elevated p-6 sm:p-8 md:p-10 space-y-8">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-champagne mb-2">
                  Vehicle Overview
                </p>
                <h2 className="text-2xl font-semibold tracking-[-0.02em] text-ink mb-4">
                  About this automobile
                </h2>
                <p className="text-sm sm:text-[15px] leading-relaxed text-ink-muted whitespace-pre-wrap">
                  {car.description ||
                    `Meticulously inspected and presented by Hariram Motors, this ${title} combines everyday comfort with verified provenance and transparent documentation.`}
                </p>
              </div>

              {normalizedFeatures.length > 0 && (
                <div className="pt-8 border-t border-line">
                  <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-subtle mb-5">
                    Key Specifications &amp; Highlights
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {normalizedFeatures.map((feat, i) => (
                      <div
                        key={i}
                        className="rounded-2xl border border-line bg-canvas p-4 flex flex-col gap-1"
                      >
                        <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-subtle">
                          {feat.key}
                        </span>
                        <span className="text-sm font-semibold text-ink">
                          {feat.value || 'Included'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Interactive EMI Calculator */}
            <EmiCalculator carPrice={car.price || 1000000} />
          </div>

          {/* Right: Sticky Concierge Dossier */}
          <div className="lg:col-span-5">
            <div ref={rightColumnRef} className="lg:sticky lg:top-28 space-y-6">
              <div className="rounded-3xl border border-line bg-surface-elevated p-6 sm:p-8 space-y-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="default">Certified Pre-Owned</Badge>
                    {(car.registration || car.registrationState) && (
                      <Badge variant="champagne">
                        RTO {car.registration || car.registrationState}
                      </Badge>
                    )}
                    {isSold && <Badge variant="sold">Sold</Badge>}
                  </div>

                  <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.08] text-ink">
                    {title}
                  </h1>

                  <p className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-champagne tabular-nums">
                    {formatPrice(car.price)}
                  </p>

                  {(photoBadges.length > 0 || isLoanAvailable) && (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {photoBadges.map((badge, i) => (
                        <Badge key={i} variant="iris">
                          <ShieldCheck className="h-3 w-3" />
                          {badge}
                        </Badge>
                      ))}
                      {isLoanAvailable && (
                        <Badge variant="verified">Loan Available</Badge>
                      )}
                    </div>
                  )}
                </div>

                {/* Spec Grid */}
                <div className="grid grid-cols-2 border-t border-l border-line rounded-2xl overflow-hidden bg-canvas">
                  {specs.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.label}
                        className="border-b border-r border-line p-4 flex items-start gap-3"
                      >
                        <Icon className="h-4 w-4 text-champagne shrink-0 mt-0.5" strokeWidth={1.6} />
                        <div className="min-w-0">
                          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-subtle mb-0.5">
                            {item.label}
                          </p>
                          <p className="text-sm font-semibold text-ink truncate tabular-nums">
                            {item.value}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Actions */}
                <div className="space-y-3 pt-1">
                  <a
                    href={getCarInquiryLink(car, process.env.NEXT_PUBLIC_WHATSAPP || '+919898558222')}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => isSold && e.preventDefault()}
                    className={`flex h-13 w-full items-center justify-center gap-2 rounded-full text-sm font-semibold transition-all ${
                      isSold
                        ? 'bg-surface-subtle text-ink-subtle border border-line cursor-not-allowed'
                        : 'bg-[#25D366] text-[#051b0c] hover:bg-[#1ebe5b]'
                    }`}
                  >
                    <MessageCircle className="h-4 w-4" />
                    {isSold ? 'Vehicle Sold' : 'Reserve / Chat on WhatsApp'}
                  </a>

                  <a
                    href="tel:+919898558222"
                    className="flex h-13 w-full items-center justify-center gap-2 rounded-full border border-line-strong bg-transparent text-sm font-semibold text-ink hover:border-champagne hover:text-champagne transition-colors"
                  >
                    <Phone className="h-4 w-4" />
                    Call Showroom · +91 98985 58222
                  </a>
                </div>

                {/* Guarantee Strip */}
                <div className="flex items-start gap-3 rounded-2xl border border-line bg-canvas p-4">
                  <ShieldCheck className="h-5 w-5 text-champagne shrink-0 mt-0.5" strokeWidth={1.6} />
                  <div>
                    <p className="text-sm font-semibold text-ink">Hariram Certified Assurance</p>
                    <p className="text-xs text-ink-muted mt-0.5">
                      100+ point inspection, genuine odometer, and full RC transfer support.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Similar Vehicles */}
        {similarCars.length > 0 && (
          <section className="mt-20 pt-16 border-t border-line">
            <div className="flex items-end justify-between gap-4 mb-10">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-champagne mb-2">
                  Continue Exploring
                </p>
                <h2 className="text-3xl font-semibold tracking-[-0.03em] text-ink">
                  Similar{' '}
                  <span className="font-editorial italic font-normal text-champagne-gradient">
                    vehicles.
                  </span>
                </h2>
              </div>
              <Link
                href={`/catalog?make=${car.make}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-champagne transition-colors"
              >
                More {car.make}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 md:gap-6">
              {similarCars.map((similarCar) => (
                <CarCard key={similarCar._id} car={similarCar} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Fullscreen Lightbox */}
      {isLightboxOpen && images.length > 0 && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Vehicle photo gallery"
          className="fixed inset-0 z-[9999] bg-black/96 backdrop-blur-xl flex items-center justify-center"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          <button
            type="button"
            aria-label="Close gallery"
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-6 left-6 z-50 inline-flex h-10 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 text-xs font-mono uppercase tracking-wider text-white hover:bg-white/20 cursor-pointer"
          >
            <X className="h-4 w-4" />
            Close
          </button>

          <div className="absolute top-6 right-6 z-50 flex items-center gap-2">
            <button
              type="button"
              onClick={handleShareImages}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 text-xs font-mono uppercase tracking-wider text-white hover:bg-white/20 cursor-pointer"
            >
              <Share2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Share</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadImages}
              className="inline-flex h-10 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 text-xs font-mono uppercase tracking-wider text-white hover:bg-white/20 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Save</span>
            </button>
          </div>

          {images.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous image"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveImageIdx((p) => (p === 0 ? images.length - 1 : p - 1));
                }}
                className="hidden md:inline-flex absolute left-8 top-1/2 -translate-y-1/2 z-50 h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20 cursor-pointer"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveImageIdx((p) => (p === images.length - 1 ? 0 : p + 1));
                }}
                className="hidden md:inline-flex absolute right-8 top-1/2 -translate-y-1/2 z-50 h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20 cursor-pointer"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <div className="relative w-full h-full max-w-6xl max-h-[82vh] mx-4">
            {images.map((img, idx) => {
              if (Math.abs(idx - activeImageIdx) > 1 && idx !== activeImageIdx) return null;
              return (
                <div
                  key={idx}
                  className={`absolute inset-0 transition-opacity duration-300 ${
                    idx === activeImageIdx ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                  }`}
                >
                  {!loadedImages[idx] && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="h-8 w-8 rounded-full border-2 border-white/20 border-t-[#a78bfa] animate-spin" />
                    </div>
                  )}
                  <Image
                    loader={imagekitLoader}
                    src={getOptimizedImage(extractImageUrl(img), 1600, 85)}
                    alt={`${title} fullscreen ${idx + 1}`}
                    fill
                    sizes="100vw"
                    className="object-contain"
                    priority={idx === activeImageIdx}
                    onLoad={() => setLoadedImages((p) => ({ ...p, [idx]: true }))}
                    onError={() => setLoadedImages((p) => ({ ...p, [idx]: true }))}
                  />
                </div>
              );
            })}
          </div>

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-50 rounded-full border border-white/15 bg-black/70 px-5 py-2 font-mono text-xs text-white/90 tabular-nums backdrop-blur-md">
            {activeImageIdx + 1} / {images.length}
          </div>
        </div>
      )}
    </div>
  );
}
