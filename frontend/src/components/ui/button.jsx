'use client';

import { cva } from 'class-variance-authority';
import { cn } from '@/lib/cn';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium tracking-[-0.01em] transition-all duration-250 cursor-pointer disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne select-none active:scale-[0.98]',
  {
    variants: {
      variant: {
        primary:
          'bg-ink text-canvas hover:opacity-90 border border-transparent',
        champagne:
          'bg-champagne text-champagne-ink hover:bg-champagne-hover border border-transparent font-semibold',
        outline:
          'bg-transparent text-ink border border-line-strong hover:border-ink hover:bg-surface-subtle/60',
        secondary:
          'bg-surface-subtle text-ink border border-line hover:border-line-strong',
        ghost:
          'bg-transparent text-ink-muted hover:text-ink hover:bg-surface-subtle/70 border border-transparent',
        whatsapp:
          'bg-[#25D366] text-[#051b0c] hover:bg-[#1ebe5b] border border-transparent font-semibold',
      },
      size: {
        sm: 'h-9 px-4 text-xs',
        md: 'h-11 px-5 text-sm',
        lg: 'h-12 px-7 text-sm font-semibold',
        xl: 'h-14 px-8 text-base font-semibold',
        icon: 'h-10 w-10 p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

export function Button({ className, variant, size, type = 'button', ...props }) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { buttonVariants };
