'use client';

import Link from 'next/link';
import { ArrowUpRight, Share2, Send, Download, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';
import CarImage from './CarImage';
import SpotlightCard from './kinetic/SpotlightCard';
import { Badge } from '@/components/ui/badge';
import {
  formatPrice,
  formatKms,
  getOptimizedImage,
  getCarInquiryLink,
  extractImageUrl,
} from '@/lib/utils';

export default function CarCard({ car, priority = false }) {
  if (!car) return null;

  const displayYear = car.registerYear || car.year;
  const title = `${car.make} ${car.model}`.trim();
  const images = car.images || [];
  const imageUrl = images.length > 0 ? extractImageUrl(images[0]) : null;
  const isSold = car.status === 'sold';

  const targetBadges = ['Certified', 'Peti-pack', 'Valid Vimo'];
  const photoBadges = [];
  if (Array.isArray(car.badges)) {
    photoBadges.push(...car.badges.filter((b) => targetBadges.includes(b)));
  } else if (Array.isArray(car.features)) {
    photoBadges.push(
      ...car.features.filter(
        (f) =>
          typeof f === 'string' &&
          targetBadges.some((tag) => f.toLowerCase().includes(tag.toLowerCase()))
      )
    );
  }

  const copyFallback = (url) => {
    navigator.clipboard.writeText(url);
    toast.success('Vehicle link copied to clipboard');
  };

  const handleShare = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    const shareUrl = `${window.location.origin}/catalog/${car.slug}`;
    const shareTitle = `${title}${displayYear ? ` (${displayYear})` : ''}`;
    const shareText = `Hariram Motors — ${shareTitle}\nPrice: ${formatPrice(car.price)}`;

    if (navigator.share) {
      try {
        await navigator.share({ title: shareTitle, text: shareText, url: shareUrl });
      } catch (err) {
        if (err.name !== 'AbortError') copyFallback(shareUrl);
      }
    } else {
      copyFallback(shareUrl);
    }
  };

  const handleShareImages = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!images.length) return toast.error('No images available');
    const toastId = toast.loading('Preparing photos...');
    const shareTitle = `${title}${displayYear ? ` (${displayYear})` : ''}`;

    try {
      const filesArray = [];
      for (let i = 0; i < Math.min(images.length, 10); i++) {
        const res = await fetch(getOptimizedImage(extractImageUrl(images[i]), 800));
        const blob = await res.blob();
        filesArray.push(
          new File([blob], `${car.make}-${car.model}-image-${i + 1}.jpg`, {
            type: blob.type || 'image/jpeg',
          })
        );
      }
      if (navigator.canShare && navigator.canShare({ files: filesArray })) {
        await navigator.share({
          files: filesArray,
          title: shareTitle,
          text: `Check out this ${shareTitle}`,
        });
        toast.success('Photos shared', { id: toastId });
      } else {
        toast.error('Direct photo sharing unavailable on this device.', { id: toastId });
      }
    } catch (error) {
      if (error.name !== 'AbortError') toast.error('Failed to share images', { id: toastId });
      else toast.dismiss(toastId);
    }
  };

  const handleDownloadImages = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!images.length) return toast.error('No images available');
    toast.success('Downloading vehicle photos...');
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

  return (
    <SpotlightCard
      maxTilt={5.5}
      cursorLabel="VIEW"
      className="atelier-card group flex flex-col w-full h-full rounded-2xl overflow-hidden"
    >
      <Link
        href={`/catalog/${car.slug}`}
        className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne"
        aria-label={`View details of ${title}${displayYear ? ` ${displayYear}` : ''}`}
      />

      {/* Image Frame */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface-subtle">
        <CarImage
          src={imageUrl ? getOptimizedImage(imageUrl, 640) : null}
          alt={`${title}${displayYear ? ` (${displayYear})` : ''}`}
          priority={priority}
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover object-[50%_82%] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-107"
        />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 via-black/15 to-transparent" />

        <div className="absolute top-2.5 left-2.5 md:top-3.5 md:left-3.5 z-10 flex flex-wrap gap-1.5 max-w-[75%]">
          {isSold ? (
            <Badge variant="sold">Sold</Badge>
          ) : (
            photoBadges.slice(0, 2).map((badge, i) => (
              <Badge key={i} variant="glass">
                <span className="h-1.5 w-1.5 rounded-full bg-[#a78bfa]" />
                {badge}
              </Badge>
            ))
          )}
        </div>

        <div className="absolute top-2.5 right-2.5 md:top-3.5 md:right-3.5 z-20 flex flex-col gap-1.5 pointer-events-auto">
          <button
            type="button"
            onClick={handleShare}
            aria-label={`Share ${title}`}
            className="inline-flex h-8 w-8 md:h-9 md:w-9 items-center justify-center rounded-full bg-black/55 hover:bg-black/85 text-white border border-white/15 backdrop-blur-md transition-all cursor-pointer"
          >
            <Share2 className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={handleShareImages}
            aria-label={`Share ${title} photos`}
            className="hidden md:inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/55 hover:bg-black/85 text-white border border-white/15 backdrop-blur-md transition-all opacity-0 group-hover:opacity-100 focus-visible:opacity-100 cursor-pointer"
          >
            <Send className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={handleDownloadImages}
            aria-label={`Download ${title} photos`}
            className="hidden md:inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/55 hover:bg-black/85 text-white border border-white/15 backdrop-blur-md transition-all opacity-0 group-hover:opacity-100 focus-visible:opacity-100 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
          </button>
        </div>

        {displayYear && (
          <div className="pointer-events-none absolute bottom-2.5 left-2.5 md:bottom-3.5 md:left-3.5 z-10 font-mono text-[10px] tracking-[0.14em] text-[#f4f1ea]/90 tabular-nums">
            {displayYear}
          </div>
        )}
      </div>

      {/* Metadata Body */}
      <div className="flex flex-1 flex-col p-3.5 sm:p-4 md:p-5">
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <h3
            className="truncate text-[14px] sm:text-[16px] md:text-[17px] font-semibold tracking-[-0.015em] text-ink group-hover:text-champagne transition-colors"
            title={title}
          >
            {title}
          </h3>
          <ArrowUpRight className="hidden sm:block h-4 w-4 shrink-0 text-ink-subtle group-hover:text-champagne transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 mt-0.5" />
        </div>

        <p className="text-[11px] sm:text-xs text-ink-muted truncate tabular-nums">
          {[car.fuelType || 'N/A', car.transmission || 'N/A', car.kms ? formatKms(car.kms) : null]
            .filter(Boolean)
            .join(' · ')}
        </p>

        <div className="mt-auto pt-3.5 sm:pt-4 border-t border-line flex flex-col gap-3">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-base sm:text-lg md:text-[20px] font-semibold tracking-[-0.02em] text-ink tabular-nums">
              {formatPrice(car.price)}
            </span>
            {car.loanAvailable && !isSold && (
              <span className="hidden sm:inline font-mono text-[9px] uppercase tracking-[0.12em] text-verified">
                Loan OK
              </span>
            )}
          </div>

          <div className="relative z-20 flex items-center gap-2 pointer-events-none">
            <span className="flex-1 inline-flex h-9 sm:h-10 items-center justify-center rounded-full border border-line-strong text-[11px] sm:text-xs font-semibold text-ink group-hover:bg-ink group-hover:text-canvas group-hover:border-ink transition-colors">
              Details
            </span>
            {!isSold && (
              <a
                href={getCarInquiryLink(car, process.env.NEXT_PUBLIC_WHATSAPP || '+919898558222')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`Inquire about ${title} on WhatsApp`}
                className="pointer-events-auto inline-flex h-9 w-9 sm:h-10 sm:w-auto sm:px-3.5 items-center justify-center gap-1.5 rounded-full border border-verified/35 bg-verified-soft text-verified hover:bg-[#25D366] hover:text-[#051b0c] hover:border-[#25D366] text-xs font-semibold transition-colors shrink-0"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Chat</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </SpotlightCard>
  );
}
