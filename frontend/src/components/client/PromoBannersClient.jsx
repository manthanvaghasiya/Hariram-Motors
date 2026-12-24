'use client';

import { useCallback, useState } from 'react';
import Image from 'next/image';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

export default function PromoBannersClient({ banners }) {
  const [isPaused, setIsPaused] = useState(false);
  const [bannerRef, bannerApi] = useEmblaCarousel(
    { loop: true },
    [Autoplay({ delay: 5000, stopOnInteraction: false })]
  );

  const scrollBannerPrev = useCallback(() => bannerApi?.scrollPrev(), [bannerApi]);
  const scrollBannerNext = useCallback(() => bannerApi?.scrollNext(), [bannerApi]);

  const toggleAutoplay = useCallback(() => {
    const plugin = bannerApi?.plugins()?.autoplay;
    if (!plugin) return;
    if (isPaused) {
      plugin.play();
      setIsPaused(false);
    } else {
      plugin.stop();
      setIsPaused(true);
    }
  }, [bannerApi, isPaused]);

  if (!banners || banners.length === 0) return null;

  return (
    <section className="py-16 md:py-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-end justify-between gap-4 mb-10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-champagne mb-3 flex items-center gap-2.5">
              <span className="h-px w-6 bg-champagne" aria-hidden="true" />
              Offers &amp; Editions
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-ink">
              Featured{' '}
              <span className="font-editorial italic font-normal text-champagne-gradient">
                highlights.
              </span>
            </h2>
          </div>

          {banners.length > 2 && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleAutoplay}
                aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink-muted hover:border-line-strong hover:text-ink transition-colors cursor-pointer"
              >
                {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={scrollBannerPrev}
                aria-label="Previous offer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink hover:border-line-strong transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={scrollBannerNext}
                aria-label="Next offer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink hover:border-line-strong transition-colors cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {banners.length === 1 ? (
          <div className="relative rounded-3xl overflow-hidden border border-line bg-surface-elevated">
            {banners[0].link ? (
              <a href={banners[0].link} className="block w-full">
                <Image src={banners[0].desktopImageUrl} alt="Hariram Motors offer" width={1920} height={800} className="w-full h-auto hidden sm:block" />
                <Image src={banners[0].mobileImageUrl} alt="Hariram Motors offer" width={800} height={800} className="w-full h-auto sm:hidden" />
              </a>
            ) : (
              <>
                <Image src={banners[0].desktopImageUrl} alt="Hariram Motors offer" width={1920} height={800} className="w-full h-auto hidden sm:block" />
                <Image src={banners[0].mobileImageUrl} alt="Hariram Motors offer" width={800} height={800} className="w-full h-auto sm:hidden" />
              </>
            )}
          </div>
        ) : banners.length === 2 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {banners.map((b) => (
              <div key={b._id} className="relative rounded-3xl overflow-hidden border border-line bg-surface-elevated">
                {b.link ? (
                  <a href={b.link} className="block w-full">
                    <Image src={b.desktopImageUrl} alt="Hariram Motors offer" width={1200} height={500} className="w-full h-auto hidden sm:block" />
                    <Image src={b.mobileImageUrl} alt="Hariram Motors offer" width={600} height={600} className="w-full h-auto sm:hidden" />
                  </a>
                ) : (
                  <>
                    <Image src={b.desktopImageUrl} alt="Hariram Motors offer" width={1200} height={500} className="w-full h-auto hidden sm:block" />
                    <Image src={b.mobileImageUrl} alt="Hariram Motors offer" width={600} height={600} className="w-full h-auto sm:hidden" />
                  </>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="overflow-hidden rounded-3xl border border-line bg-surface-elevated" ref={bannerRef}>
            <div className="flex">
              {banners.map((b) => (
                <div key={b._id} className="flex-[0_0_100%] min-w-0">
                  {b.link ? (
                    <a href={b.link} className="block w-full">
                      <Image src={b.desktopImageUrl} alt="Hariram Motors offer" width={1200} height={500} className="w-full h-auto hidden sm:block" />
                      <Image src={b.mobileImageUrl} alt="Hariram Motors offer" width={600} height={600} className="w-full h-auto sm:hidden" />
                    </a>
                  ) : (
                    <>
                      <Image src={b.desktopImageUrl} alt="Hariram Motors offer" width={1200} height={500} className="w-full h-auto hidden sm:block" />
                      <Image src={b.mobileImageUrl} alt="Hariram Motors offer" width={600} height={600} className="w-full h-auto sm:hidden" />
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
