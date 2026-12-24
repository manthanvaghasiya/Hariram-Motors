'use client';

import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { IconBrandWhatsapp } from '@tabler/icons-react';

export default function FloatingWhatsApp() {
  const pathname = usePathname();
  if (pathname?.startsWith('/admin')) return null;

  return (
    <motion.a
      href="https://wa.me/919898558222?text=Hi%20Hariram%20Motors!%20I%27m%20interested%20in%20a%20car."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Hariram Motors on WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.9, type: 'spring', stiffness: 220, damping: 20 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.94 }}
      className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 group flex items-center gap-2.5"
      style={{ marginBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <span className="hidden md:inline-flex items-center rounded-full border border-line bg-surface-elevated/95 backdrop-blur-md px-3.5 py-2 text-xs font-semibold text-ink shadow-lg opacity-0 translate-x-2 pointer-events-none transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
        Chat on WhatsApp
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_32px_rgba(37,211,102,0.45)]">
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-25"
        />
        <IconBrandWhatsapp size={28} stroke={2} className="relative z-10" />
      </span>
    </motion.a>
  );
}
