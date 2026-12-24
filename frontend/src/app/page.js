import { Suspense } from 'react';

export const dynamic = 'force-dynamic';

import { getShowroomCarsServer } from '@/lib/fetchCarsServer';
import HeroSection from '@/components/HeroSection';
import VelocityMarquee from '@/components/kinetic/VelocityMarquee';
import FleetGridSection from '@/components/FleetGridSection';
import ShowroomVideo from '@/components/ShowroomVideo';
import CompareRaceSection from '@/components/CompareRaceSection';
import EmiStudioSection from '@/components/EmiStudioSection';
import WhyChooseUs from '@/components/static/WhyChooseUs';
import PromoBannersServer from '@/components/server/PromoBannersServer';
import TestimonialsServer from '@/components/server/TestimonialsServer';
import CustomerReviewReels from '@/components/CustomerReviewReels';
import DynamicGoogleReviews from '@/components/client/DynamicGoogleReviews';

import BannerSkeleton from '@/components/skeletons/BannerSkeleton';
import TestimonialSkeleton from '@/components/skeletons/TestimonialSkeleton';
import GoogleReviewsSkeleton from '@/components/skeletons/GoogleReviewsSkeleton';

export const metadata = {
  title: 'Hariram Cars | Top Car Dealer for Second-Hand Cars in Surat',
  description:
    'Welcome to Hariram Motors (Hariram Cars). Buy or sell second-hand motors and certified pre-owned cars in Surat. Get the best deals from a trusted car dealer.',
  alternates: { canonical: 'https://www.hariramcars.com/' },
  openGraph: {
    title: 'Hariram Cars | Top Car Dealer for Second-Hand Cars in Surat',
    description:
      'Welcome to Hariram Motors (Hariram Cars). Buy or sell second-hand motors and certified pre-owned cars in Surat.',
    url: 'https://www.hariramcars.com/',
    images: [{ url: '/logo-512.jpg', width: 1200, height: 630 }],
  },
};

export default async function HomePage() {
  const cars = await getShowroomCarsServer(24);

  return (
    <div className="bg-canvas text-ink">
      {/* 01 — REEL 2: HERO SHOWROOM SLIDER WITH GIANT WORDMARK & SCROLL-SPLIT PARALLAX */}
      <HeroSection cars={cars} />

      {/* KINETIC ROYAL PURPLE TRUST RIBBON */}
      <VelocityMarquee variant="ribbon" />

      {/* 02 — REEL 2: FILTERABLE FLEET GRID WITH OVERSIZED WATERMARK YEARS */}
      <FleetGridSection cars={cars} />

      {/* 03 — REEL 1: DARK CINEMA EXPANDING SHOWROOM VIRTUAL TOUR */}
      <ShowroomVideo />

      {/* 04 — REEL 1: PLAYABLE 2-CAR HEAD-TO-HEAD DRAG RACE ("Pick two. Settle it.") */}
      <CompareRaceSection cars={cars} />

      {/* 05 — REEL 1 + REEL 2: SPLIT LIVE-PREVIEW EMI STUDIO + 1-TAP WHATSAPP */}
      <EmiStudioSection cars={cars} />

      {/* 06 — REEL 2: STICKY STACKED BOLD COLOR-BLOCK FEATURE CARDS */}
      <WhyChooseUs />

      {/* PROMOTIONAL BANNERS (Live from backend) */}
      <Suspense fallback={<BannerSkeleton />}>
        <PromoBannersServer />
      </Suspense>

      {/* OWNER REVIEW REELS (Dual-speed vertical parallax) */}
      <CustomerReviewReels />

      {/* GOOGLE REVIEWS WALL (Dual counter-moving tracks) */}
      <Suspense fallback={<GoogleReviewsSkeleton />}>
        <DynamicGoogleReviews />
      </Suspense>

      {/* HAPPY DELIVERIES GALLERY (Live from backend) */}
      <Suspense fallback={<TestimonialSkeleton />}>
        <TestimonialsServer />
      </Suspense>
    </div>
  );
}
