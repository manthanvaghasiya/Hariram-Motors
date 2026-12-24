'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

function subscribeMedia(cb) {
  const fine = window.matchMedia('(pointer: fine)');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  fine.addEventListener?.('change', cb);
  reduced.addEventListener?.('change', cb);
  return () => {
    fine.removeEventListener?.('change', cb);
    reduced.removeEventListener?.('change', cb);
  };
}

function getPointerSnapshot() {
  return (
    window.matchMedia('(pointer: fine)').matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export default function CustomCursor() {
  const enabled = useSyncExternalStore(subscribeMedia, getPointerSnapshot, () => false);
  const [label, setLabel] = useState('');
  const [visible, setVisible] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, { stiffness: 360, damping: 28, mass: 0.3 });
  const y = useSpring(rawY, { stiffness: 360, damping: 28, mass: 0.3 });

  useEffect(() => {
    if (!enabled) return;

    const onMove = (e) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      setVisible(true);
      const target = e.target?.closest?.('[data-cursor]');
      setLabel(target?.getAttribute('data-cursor') || '');
    };
    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y, translateX: '-50%', translateY: '-50%' }}
      animate={{
        opacity: visible ? 1 : 0,
        scale: label ? 1 : 0.42,
        width: label ? 84 : 28,
        height: label ? 84 : 28,
      }}
      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed left-0 top-0 z-[95] hidden lg:flex items-center justify-center rounded-full border border-[#a78bfa]/70 bg-[#7c3aed]/92 text-white backdrop-blur-sm shadow-[0_8px_24px_rgba(124,58,237,0.35)]"
    >
      {label ? (
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em]">
          {label}
        </span>
      ) : null}
    </motion.div>
  );
}
