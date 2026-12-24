import { cva } from 'class-variance-authority';
import { cn } from '@/lib/cn';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-mono font-medium uppercase tracking-[0.12em] whitespace-nowrap transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-surface-subtle text-ink-muted border border-line',
        champagne: 'bg-champagne-soft text-champagne border border-champagne/30',
        iris: 'bg-iris-soft text-iris border border-iris/30',
        verified: 'bg-verified-soft text-verified border border-verified/30',
        sold: 'bg-red-950/80 text-red-200 border border-red-500/40 backdrop-blur-md',
        glass: 'bg-black/65 text-[#f4f1ea] border border-white/15 backdrop-blur-md',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export function Badge({ className, variant, ...props }) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
