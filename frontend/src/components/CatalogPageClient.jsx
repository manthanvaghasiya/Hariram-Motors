'use client';

import { useState, useEffect, useRef, useCallback, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  Search,
  SlidersHorizontal,
  ChevronDown,
  X,
  RotateCcw,
  ArrowUpRight,
  LayoutGrid,
  List,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import CarCard from '@/components/CarCard';
import { Slider } from '@/components/ui/slider';
import { EASE_ATELIER } from '@/lib/animations';
import api from '@/lib/api';
import { formatPrice, formatKms, extractImageUrl, getOptimizedImage } from '@/lib/utils';

const areArraysEqual = (a, b) => {
  if (a === b) return true;
  if (!a || !b || a.length !== b.length) return false;
  return a.every((val, idx) => val === b[idx]);
};

const formatINR = (val) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(val);

function FilterPanel({
  globalMinPrice,
  globalMaxPrice,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,
  makes,
  selectedMakes,
  setSelectedMakes,
  bodyTypes,
  selectedBodyTypes,
  setSelectedBodyTypes,
  fuelTypes,
  selectedFuels,
  setSelectedFuels,
  transmissions,
  selectedTransmissions,
  setSelectedTransmissions,
  onClear,
  hideHeader = false,
}) {
  const minBound = Math.floor((Number(globalMinPrice) || 0) / 10000) * 10000;
  const maxBound = Math.max(
    minBound + 100000,
    Math.ceil((Number(globalMaxPrice) || 5000000) / 10000) * 10000
  );

  const currentMin =
    minPrice !== '' && minPrice !== null && !isNaN(Number(minPrice))
      ? Math.max(minBound, Number(minPrice))
      : minBound;
  const currentMax =
    maxPrice !== '' && maxPrice !== null && !isNaN(Number(maxPrice))
      ? Math.min(maxBound, Number(maxPrice))
      : maxBound;

  const [dragRange, setDragRange] = useState(null);
  const range = dragRange ?? [currentMin, currentMax];

  const toggleItem = (setter, item, arr) => {
    if (arr.includes(item)) setter(arr.filter((i) => i !== item));
    else setter([...arr, item]);
  };

  const pillClass = (active) =>
    `px-3.5 py-2 md:py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer border ${
      active
        ? 'bg-ink text-canvas border-ink'
        : 'bg-transparent text-ink-muted border-line hover:border-line-strong hover:text-ink'
    }`;

  return (
    <div className="space-y-8">
      {!hideHeader && (
        <div className="flex items-center justify-between pb-4 border-b border-line">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-subtle">
            Refine Collection
          </h2>
          <button
            type="button"
            onClick={onClear}
            className="text-xs font-medium text-champagne hover:underline underline-offset-4 cursor-pointer"
          >
            Reset
          </button>
        </div>
      )}

      {/* Budget Range */}
      <div className="space-y-4">
        <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-subtle">
          Budget Range
        </h3>
        <div className="flex items-center justify-between rounded-xl border border-line bg-surface-subtle/60 px-3.5 py-2.5 text-xs font-mono text-ink tabular-nums">
          <span>{formatINR(range[0])}</span>
          <span className="text-ink-subtle">—</span>
          <span>{formatINR(range[1])}</span>
        </div>
        <Slider
          min={minBound}
          max={maxBound}
          step={25000}
          value={range}
          onValueChange={setDragRange}
          onValueCommit={(val) => {
            setDragRange(null);
            setMinPrice(val[0] === minBound ? '' : String(val[0]));
            setMaxPrice(val[1] === maxBound ? '' : String(val[1]));
          }}
          aria-label="Budget range"
        />
      </div>

      {/* Brands */}
      {makes.length > 0 && (
        <div className="space-y-3 pt-6 border-t border-line">
          <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-subtle">
            Make
          </h3>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedMakes([])}
              aria-pressed={selectedMakes.length === 0}
              className={pillClass(selectedMakes.length === 0)}
            >
              All
            </button>
            {makes.map((make) => (
              <button
                key={make}
                type="button"
                onClick={() => toggleItem(setSelectedMakes, make, selectedMakes)}
                aria-pressed={selectedMakes.includes(make)}
                className={pillClass(selectedMakes.includes(make))}
              >
                {make}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Body Type */}
      {bodyTypes.length > 0 && (
        <div className="space-y-3 pt-6 border-t border-line">
          <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-subtle">
            Body Style
          </h3>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedBodyTypes([])}
              aria-pressed={selectedBodyTypes.length === 0}
              className={pillClass(selectedBodyTypes.length === 0)}
            >
              All
            </button>
            {bodyTypes.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => toggleItem(setSelectedBodyTypes, type, selectedBodyTypes)}
                aria-pressed={selectedBodyTypes.includes(type)}
                className={pillClass(selectedBodyTypes.includes(type))}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Fuel Type */}
      <div className="space-y-3 pt-6 border-t border-line">
        <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-subtle">
          Fuel Type
        </h3>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedFuels([])}
            aria-pressed={selectedFuels.length === 0}
            className={pillClass(selectedFuels.length === 0)}
          >
            All
          </button>
          {fuelTypes.map((fuel) => (
            <button
              key={fuel}
              type="button"
              onClick={() => toggleItem(setSelectedFuels, fuel, selectedFuels)}
              aria-pressed={selectedFuels.includes(fuel)}
              className={pillClass(selectedFuels.includes(fuel))}
            >
              {fuel}
            </button>
          ))}
        </div>
      </div>

      {/* Transmission */}
      <div className="space-y-3 pt-6 border-t border-line">
        <h3 className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-subtle">
          Transmission
        </h3>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedTransmissions([])}
            aria-pressed={selectedTransmissions.length === 0}
            className={pillClass(selectedTransmissions.length === 0)}
          >
            All
          </button>
          {transmissions.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => toggleItem(setSelectedTransmissions, t, selectedTransmissions)}
              aria-pressed={selectedTransmissions.includes(t)}
              className={pillClass(selectedTransmissions.includes(t))}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function MobileFiltersWrapper({ onClose, ...props }) {
  const [tempMakes, setTempMakes] = useState(props.selectedMakes);
  const [tempFuels, setTempFuels] = useState(props.selectedFuels);
  const [tempTransmissions, setTempTransmissions] = useState(props.selectedTransmissions);
  const [tempBodyTypes, setTempBodyTypes] = useState(props.selectedBodyTypes);
  const [tempMinPrice, setTempMinPrice] = useState(props.minPrice);
  const [tempMaxPrice, setTempMaxPrice] = useState(props.maxPrice);

  const handleApply = () => {
    props.setSelectedMakes(tempMakes);
    props.setSelectedFuels(tempFuels);
    props.setSelectedTransmissions(tempTransmissions);
    props.setSelectedBodyTypes(tempBodyTypes);
    props.setMinPrice(tempMinPrice);
    props.setMaxPrice(tempMaxPrice);
    onClose();
  };

  const handleClear = () => {
    setTempMakes([]);
    setTempFuels([]);
    setTempTransmissions([]);
    setTempBodyTypes([]);
    setTempMinPrice('');
    setTempMaxPrice('');
  };

  return (
    <div className="flex flex-col h-full max-h-[85dvh]">
      <div className="mx-auto mt-3 mb-3 h-1 w-10 rounded-full bg-line-strong shrink-0" />
      <div className="px-6 pb-4 flex items-center justify-between border-b border-line shrink-0">
        <h2 className="text-lg font-semibold tracking-[-0.02em] text-ink">Filters</h2>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-champagne cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
          <button
            type="button"
            aria-label="Close filters"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-muted cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-6">
        <FilterPanel
          {...props}
          hideHeader
          selectedMakes={tempMakes}
          setSelectedMakes={setTempMakes}
          selectedFuels={tempFuels}
          setSelectedFuels={setTempFuels}
          selectedTransmissions={tempTransmissions}
          setSelectedTransmissions={setTempTransmissions}
          selectedBodyTypes={tempBodyTypes}
          setSelectedBodyTypes={setTempBodyTypes}
          minPrice={tempMinPrice}
          setMinPrice={setTempMinPrice}
          maxPrice={tempMaxPrice}
          setMaxPrice={setTempMaxPrice}
          onClear={handleClear}
        />
      </div>

      <div
        className="p-5 border-t border-line bg-surface-elevated shrink-0"
        style={{ paddingBottom: 'calc(1.25rem + env(safe-area-inset-bottom, 0px))' }}
      >
        <button
          type="button"
          onClick={handleApply}
          className="h-13 w-full rounded-full bg-champagne text-champagne-ink text-sm font-semibold cursor-pointer"
        >
          Apply Filters
        </button>
      </div>
    </div>
  );
}

function CatalogContent() {
  const searchParams = useSearchParams();

  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState('grid');
  const [makes, setMakes] = useState([]);
  const [fuelTypes, setFuelTypes] = useState(['Petrol', 'Diesel', 'CNG', 'Electric', 'Hybrid']);
  const [bodyTypes, setBodyTypes] = useState([]);
  const transmissions = ['Manual', 'Automatic', 'AMT', 'CVT', 'DCT'];

  const [globalMinPrice, setGlobalMinPrice] = useState(100000);
  const [globalMaxPrice, setGlobalMaxPrice] = useState(10000000);

  const [selectedMakes, setSelectedMakes] = useState(searchParams.get('make') ? searchParams.get('make').split(',') : []);
  const [selectedFuels, setSelectedFuels] = useState(searchParams.get('fuelType') ? searchParams.get('fuelType').split(',') : []);
  const [selectedTransmissions, setSelectedTransmissions] = useState(searchParams.get('transmission') ? searchParams.get('transmission').split(',') : []);
  const [selectedBodyTypes, setSelectedBodyTypes] = useState(searchParams.get('bodyType') ? searchParams.get('bodyType').split(',') : []);
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '');
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '');
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [sortParam, setSortParam] = useState(searchParams.get('sort') || '-createdAt');

  const [pageSize, setPageSize] = useState(9);
  const [page, setPage] = useState(1);
  const [loadingMore, setLoadingMore] = useState(false);
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const updateBatchSize = () => setPageSize(window.innerWidth < 768 ? 10 : 9);
    updateBatchSize();
    window.addEventListener('resize', updateBatchSize);
    return () => window.removeEventListener('resize', updateBatchSize);
  }, []);

  useEffect(() => {
    api
      .get('/cars/filters')
      .then((res) => {
        if (res.data?.data) {
          setMakes(res.data.data.makes || []);
          if (res.data.data.fuelTypes?.length > 0) setFuelTypes(res.data.data.fuelTypes);
          setBodyTypes(res.data.data.bodyTypes || []);
          if (res.data.data.minPrice) setGlobalMinPrice(res.data.data.minPrice);
          if (res.data.data.maxPrice) setGlobalMaxPrice(res.data.data.maxPrice);
        }
      })
      .catch(() => {
        // Backend offline — keep default filter options
      });
  }, []);

  const updateURL = useCallback(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams();
    if (selectedMakes.length > 0) params.append('make', selectedMakes.join(','));
    if (selectedFuels.length > 0) params.append('fuelType', selectedFuels.join(','));
    if (selectedTransmissions.length > 0) params.append('transmission', selectedTransmissions.join(','));
    if (selectedBodyTypes.length > 0) params.append('bodyType', selectedBodyTypes.join(','));
    if (minPrice !== '' && minPrice !== null) params.append('minPrice', minPrice);
    if (maxPrice !== '' && maxPrice !== null) params.append('maxPrice', maxPrice);
    if (searchQuery) params.append('search', searchQuery);
    if (sortParam && sortParam !== '-createdAt') params.append('sort', sortParam);
    const qs = params.toString();
    window.history.replaceState(null, '', qs ? `/catalog?${qs}` : '/catalog');
  }, [selectedMakes, selectedFuels, selectedTransmissions, selectedBodyTypes, minPrice, maxPrice, searchQuery, sortParam]);

  const fetchCars = async (signal = undefined, pageToFetch = 1, isLoadMore = false, limitToFetch = pageSize) => {
    if (isLoadMore) setLoadingMore(true);
    else setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      params.append('page', pageToFetch);
      params.append('limit', limitToFetch);
      params.append('status', 'available');
      if (selectedMakes.length > 0) params.append('make', selectedMakes.join(','));
      if (selectedFuels.length > 0) params.append('fuelType', selectedFuels.join(','));
      if (selectedTransmissions.length > 0) params.append('transmission', selectedTransmissions.join(','));
      if (selectedBodyTypes.length > 0) params.append('bodyType', selectedBodyTypes.join(','));
      if (minPrice !== '' && minPrice !== null) params.append('minPrice', minPrice);
      if (maxPrice !== '' && maxPrice !== null) params.append('maxPrice', maxPrice);
      if (searchQuery) params.append('search', searchQuery);
      if (sortParam) params.append('sort', sortParam);
      if (!isLoadMore) updateURL();

      const res = await api.get(`/cars?${params.toString()}`, { signal });
      if (res.data) {
        const list = Array.isArray(res.data.cars)
          ? res.data.cars
          : Array.isArray(res.data.data)
            ? res.data.data
            : [];
        if (isLoadMore) {
          setCars((prev) => {
            const existingIds = new Set(prev.map((c) => c._id));
            return [...prev, ...list.filter((c) => !existingIds.has(c._id))];
          });
          setPage(pageToFetch);
        } else {
          setCars(list);
          setPage(1);
        }
        setTotal(res.data.total ?? list.length);
      }
    } catch (err) {
      if (err.name !== 'CanceledError' && err.code !== 'ERR_CANCELED') {
        setError('Unable to reach the showroom inventory server right now.');
      }
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  const isInitialMount = useRef(true);
  const prevSearchRef = useRef(searchQuery);

  useEffect(() => {
    const controller = new AbortController();
    const isTyping = prevSearchRef.current !== searchQuery;
    prevSearchRef.current = searchQuery;
    const delay = isInitialMount.current || !isTyping ? 0 : 300;
    isInitialMount.current = false;

    const timer = setTimeout(() => {
      const currentLimit = typeof window !== 'undefined' && window.innerWidth < 768 ? 10 : 9;
      fetchCars(controller.signal, 1, false, currentLimit);
    }, delay);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedMakes, selectedFuels, selectedTransmissions, selectedBodyTypes, minPrice, maxPrice, searchQuery, sortParam]);

  const searchParamsKey = searchParams.toString();
  const [prevSearchParamsKey, setPrevSearchParamsKey] = useState(searchParamsKey);
  if (searchParamsKey !== prevSearchParamsKey) {
    setPrevSearchParamsKey(searchParamsKey);
    const newMakes = searchParams.get('make') ? searchParams.get('make').split(',') : [];
    if (!areArraysEqual(selectedMakes, newMakes)) setSelectedMakes(newMakes);
    const newFuels = searchParams.get('fuelType') ? searchParams.get('fuelType').split(',') : [];
    if (!areArraysEqual(selectedFuels, newFuels)) setSelectedFuels(newFuels);
    const newTrans = searchParams.get('transmission') ? searchParams.get('transmission').split(',') : [];
    if (!areArraysEqual(selectedTransmissions, newTrans)) setSelectedTransmissions(newTrans);
    const newBody = searchParams.get('bodyType') ? searchParams.get('bodyType').split(',') : [];
    if (!areArraysEqual(selectedBodyTypes, newBody)) setSelectedBodyTypes(newBody);
    const newMin = searchParams.get('minPrice') || '';
    if (minPrice !== newMin) setMinPrice(newMin);
    const newMax = searchParams.get('maxPrice') || '';
    if (maxPrice !== newMax) setMaxPrice(newMax);
    const newSearch = searchParams.get('search') || '';
    if (searchQuery !== newSearch) setSearchQuery(newSearch);
    const newSort = searchParams.get('sort') || '-createdAt';
    if (sortParam !== newSort) setSortParam(newSort);
  }

  useEffect(() => {
    if (!isMobileFilterOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isMobileFilterOpen]);

  const clearAllFilters = () => {
    setSelectedMakes([]);
    setSelectedBodyTypes([]);
    setSelectedFuels([]);
    setSelectedTransmissions([]);
    setMinPrice('');
    setMaxPrice('');
    setSearchQuery('');
  };

  const activeFilterCount =
    selectedMakes.length +
    selectedFuels.length +
    selectedTransmissions.length +
    selectedBodyTypes.length +
    (minPrice ? 1 : 0) +
    (maxPrice ? 1 : 0);

  return (
    <div className="min-h-screen bg-canvas text-ink pt-28 md:pt-32 pb-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Editorial Page Header */}
        <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-line mb-10">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-champagne mb-3">
              Certified Inventory · Surat
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.035em] leading-[1.04] text-ink">
              Our{' '}
              <span className="font-editorial italic font-normal text-champagne-gradient">
                collection.
              </span>
            </h1>
            <p className="mt-3 text-sm text-ink-muted tabular-nums">
              {loading
                ? 'Loading vehicles...'
                : total > 0
                  ? `Showing ${Math.min(cars.length, total)} of ${total} certified vehicles`
                  : 'Browse certified pre-owned automobiles'}
            </p>
          </div>

          <Link
            href="/sell-your-car"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-sm font-medium text-ink hover:border-champagne hover:text-champagne transition-colors w-max shrink-0"
          >
            Sell or Exchange Your Car
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </header>

        <div className="flex flex-col lg:flex-row gap-10 lg:gap-12">
          {/* Desktop Filter Rail */}
          <aside className="hidden lg:block w-72 shrink-0 sticky top-28 self-start rounded-3xl border border-line bg-surface-elevated p-7 max-h-[calc(100vh-8rem)] overflow-y-auto">
            <FilterPanel
              globalMinPrice={globalMinPrice}
              globalMaxPrice={globalMaxPrice}
              minPrice={minPrice}
              setMinPrice={setMinPrice}
              maxPrice={maxPrice}
              setMaxPrice={setMaxPrice}
              makes={makes}
              selectedMakes={selectedMakes}
              setSelectedMakes={setSelectedMakes}
              bodyTypes={bodyTypes}
              selectedBodyTypes={selectedBodyTypes}
              setSelectedBodyTypes={setSelectedBodyTypes}
              fuelTypes={fuelTypes}
              selectedFuels={selectedFuels}
              setSelectedFuels={setSelectedFuels}
              transmissions={transmissions}
              selectedTransmissions={selectedTransmissions}
              setSelectedTransmissions={setSelectedTransmissions}
              onClear={clearAllFilters}
            />
          </aside>

          {/* Main Grid Column */}
          <div className="flex-1 min-w-0">
            {/* Search, Sort & Mobile Filter Bar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-8">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-subtle pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by make, model, or variant..."
                  aria-label="Search inventory"
                  className="h-12 w-full rounded-full border border-line bg-surface-elevated pl-11 pr-10 text-sm text-ink placeholder:text-ink-subtle outline-none focus:border-champagne transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search query"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-subtle hover:text-ink cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsMobileFilterOpen(true)}
                  className="lg:hidden flex-1 sm:flex-none inline-flex h-12 items-center justify-center gap-2 rounded-full border border-line-strong bg-surface-elevated px-5 text-sm font-medium text-ink cursor-pointer"
                >
                  <SlidersHorizontal className="h-4 w-4 text-champagne" />
                  Filters
                  {activeFilterCount > 0 && (
                    <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-champagne px-1.5 font-mono text-[10px] font-semibold text-champagne-ink">
                      {activeFilterCount}
                    </span>
                  )}
                </button>

                <div className="hidden sm:flex items-center rounded-full border border-line bg-surface-elevated p-1 shrink-0">
                  <button
                    type="button"
                    aria-label="Grid view"
                    onClick={() => setViewMode('grid')}
                    className={`relative inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors cursor-pointer ${
                      viewMode === 'grid' ? 'text-champagne-ink' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {viewMode === 'grid' && (
                      <motion.span
                        layoutId="catalog-view-pill"
                        transition={{ duration: 0.25, ease: EASE_ATELIER }}
                        className="absolute inset-0 rounded-full bg-champagne"
                      />
                    )}
                    <LayoutGrid className="relative z-10 h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="List view"
                    onClick={() => setViewMode('list')}
                    className={`relative inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors cursor-pointer ${
                      viewMode === 'list' ? 'text-champagne-ink' : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {viewMode === 'list' && (
                      <motion.span
                        layoutId="catalog-view-pill"
                        transition={{ duration: 0.25, ease: EASE_ATELIER }}
                        className="absolute inset-0 rounded-full bg-champagne"
                      />
                    )}
                    <List className="relative z-10 h-4 w-4" />
                  </button>
                </div>

                <div className="relative flex-1 sm:flex-none sm:w-52">
                  <select
                    value={sortParam}
                    onChange={(e) => setSortParam(e.target.value)}
                    aria-label="Sort vehicles"
                    className="h-12 w-full appearance-none rounded-full border border-line bg-surface-elevated pl-4 pr-10 text-sm font-medium text-ink outline-none focus:border-champagne cursor-pointer"
                  >
                    <option value="-createdAt">Recently Added</option>
                    <option value="price">Price: Low to High</option>
                    <option value="-price">Price: High to Low</option>
                    <option value="-year">Year: Newest First</option>
                    <option value="kms">Kilometers: Lowest</option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-subtle" />
                </div>
              </div>
            </div>

            {/* Active Filter Chips */}
            {(activeFilterCount > 0 || searchQuery) && (
              <div className="flex flex-wrap items-center gap-2 mb-6">
                {selectedMakes.map((m) => (
                  <button
                    key={`m-${m}`}
                    type="button"
                    onClick={() => setSelectedMakes(selectedMakes.filter((x) => x !== m))}
                    className="inline-flex items-center gap-1.5 rounded-full border border-champagne/30 bg-champagne-soft px-3 py-1 text-xs font-medium text-champagne cursor-pointer"
                  >
                    {m}
                    <X className="h-3 w-3" />
                  </button>
                ))}
                {selectedBodyTypes.map((b) => (
                  <button
                    key={`b-${b}`}
                    type="button"
                    onClick={() => setSelectedBodyTypes(selectedBodyTypes.filter((x) => x !== b))}
                    className="inline-flex items-center gap-1.5 rounded-full border border-champagne/30 bg-champagne-soft px-3 py-1 text-xs font-medium text-champagne cursor-pointer"
                  >
                    {b}
                    <X className="h-3 w-3" />
                  </button>
                ))}
                {selectedFuels.map((f) => (
                  <button
                    key={`f-${f}`}
                    type="button"
                    onClick={() => setSelectedFuels(selectedFuels.filter((x) => x !== f))}
                    className="inline-flex items-center gap-1.5 rounded-full border border-champagne/30 bg-champagne-soft px-3 py-1 text-xs font-medium text-champagne cursor-pointer"
                  >
                    {f}
                    <X className="h-3 w-3" />
                  </button>
                ))}
                {selectedTransmissions.map((t) => (
                  <button
                    key={`t-${t}`}
                    type="button"
                    onClick={() => setSelectedTransmissions(selectedTransmissions.filter((x) => x !== t))}
                    className="inline-flex items-center gap-1.5 rounded-full border border-champagne/30 bg-champagne-soft px-3 py-1 text-xs font-medium text-champagne cursor-pointer"
                  >
                    {t}
                    <X className="h-3 w-3" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="text-xs font-mono uppercase tracking-wider text-ink-subtle hover:text-ink px-2 cursor-pointer"
                >
                  Clear all
                </button>
              </div>
            )}

            {/* Results Grid */}
            {loading ? (
              <div className="grid grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-5 md:gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="overflow-hidden rounded-2xl border border-line bg-surface-elevated animate-pulse">
                    <div className="aspect-[3/4] bg-surface-subtle" />
                    <div className="p-4 space-y-3">
                      <div className="h-4 w-3/4 rounded-full bg-surface-subtle" />
                      <div className="h-3 w-1/2 rounded-full bg-surface-subtle" />
                    </div>
                  </div>
                ))}
              </div>
            ) : error ? (
              <div className="rounded-3xl border border-line bg-surface-elevated p-12 md:p-16 text-center">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-champagne mb-3">
                  Connection Notice
                </p>
                <h3 className="text-xl font-semibold text-ink mb-2">{error}</h3>
                <p className="text-sm text-ink-muted max-w-md mx-auto mb-6">
                  Please check that the showroom API server is running, or contact our team directly on WhatsApp for live availability.
                </p>
                <button
                  type="button"
                  onClick={() => fetchCars(undefined, 1, false, pageSize)}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-6 text-sm font-semibold text-canvas cursor-pointer"
                >
                  Retry Connection
                </button>
              </div>
            ) : cars.length > 0 ? (
              <div className="space-y-10">
                {viewMode === 'grid' ? (
                  <div className="grid grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-5 md:gap-6">
                    {cars.map((car, i) => (
                      <motion.div
                        key={car._id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: Math.min(i * 0.04, 0.3), ease: EASE_ATELIER }}
                      >
                        <CarCard car={car} priority={i < 3} />
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div className="divide-y divide-line border-y border-line">
                    {cars.map((car, i) => {
                      const img = car.images?.[0] ? getOptimizedImage(extractImageUrl(car.images[0]), 320) : null;
                      const yr = car.registerYear || car.year;
                      return (
                        <motion.div
                          key={car._id}
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.35, delay: Math.min(i * 0.03, 0.25) }}
                        >
                          <Link
                            href={`/catalog/${car.slug}`}
                            data-cursor="VIEW"
                            className="group flex items-center gap-5 py-5 hover:bg-surface-elevated/60 px-3 -mx-3 rounded-2xl transition-colors"
                          >
                            <div className="h-20 w-28 shrink-0 overflow-hidden rounded-xl border border-line bg-surface-subtle">
                              {img && (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img src={img} alt={`${car.make} ${car.model}`} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <h3 className="text-lg font-semibold tracking-[-0.015em] text-ink group-hover:text-champagne transition-colors truncate">
                                {car.make} {car.model}{' '}
                                {yr && <span className="font-mono text-xs text-ink-subtle font-normal">({yr})</span>}
                              </h3>
                              <p className="text-xs text-ink-muted tabular-nums mt-1">
                                {[car.fuelType, car.transmission, car.kms ? formatKms(car.kms) : null].filter(Boolean).join(' · ')}
                              </p>
                            </div>
                            <div className="text-right shrink-0 flex items-center gap-4">
                              <span className="text-xl font-semibold text-ink tabular-nums">
                                {formatPrice(car.price)}
                              </span>
                              <ArrowUpRight className="h-4 w-4 text-ink-subtle group-hover:text-champagne transition-colors" />
                            </div>
                          </Link>
                        </motion.div>
                      );
                    })}
                  </div>
                )}

                {cars.length < total && (
                  <div className="flex flex-col items-center pt-4 gap-3">
                    <button
                      type="button"
                      onClick={() => fetchCars(undefined, page + 1, true, pageSize)}
                      disabled={loadingMore}
                      className="inline-flex h-12 items-center gap-3 rounded-full bg-ink px-8 text-sm font-semibold text-canvas hover:opacity-90 disabled:opacity-50 transition-opacity cursor-pointer"
                    >
                      {loadingMore ? (
                        <span>Loading vehicles...</span>
                      ) : (
                        <>
                          <span>Load More Vehicles</span>
                          <span className="font-mono text-xs opacity-70 tabular-nums">
                            +{Math.min(pageSize, total - cars.length)}
                          </span>
                        </>
                      )}
                    </button>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-subtle tabular-nums">
                      Showing {cars.length} of {total}
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div className="rounded-3xl border border-line bg-surface-elevated p-14 md:p-20 text-center">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-champagne mb-3">
                  No Exact Match
                </p>
                <h3 className="text-2xl font-semibold tracking-[-0.02em] text-ink mb-2">
                  Nothing matched those filters
                </h3>
                <p className="text-sm text-ink-muted max-w-md mx-auto mb-7">
                  Try widening your budget range or clearing a filter to inspect all available automobiles.
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-champagne px-6 text-sm font-semibold text-champagne-ink cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Bottom Sheet Filters */}
      <AnimatePresence>
        {isMobileFilterOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Filter inventory"
            className="lg:hidden fixed inset-0 z-50 flex flex-col justify-end"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileFilterOpen(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-md"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.36, ease: EASE_ATELIER }}
              className="relative z-10 rounded-t-[2rem] border-t border-line-strong bg-surface-elevated text-ink shadow-2xl"
            >
              <MobileFiltersWrapper
                onClose={() => setIsMobileFilterOpen(false)}
                globalMinPrice={globalMinPrice}
                globalMaxPrice={globalMaxPrice}
                minPrice={minPrice}
                setMinPrice={setMinPrice}
                maxPrice={maxPrice}
                setMaxPrice={setMaxPrice}
                makes={makes}
                selectedMakes={selectedMakes}
                setSelectedMakes={setSelectedMakes}
                bodyTypes={bodyTypes}
                selectedBodyTypes={selectedBodyTypes}
                setSelectedBodyTypes={setSelectedBodyTypes}
                fuelTypes={fuelTypes}
                selectedFuels={selectedFuels}
                setSelectedFuels={setSelectedFuels}
                transmissions={transmissions}
                selectedTransmissions={selectedTransmissions}
                setSelectedTransmissions={setSelectedTransmissions}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function CatalogPageClient() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-canvas pt-36 text-center font-mono text-xs uppercase tracking-widest text-ink-subtle">
          Loading collection...
        </div>
      }
    >
      <CatalogContent />
    </Suspense>
  );
}
