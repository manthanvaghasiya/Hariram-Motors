'use client';

import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { Plus } from 'lucide-react';
import { cn } from '@/lib/cn';

export function Accordion({ className, ...props }) {
  return <AccordionPrimitive.Root className={cn('divide-y divide-line border-y border-line', className)} {...props} />;
}

export function AccordionItem({ className, ...props }) {
  return <AccordionPrimitive.Item className={cn('group', className)} {...props} />;
}

export function AccordionTrigger({ className, children, ...props }) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        className={cn(
          'flex flex-1 items-center justify-between gap-6 py-6 text-left text-base md:text-lg font-medium tracking-[-0.015em] text-ink transition-colors hover:text-champagne cursor-pointer [&[data-state=open]>span>svg]:rotate-45',
          className
        )}
        {...props}
      >
        <span>{children}</span>
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-ink-muted group-hover:border-champagne/40 group-hover:text-champagne transition-colors">
          <Plus className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]" />
        </span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

export function AccordionContent({ className, children, ...props }) {
  return (
    <AccordionPrimitive.Content
      className={cn('atelier-accordion-content overflow-hidden', className)}
      {...props}
    >
      <div className="pb-6 pr-12 text-sm md:text-[15px] leading-relaxed text-ink-muted">
        {children}
      </div>
    </AccordionPrimitive.Content>
  );
}
