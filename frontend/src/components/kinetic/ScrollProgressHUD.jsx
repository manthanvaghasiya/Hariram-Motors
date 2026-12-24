'use client';

import { usePathname } from 'next/navigation';
import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgressHUD() {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  if (isAdmin) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 inset-x-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#5b21b6] via-[#7c3aed] to-[#c4b5fd] pointer-events-none"
    />
  );
}
