'use client';

import { motion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { EASE_ATELIER } from '@/lib/animations';

export default function PageTransition({ children }) {
  const pathname = usePathname();

  return (
    <motion.div
      key={pathname}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.35, ease: EASE_ATELIER }}
    >
      {children}
    </motion.div>
  );
}
