'use client';

import { useRef, useEffect } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import ReelVideo from '@/components/ReelVideo';

const VIDEOS = [
  { src: 'https://youtube.com/shorts/obMCnOQtSIc', name: 'Bhimabhai Shamla', car: 'Creta 2020' },
  { src: 'https://youtube.com/shorts/s4GQFcr5N3U', name: 'Ajudiya Rameshbhai', car: 'Endeavour 2018' },
  { src: 'https://youtube.com/shorts/VFzbWXDlLRU', name: 'Arjunbhai Kavithiya', car: 'Slavia 2022' },
  { src: 'https://youtube.com/shorts/GsbKxLgV7Vs', name: 'Natha Ram', car: 'Brezza 2020' },
  { src: 'https://youtube.com/shorts/wUQRlONdDnw', name: 'Der Rajubhai', car: 'Verna 2021' },
];

export default function CustomerDeliveryReels() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const colEvenY = useTransform(scrollYProgress, [0, 1], [32, -32]);
  const colOddY = useTransform(scrollYProgress, [0, 1], [-26, 26]);

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'start', slidesToScroll: 1 });

  useEffect(() => {
    if (!emblaApi) return;
    const handleSlide = () => window.dispatchEvent(new CustomEvent('stop-all-reels'));
    emblaApi.on('select', handleSlide);
    return () => emblaApi.off('select', handleSlide);
  }, [emblaApi]);

  return (
    <section ref={sectionRef} className="py-24 md:py-32 bg-surface-elevated border-y border-line overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 md:mb-16">
          <div className="max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-champagne mb-4">
              Key Handovers
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] leading-[1.06] text-ink">
              Moments of{' '}
              <span className="font-editorial italic font-normal text-champagne-gradient">
                delivery.
              </span>
            </h2>
          </div>

          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => emblaApi?.scrollPrev()}
              aria-label="Previous delivery reels"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink hover:border-line-strong hover:bg-surface-subtle transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => emblaApi?.scrollNext()}
              aria-label="Next delivery reels"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink hover:border-line-strong hover:bg-surface-subtle transition-colors cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Desktop: Dual-speed vertical parallax reel wall */}
        <div className="hidden lg:grid grid-cols-5 gap-5 items-start py-6">
          {VIDEOS.map((video, index) => (
            <motion.div
              key={video.src}
              data-cursor="PLAY"
              style={{ y: index % 2 === 0 ? colEvenY : colOddY }}
              className={`will-change-transform rounded-2xl overflow-hidden border border-line bg-black aspect-[9/16] shadow-[0_20px_50px_rgba(0,0,0,0.18)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.55)] ${
                index % 2 === 1 ? 'mt-8' : ''
              }`}
            >
              <ReelVideo src={video.src} customerName={video.name} carModel={video.car} />
            </motion.div>
          ))}
        </div>

        {/* Mobile / Tablet swipe carousel */}
        <div className="lg:hidden overflow-hidden" ref={emblaRef}>
          <div className="flex -ml-4">
            {VIDEOS.map((video, index) => (
              <div
                key={index}
                className="flex-[0_0_78%] sm:flex-[0_0_44%] pl-4"
              >
                <div className="relative rounded-2xl overflow-hidden border border-line bg-black aspect-[9/16]">
                  <ReelVideo src={video.src} customerName={video.name} carModel={video.car} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
