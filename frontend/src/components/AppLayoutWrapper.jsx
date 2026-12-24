'use client';

import { usePathname } from 'next/navigation';
import Navbar from './Navbar';
import Footer from './Footer';
import PageTransition from './PageTransition';
import PushNotificationManager from './PushNotificationManager';
import Preloader from './kinetic/Preloader';
import ScrollProgressHUD from './kinetic/ScrollProgressHUD';
import CustomCursor from './kinetic/CustomCursor';
import FloatingWhatsApp from './FloatingWhatsApp';

export default function AppLayoutWrapper({ children }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');

  return (
    <>
      <PushNotificationManager />
      {!isAdmin && (
        <>
          <Preloader />
          <CustomCursor />
          <ScrollProgressHUD />
          <Navbar />
          <FloatingWhatsApp />
        </>
      )}
      <main id="main-content" className={isAdmin ? '' : 'min-h-screen'}>
        <PageTransition>{children}</PageTransition>
      </main>
      {!isAdmin && <Footer />}
    </>
  );
}
