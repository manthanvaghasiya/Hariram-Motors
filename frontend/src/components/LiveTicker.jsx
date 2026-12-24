'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import api from '@/lib/api';
import { formatPrice, formatKms } from '@/lib/utils';

export default function LiveTicker() {
  const [latestCar, setLatestCar] = useState(null);

  useEffect(() => {
    const fetchLatestCar = async () => {
      try {
        const response = await api.get('/cars?limit=1');
        const list = Array.isArray(response.data?.cars)
          ? response.data.cars
          : Array.isArray(response.data?.data)
            ? response.data.data
            : [];
        if (list.length > 0) {
          setLatestCar(list[0]);
        }
      } catch {
        // Backend offline — hide ticker silently
      }
    };
    fetchLatestCar();
  }, []);

  if (!latestCar) return null;

  const carYear = latestCar.year || latestCar.registerYear;
  const href = latestCar.slug ? `/catalog/${latestCar.slug}` : '/catalog';

  return (
    <div className="border-y border-line bg-surface-elevated">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <Link
          href={href}
          className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-4 md:py-5 transition-colors"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-champagne/30 bg-champagne-soft px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-champagne">
              <span className="h-1.5 w-1.5 rounded-full bg-champagne animate-atelier-pulse" />
              Just Arrived
            </span>

            <p className="text-sm sm:text-[15px] font-medium text-ink">
              <span className="font-semibold">
                {latestCar.make} {latestCar.model}
              </span>
              {carYear && (
                <span className="ml-2 font-mono text-xs text-ink-subtle tabular-nums">
                  {carYear}
                </span>
              )}
              {(latestCar.fuelType || latestCar.kms) && (
                <span className="hidden md:inline text-ink-muted font-normal">
                  {' · '}
                  {[latestCar.fuelType, latestCar.transmission, latestCar.kms ? formatKms(latestCar.kms) : null]
                    .filter(Boolean)
                    .join(' · ')}
                </span>
              )}
            </p>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
            {latestCar.price && (
              <span className="text-base font-semibold text-champagne tabular-nums">
                {formatPrice(latestCar.price)}
              </span>
            )}
            <span className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-[0.12em] text-ink-muted group-hover:text-ink transition-colors">
              Inspect
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </Link>
      </div>
    </div>
  );
}
