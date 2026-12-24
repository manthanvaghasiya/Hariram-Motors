'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Command } from 'cmdk';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import {
  Search,
  Car,
  ArrowUpRight,
  Phone,
  MessageCircle,
  ShieldCheck,
  BadgeIndianRupee,
  Compass,
  MapPin,
  X,
} from 'lucide-react';
import api from '@/lib/api';
import { formatPrice, formatKms, extractImageUrl, getOptimizedImage } from '@/lib/utils';

const QUICK_FILTERS = [
  { label: 'Under ₹5 Lakh', hint: 'Budget', href: '/catalog?minPrice=0&maxPrice=500000' },
  { label: '₹5 Lakh – ₹10 Lakh', hint: 'Mid-Range', href: '/catalog?minPrice=500000&maxPrice=1000000' },
  { label: 'SUV Collection', hint: 'Body Type', href: '/catalog?bodyType=SUV' },
  { label: 'Automatic Cars', hint: 'Transmission', href: '/catalog?transmission=Automatic' },
  { label: 'CNG Vehicles', hint: 'Fuel', href: '/catalog?fuelType=CNG' },
  { label: 'Diesel SUVs & Sedans', hint: 'Fuel', href: '/catalog?fuelType=Diesel' },
];

export default function CommandSearch({ open, onOpenChange }) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(false);

  // Global Cmd+K / Ctrl+K shortcut
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange]);

  // Fetch matching cars when open & query changes
  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams({ limit: '6', status: 'available' });
        if (query.trim()) params.set('search', query.trim());
        const res = await api.get(`/cars?${params.toString()}`, { signal: controller.signal });
        const list = Array.isArray(res.data?.cars)
          ? res.data.cars
          : Array.isArray(res.data?.data)
            ? res.data.data
            : [];
        setCars(list);
      } catch (err) {
        if (err.name !== 'CanceledError' && err.code !== 'ERR_CANCELED') {
          setCars([]);
        }
      } finally {
        setLoading(false);
      }
    }, query ? 200 : 0);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [open, query]);

  const navigate = (href) => {
    onOpenChange(false);
    setQuery('');
    router.push(href);
  };

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="atelier-dialog-overlay fixed inset-0 z-50 bg-black/70 backdrop-blur-md" />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          className="atelier-dialog-content fixed left-1/2 top-[12%] md:top-[16%] z-50 w-[calc(100%-1.5rem)] max-w-2xl -translate-x-1/2 overflow-hidden rounded-3xl border border-line-strong bg-surface-elevated text-ink shadow-[0_32px_90px_rgba(0,0,0,0.45)] focus:outline-none"
        >
          <DialogPrimitive.Title className="sr-only">
            Quick Search Vehicles and Concierge Actions
          </DialogPrimitive.Title>

          <Command label="Search Hariram Motors" shouldFilter={false}>
            {/* Search Input Bar */}
            <div className="flex items-center gap-3 border-b border-line px-5 h-16">
              <Search className="h-4 w-4 text-champagne shrink-0" />
              <Command.Input
                id="command-search-input"
                name="command-search"
                autoFocus
                value={query}
                onValueChange={setQuery}
                placeholder="Search Creta, Swift, Fortuner, CNG, Automatic..."
                className="flex-1 bg-transparent text-[15px] text-ink placeholder:text-ink-subtle outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="text-xs font-mono uppercase tracking-wider text-ink-subtle hover:text-ink cursor-pointer"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                aria-label="Close search"
                onClick={() => onOpenChange(false)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line text-ink-muted hover:text-ink hover:border-line-strong transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <Command.List className="max-h-[60vh] overflow-y-auto p-2.5">
              {/* Live Inventory Matches */}
              <Command.Group heading={query.trim() ? 'Matching Inventory' : 'Latest Arrivals'}>
                {loading ? (
                  <div className="px-3 py-6 text-center text-xs font-mono uppercase tracking-widest text-ink-subtle">
                    Searching showroom...
                  </div>
                ) : cars.length > 0 ? (
                  cars.map((car) => {
                    const img = car.images?.[0] ? getOptimizedImage(extractImageUrl(car.images[0]), 160) : null;
                    const yr = car.registerYear || car.year;
                    return (
                      <Command.Item
                        key={car._id}
                        value={`${car.make} ${car.model} ${yr || ''} ${car._id}`}
                        onSelect={() => navigate(`/catalog/${car.slug}`)}
                        className="flex items-center gap-3.5 rounded-2xl px-3 py-2.5 cursor-pointer transition-colors"
                      >
                        <div className="h-12 w-16 shrink-0 overflow-hidden rounded-xl bg-surface-subtle border border-line">
                          {img ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={img} alt={`${car.make} ${car.model}`} className="h-full w-full object-cover" />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center text-ink-subtle">
                              <Car className="h-4 w-4" />
                            </div>
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold text-ink">
                            {car.make} {car.model} {yr ? <span className="font-mono text-xs text-ink-subtle">({yr})</span> : null}
                          </p>
                          <p className="truncate text-xs text-ink-muted tabular-nums">
                            {[car.fuelType, car.transmission, car.kms ? formatKms(car.kms) : null]
                              .filter(Boolean)
                              .join(' · ')}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-sm font-semibold text-champagne tabular-nums">
                            {formatPrice(car.price)}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-ink-subtle" />
                        </div>
                      </Command.Item>
                    );
                  })
                ) : (
                  <div className="px-3 py-5 text-center text-sm text-ink-muted">
                    No exact vehicles found.{' '}
                    <button
                      type="button"
                      onClick={() => navigate(`/catalog?search=${encodeURIComponent(query)}`)}
                      className="text-champagne underline underline-offset-4 cursor-pointer"
                    >
                      Search full catalog
                    </button>
                  </div>
                )}
              </Command.Group>

              {/* Quick Filters */}
              <Command.Group heading="Curated Collections">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 px-1 pb-1">
                  {QUICK_FILTERS.map((item) => (
                    <Command.Item
                      key={item.href}
                      value={item.label}
                      onSelect={() => navigate(item.href)}
                      className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm cursor-pointer transition-colors"
                    >
                      <span className="flex items-center gap-2.5 text-ink">
                        <Compass className="h-3.5 w-3.5 text-ink-subtle" />
                        {item.label}
                      </span>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-ink-subtle">
                        {item.hint}
                      </span>
                    </Command.Item>
                  ))}
                </div>
              </Command.Group>

              {/* Direct Concierge Actions */}
              <Command.Group heading="Showroom Concierge">
                <Command.Item
                  value="Sell Your Car 29 min valuation"
                  onSelect={() => navigate('/sell-your-car')}
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm cursor-pointer transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <BadgeIndianRupee className="h-4 w-4 text-champagne" />
                    Sell Your Car — 29-Min Valuation
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-ink-subtle" />
                </Command.Item>
                <Command.Item
                  value="Car Insurance Quote Renewal"
                  onSelect={() => navigate('/insurance')}
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm cursor-pointer transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <ShieldCheck className="h-4 w-4 text-iris" />
                    Get Car Insurance Quote
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-ink-subtle" />
                </Command.Item>
                <Command.Item
                  value="Showroom Directions Varachha Surat"
                  onSelect={() => navigate('/contact')}
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm cursor-pointer transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <MapPin className="h-4 w-4 text-ink-muted" />
                    Visit Simada · Varachha Showroom
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-ink-subtle" />
                </Command.Item>
                <Command.Item
                  value="Call Hariram Motors"
                  onSelect={() => {
                    onOpenChange(false);
                    window.location.href = 'tel:+919898558222';
                  }}
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm cursor-pointer transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <Phone className="h-4 w-4 text-ink-muted" />
                    Call +91 98985 58222
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-ink-subtle">Direct</span>
                </Command.Item>
                <Command.Item
                  value="WhatsApp Hariram Motors"
                  onSelect={() => {
                    onOpenChange(false);
                    window.open('https://wa.me/919898558222', '_blank', 'noopener,noreferrer');
                  }}
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm cursor-pointer transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <MessageCircle className="h-4 w-4 text-verified" />
                    Chat on WhatsApp
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-verified">Fast</span>
                </Command.Item>
              </Command.Group>
            </Command.List>

            <div className="flex items-center justify-between border-t border-line px-5 py-2.5 text-[11px] font-mono text-ink-subtle">
              <span className="flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span>↵ Open</span>
                <span>Esc Close</span>
              </span>
              <span className="hidden sm:inline">HARIRAM ATELIER</span>
            </div>
          </Command>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
