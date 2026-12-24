'use client';

import { useState } from 'react';
import Image from 'next/image';
import { CarFront } from 'lucide-react';
import { generateBlurPlaceholder } from '@/lib/utils';
import imagekitLoader from '@/lib/imagekitLoader';

export default function CarImage({ src, alt, className, priority = false, sizes }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div className="absolute inset-0 w-full h-full bg-surface-subtle flex flex-col items-center justify-center text-ink-subtle gap-2">
        <CarFront className="h-9 w-9 opacity-45" strokeWidth={1.3} />
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] opacity-70">
          Photo Pending
        </span>
      </div>
    );
  }

  return (
    <>
      {!isLoaded && <div className="absolute inset-0 z-0 animate-pulse bg-surface-subtle" />}
      <Image
        loader={imagekitLoader}
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        loading={priority ? undefined : 'lazy'}
        placeholder="blur"
        blurDataURL={generateBlurPlaceholder()}
        onLoad={() => setIsLoaded(true)}
        onError={() => {
          setHasError(true);
          setIsLoaded(true);
        }}
        className={`${className} transition-opacity duration-500 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </>
  );
}
