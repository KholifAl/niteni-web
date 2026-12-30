import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ContactModal } from './components/ContactModal';
import { DownloadModal } from './components/DownloadModal';
import { Footer } from './components/Footer';
import { HeroToFeaturesStage } from './components/HeroToFeaturesStage';
import { InstallStrip } from './components/InstallStrip';
import { MouseSpotlight } from './components/MouseSpotlight';
import { Navbar } from './components/Navbar';
import { ScrollCompanionMascot } from './components/ScrollCompanionMascot';
import { TraktirCilokModal } from './components/TraktirCilokModal';
import {
  normalizeRoute,
  SupportPages,
  type AppRoute,
} from './pages/SupportPages';

const ROUTE_TITLES: Record<AppRoute, string> = {
  '/': 'Niteni — Pencatat Keuangan & Pelacak Mutasi Pribadi',
  '/privacy-policy': 'Kebijakan Privasi | Niteni',
  '/disclaimer': 'Sanggahan (Disclaimer) | Niteni',
  '/terms': 'Syarat & Ketentuan | Niteni',
  '/about': 'Tentang Niteni — Pencatat Keuangan Pribadi & Lokal',
};

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? normalizeRoute(window.location.pathname) : '/'
  );
  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState(false);
  const [isTraktirModalOpen, setIsTraktirModalOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const openDownloadModal = () => setIsDownloadModalOpen(true);
  const closeDownloadModal = () => setIsDownloadModalOpen(false);
  const openTraktirModal = () => setIsTraktirModalOpen(true);
  const closeTraktirModal = () => setIsTraktirModalOpen(false);
  const openContactModal = () => setIsContactModalOpen(true);
  const closeContactModal = () => setIsContactModalOpen(false);

  useEffect(() => {
    document.title = ROUTE_TITLES[route];
  }, [route]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateTo = useCallback((path: AppRoute, sectionId?: string) => {
    const targetUrl = sectionId ? `${path}#${sectionId}` : path;
    if (window.location.pathname !== path || sectionId) {
      window.history.pushState({}, '', targetUrl);
    }
    setRoute(path);

    if (sectionId) {
      window.setTimeout(() => {
        const target = document.getElementById(sectionId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleNavigateHome = useCallback(
    (sectionId?: string) => navigateTo('/', sectionId),
    [navigateTo]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip">
        <MouseSpotlight />
        {route === '/' && <ScrollCompanionMascot />}
        <Navbar
          onRequestTraktir={openTraktirModal}
          onNavigateHome={handleNavigateHome}
        />
        <main className="relative">
          {route === '/' ? (
            <>
              <HeroToFeaturesStage onRequestDownload={openDownloadModal} />
              <InstallStrip onRequestDownload={openDownloadModal} />
            </>
          ) : (
            <SupportPages
              route={route}
              onNavigate={navigateTo}
              onOpenContact={openContactModal}
            />
          )}
        </main>
        <Footer
          onNavigate={navigateTo}
          onRequestTraktir={openTraktirModal}
          onRequestContact={openContactModal}
        />
        <DownloadModal isOpen={isDownloadModalOpen} onClose={closeDownloadModal} />
        <TraktirCilokModal isOpen={isTraktirModalOpen} onClose={closeTraktirModal} />
        <ContactModal
          isOpen={isContactModalOpen}
          onClose={closeContactModal}
          onNavigate={navigateTo}
        />
      </div>
    </MotionConfig>
  );
}
