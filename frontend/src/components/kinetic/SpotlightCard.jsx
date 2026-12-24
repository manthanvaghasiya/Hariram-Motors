'use client';

import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';
import { cn } from '@/lib/cn';

export default function SpotlightCard({
  children,
  className = '',
  tilt = true,
  maxTilt = 7,
  spotlightColor = 'rgba(124, 58, 237, 0.16)',
  cursorLabel,
  ...props
}) {
  const ref = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotOpacity = useMotionValue(0);
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const springRX = useSpring(rotateX, { stiffness: 200, damping: 20, mass: 0.4 });
  const springRY = useSpring(rotateY, { stiffness: 200, damping: 20, mass: 0.4 });
  const springOpacity = useSpring(spotOpacity, { stiffness: 260, damping: 28 });

  const background = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 70%)`;

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);
    spotOpacity.set(1);

    if (tilt) {
      const px = (x / rect.width - 0.5) * 2;
      const py = (y / rect.height - 0.5) * 2;
      rotateY.set(px * maxTilt);
      rotateX.set(-py * maxTilt);
    }
  };

  const handleLeave = () => {
    spotOpacity.set(0);
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      data-cursor={cursorLabel || undefined}
      style={{
        rotateX: tilt ? springRX : 0,
        rotateY: tilt ? springRY : 0,
        transformPerspective: 1100,
        transformStyle: 'preserve-3d',
      }}
      className={cn('relative will-change-transform', className)}
      {...props}
    >
      <motion.div
        aria-hidden="true"
        style={{ background, opacity: springOpacity }}
        className="pointer-events-none absolute inset-0 z-30 rounded-[inherit]"
      />
      {children}
    </motion.div>
  );
}
