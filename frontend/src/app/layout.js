import { Plus_Jakarta_Sans, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import AppLayoutWrapper from '@/components/AppLayoutWrapper';
import { ThemeProvider } from '@/components/ThemeProvider';
import SmoothScrollProvider from '@/components/SmoothScrollProvider';
import { Toaster as HotToaster } from 'react-hot-toast';
import { Toaster as SonnerToaster } from 'sonner';
import PwaInstallPrompt from '@/components/client/PwaInstallPrompt';
import { GoogleAnalytics } from '@next/third-parties/google';
import ClientTracker from '@/components/ClientTracker';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
  preload: true,
  weight: ['400', '500', '600', '700', '800'],
});

const instrument = Instrument_Serif({
  subsets: ['latin'],
  variable: '--font-instrument',
  display: 'swap',
  preload: true,
  weight: ['400'],
  style: ['normal', 'italic'],
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
  preload: false,
  weight: ['400', '500', '600'],
});

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#08070d' },
  ],
};

export const metadata = {
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Hariram Motors',
  },
  metadataBase: new URL('https://www.hariramcars.com/'),
  title: {
    default: 'Hariram Motors | Used & pre-owned cars in Surat',
    template: '%s | Hariram Motors',
  },
  description:
    'Browse 150+ certified used & pre-owned cars in Surat. Transparent pricing, full documentation, trusted since 2020. Hariram Motors, Varachha.',
  keywords: [
    'hariram motor',
    'hariram motors',
    'hariram cars',
    'sell car',
    'second-hand motor',
    'second-hand car',
    'car dealer',
    'used cars surat',
    'second hand cars surat',
    'pre-owned cars surat',
    'buy used car surat',
    'car dealership surat',
    'varachha used cars',
    'certified pre-owned surat',
    'Hariram Cars Surat',
    'Hariram Motor second hand cars',
    'Best used car dealer in Surat',
    'Top pre-owned car showroom in Surat',
    'Buy used cars in Varachha Surat',
    'Used car showroom near me',
    'Second hand cars in Surat',
    'Used cars for sale in Surat',
    'Pre-owned cars near me',
    'Certified second hand cars in Surat',
    'Used cars under 3 lakhs in Surat',
    'Used cars under 5 lakhs in Surat',
    'Second hand cars under 5 lakhs in Surat',
    'Used cars on loan in Surat',
    'Second hand cars with EMI options Surat',
    'Second hand CNG cars in Surat',
    'Used automatic cars for sale Surat',
    'Second hand diesel SUV in Surat',
    'Buy used Hyundai Creta in Surat',
    'Second hand Maruti Swift for sale Surat',
    'Top used car dealers in Gujarat',
    'Sell my car in Surat',
  ],
  authors: [{ name: 'Hariram Motors' }],
  creator: 'Hariram Motors',
  publisher: 'Hariram Motors',
  formatDetection: { telephone: true, email: true },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://www.hariramcars.com/',
    siteName: 'Hariram Motors',
    title: 'Hariram Motors | Used & pre-owned cars in Surat',
    description: "Surat's most trusted destination for used & pre-owned cars.",
    images: [
      {
        url: '/logo-512.jpg',
        alt: 'Hariram Motors — Verified Cars in Surat',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hariram Motors | Used & pre-owned cars in Surat',
    description: 'Buy or sell certified used & pre-owned cars in Surat.',
    images: ['/logo-512.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || '',
  },
  alternates: {
    canonical: 'https://www.hariramcars.com/',
  },
  icons: {
    icon: [
      { url: '/logo-32.jpg', sizes: '32x32', type: 'image/jpeg' },
      { url: '/logo-48.jpg', sizes: '48x48', type: 'image/jpeg' },
      { url: '/logo-96.jpg', sizes: '96x96', type: 'image/jpeg' },
      { url: '/logo-512.jpg', sizes: '192x192', type: 'image/jpeg' },
    ],
    shortcut: '/logo-48.jpg',
    apple: '/logo-512.jpg',
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${instrument.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="dark light" />
        <link rel="preconnect" href="https://pub-a9d1044a70e94eda8754293b52dfe920.r2.dev" />
        <link rel="dns-prefetch" href="https://pub-a9d1044a70e94eda8754293b52dfe920.r2.dev" />
        <link rel="preconnect" href="https://haririamcars.onrender.com" />
        <link rel="dns-prefetch" href="https://haririamcars.onrender.com" />
        <link rel="preconnect" href="https://res.cloudinary.com" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.globalDeferredPrompt = null;
              window.addEventListener('beforeinstallprompt', function(e) {
                e.preventDefault();
                window.globalDeferredPrompt = e;
              });
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              {
                '@context': 'https://schema.org',
                '@type': 'Organization',
                '@id': 'https://www.hariramcars.com/#organization',
                name: 'Hariram Motors',
                alternateName: ['Hariram Cars', 'Hariram Motor'],
                url: 'https://www.hariramcars.com/',
                logo: {
                  '@type': 'ImageObject',
                  url: 'https://www.hariramcars.com/logo.jpeg',
                },
                contactPoint: {
                  '@type': 'ContactPoint',
                  telephone: '+919898558222',
                  contactType: 'sales',
                },
                sameAs: [
                  'https://www.instagram.com/hariram_motors?igsh=MTljZmdmOXFvbHRncQ%3D%3D&utm_source=qr',
                  'https://www.facebook.com/share/192ndW3BAW/?mibextid=wwXIfr',
                  'https://youtube.com/@harirammotors?si=QgG9YbGyDO2HbCGS',
                ],
              },
              {
                '@context': 'https://schema.org',
                '@type': 'AutoDealer',
                '@id': 'https://www.hariramcars.com/#localbusiness',
                name: 'Hariram Motors',
                alternateName: ['Hariram Cars', 'Hariram Motor'],
                description:
                  'Top car dealer for second-hand motors and certified pre-owned cars in Surat, Gujarat.',
                url: 'https://www.hariramcars.com/',
                telephone: '+919898558222',
                email: 'hariramcars@gmail.com',
                foundingDate: '2020',
                priceRange: '₹₹',
                address: {
                  '@type': 'PostalAddress',
                  streetAddress: 'Simada to, Canal, BRTS Rd, near Setubandh Hills',
                  addressLocality: 'Surat',
                  addressRegion: 'Gujarat',
                  postalCode: '395006',
                  addressCountry: 'IN',
                },
                geo: {
                  '@type': 'GeoCoordinates',
                  latitude: '21.2091',
                  longitude: '72.8873',
                },
                openingHoursSpecification: [
                  {
                    '@type': 'OpeningHoursSpecification',
                    dayOfWeek: [
                      'Monday',
                      'Tuesday',
                      'Wednesday',
                      'Thursday',
                      'Friday',
                      'Saturday',
                      'Sunday',
                    ],
                    opens: '09:30',
                    closes: '20:00',
                  },
                ],
                areaServed: [
                  { '@type': 'City', name: 'Surat' },
                  { '@type': 'Place', name: 'Simada, Surat' },
                  { '@type': 'Place', name: 'Varachha, Surat' },
                  { '@type': 'Place', name: 'Adajan, Surat' },
                  { '@type': 'Place', name: 'Vesu, Surat' },
                  { '@type': 'City', name: 'Navsari' },
                  { '@type': 'City', name: 'Bharuch' },
                ],
                hasOfferCatalog: {
                  '@type': 'OfferCatalog',
                  name: 'Hariram Motors Services & Inventory',
                  itemListElement: [
                    {
                      '@type': 'Offer',
                      itemOffered: {
                        '@type': 'Service',
                        name: 'Certified Pre-Owned Cars in Surat',
                        url: 'https://www.hariramcars.com/catalog',
                      },
                    },
                    {
                      '@type': 'Offer',
                      itemOffered: {
                        '@type': 'Service',
                        name: 'Sell Your Car Now in 29 Minutes',
                        url: 'https://www.hariramcars.com/sell-your-car',
                      },
                    },
                    {
                      '@type': 'Offer',
                      itemOffered: {
                        '@type': 'Service',
                        name: 'Car Insurance & Policy Renewal',
                        url: 'https://www.hariramcars.com/insurance',
                      },
                    },
                  ],
                },
                aggregateRating: {
                  '@type': 'AggregateRating',
                  ratingValue: '4.3',
                  reviewCount: '60',
                },
              },
            ]),
          }}
        />
      </head>
      <body
        className="bg-canvas text-ink font-sans antialiased transition-colors duration-300"
        suppressHydrationWarning
      >
        {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />
        )}
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <SmoothScrollProvider>
            <HotToaster
              position="top-right"
              toastOptions={{
                style: {
                  background: 'var(--bg-elevated)',
                  color: 'var(--fg)',
                  border: '1px solid var(--line)',
                  borderRadius: '14px',
                },
              }}
            />
            <SonnerToaster
              position="bottom-right"
              toastOptions={{
                style: {
                  background: 'var(--bg-elevated)',
                  color: 'var(--fg)',
                  border: '1px solid var(--line-strong)',
                  borderRadius: '14px',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '13px',
                },
              }}
            />
            <PwaInstallPrompt />
            <ClientTracker />
            <AppLayoutWrapper>{children}</AppLayoutWrapper>
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
