import { type ReactNode, useState } from 'react';
import DesktopScroll from './DesktopScroll';
import Navbar from './Navbar';
import Footer from './Footer';
import CookieConsent from './CookieConsent';
import { useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';

export default function Layout({ children }: { children: ReactNode }) {
  const [settingsOpen, setSettingsOpen] = useState(false);

  const { pathname } = useLocation();
  const reduced = useReducedMotion();

  return (
    <div className="flex flex-col min-h-screen overflow-x-clip relative">
      <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[10001] focus:bg-navy-dark focus:p-3 focus:text-accent">Aller au contenu</a>
      <DesktopScroll />
      <Navbar />
      <div className="relative flex grow flex-col">
        <main id="contenu" className="grow scroll-mt-[var(--header-height)]" tabIndex={-1}>
          <motion.div key={pathname} initial={reduced ? false : { opacity: 0.55 }}
            animate={{ opacity: 1 }} transition={{ duration: 0.28, ease: 'easeOut' }}>
            {children}
          </motion.div>
        </main>
        <Footer openCookieSettings={() => setSettingsOpen(true)} />
      </div>
      <CookieConsent settingsOpen={settingsOpen} closeSettings={() => setSettingsOpen(false)} />
    </div>
  );
}
