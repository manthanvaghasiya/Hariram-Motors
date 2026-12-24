'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const STATEMENT =
  'Most dealers sell metal. We hand over confidence — inspected across one hundred points, priced without games, transferred without friction.';

const WORDS = STATEMENT.split(' ');

function ScrubWord({ word, index, total, progress }) {
  const start = (index / total) * 0.78;
  const end = start + 0.16;
  const opacity = useTransform(progress, [start, end], [0.16, 1]);
  const isAccent = word === 'confidence' || word === 'hundred' || word === 'friction.';

  return (
    <motion.span
      style={{ opacity }}
      className={`inline-block mr-[0.26em] will-change-[opacity] ${
        isAccent ? 'font-editorial italic font-normal text-champagne' : ''
      }`}
    >
      {word}
    </motion.span>
  );
}

const STATS = [
  { value: '3,600+', label: 'Families Delivered' },
  { value: '150+', label: 'Certified In Stock' },
  { value: '100', label: 'Point Inspection' },
  { value: '29 min', label: 'Cash Payout Speed' },
];

export default function ManifestoSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.75', 'end 0.35'],
  });

  return (
    <section
      ref={sectionRef}
      className="relative py-24 md:py-36 bg-surface-elevated border-y border-line overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-champagne mb-8 md:mb-10">
          03 · The Philosophy
        </p>

        <h2 className="text-[clamp(1.9rem,4.7vw,4.3rem)] font-semibold tracking-[-0.032em] leading-[1.12] text-ink max-w-6xl">
          {WORDS.map((word, idx) => (
            <ScrubWord
              key={`${word}-${idx}`}
              word={word}
              index={idx}
              total={WORDS.length}
              progress={scrollYProgress}
            />
          ))}
        </h2>

        <div className="mt-16 md:mt-24 pt-10 border-t border-line grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-1.5"
            >
              <p className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.035em] text-ink tabular-nums">
                {stat.value}
              </p>
              <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-ink-subtle">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
