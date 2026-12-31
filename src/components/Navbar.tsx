import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { CilokIcon } from './CilokIcon';
import { NiteniLogo } from './NiteniLogo';

interface NavbarProps {
  onRequestTraktir: () => void;
  onNavigateHome: (sectionId?: string) => void;
}

const navLinks = [
  { label: 'Fitur', sectionId: 'fitur' },
  { label: 'Cara Install', sectionId: 'install' },
];

export function Navbar({ onRequestTraktir, onNavigateHome }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMobileOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleHomeNav = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId?: string
  ) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    setMobileOpen(false);
    onNavigateHome(sectionId);
  };

  return (
    <div className="pointer-events-none sticky top-0 z-40 flex h-16 w-full flex-col items-center px-4 sm:px-6">
      <div
        ref={headerRef}
        className={`pointer-events-auto relative w-full transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? 'mt-2.5 max-w-[460px] md:max-w-[560px]'
            : 'mt-0 max-w-[1152px]'
        }`}
      >
        <header
          className={`w-full transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            scrolled
              ? 'rounded-[32px] border-[1.4px] border-maroon-800/30 bg-white/88 px-3.5 py-2 shadow-[0_14px_34px_rgba(74,9,27,0.14),0_2px_8px_rgba(74,9,27,0.06)] backdrop-blur-2xl sm:px-5'
              : 'rounded-[0px] border-b border-maroon-700/12 bg-canvas/80 px-2 backdrop-blur-md sm:px-4'
          }`}
        >
          <nav
            aria-label="Navigasi utama"
            className={`flex items-center justify-between transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              scrolled ? 'h-[36px]' : 'h-[60px]'
            }`}
          >
            <a
              href="/"
              onClick={(e) => handleHomeNav(e)}
              className="rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon-700"
            >
              <div
                className={`origin-left transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  scrolled ? 'scale-[0.88]' : 'scale-100'
                }`}
              >
                <NiteniLogo size={32} withWordmark hideWordmarkOnMobile />
              </div>
            </a>

            <div
              className={`hidden items-center transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:flex ${
                scrolled ? 'gap-5' : 'gap-7'
              }`}
            >
              {navLinks.map((item) => (
                <a
                  key={item.sectionId}
                  href={`/#${item.sectionId}`}
                  onClick={(e) => handleHomeNav(e, item.sectionId)}
                  className={`font-semibold text-ink-muted transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-maroon-800 ${
                    scrolled ? 'text-[13px]' : 'text-sm'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="hidden md:flex">
              <motion.button
                type="button"
                onClick={onRequestTraktir}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full border-[1.4px] font-bold transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon-700 ${
                  scrolled
                    ? 'border-maroon-800 bg-maroon-800 px-3.5 py-1.5 text-xs text-white shadow-[0_8px_18px_-8px_rgba(100,14,39,0.5)] hover:border-maroon-950 hover:bg-maroon-950'
                    : 'border-maroon-800/35 bg-white px-4 py-2 text-xs text-maroon-900 hover:border-maroon-800 hover:bg-maroon-800 hover:text-white sm:text-sm'
                }`}
              >
                <CilokIcon className="h-4 w-4 shrink-0" />
                <span>Traktir Cilok</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
              </motion.button>
            </div>

            <div className="flex items-center gap-3 md:hidden">
              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-dropdown"
                aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full px-2 py-1.5 text-[13px] font-semibold text-ink-muted transition-colors hover:text-maroon-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon-700"
              >
                <span>Menu</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                    mobileOpen ? 'rotate-180' : 'rotate-0'
                  }`}
                />
              </button>

              <motion.button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onRequestTraktir();
                }}
                whileTap={{ scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border-[1.4px] px-3.5 py-1.5 text-xs font-bold transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon-700 ${
                  scrolled
                    ? 'border-maroon-800 bg-maroon-800 text-white shadow-[0_8px_18px_-8px_rgba(100,14,39,0.5)] hover:border-maroon-950 hover:bg-maroon-950'
                    : 'border-maroon-800/35 bg-white text-maroon-900 hover:border-maroon-800 hover:bg-maroon-800 hover:text-white'
                }`}
              >
                <CilokIcon className="h-3.5 w-3.5 shrink-0" />
                <span>Traktir</span>
                <ArrowUpRight className="h-3 w-3 shrink-0" />
              </motion.button>
            </div>
          </nav>
        </header>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav-dropdown"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.98 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="absolute top-full right-0 mt-2 w-48 overflow-hidden rounded-2xl border border-maroon-800/15 bg-white/95 p-1.5 shadow-[0_14px_34px_rgba(74,9,27,0.14),0_2px_8px_rgba(74,9,27,0.06)] backdrop-blur-2xl md:hidden"
            >
              <div className="flex flex-col gap-0.5">
                {navLinks.map((item) => (
                  <a
                    key={item.sectionId}
                    href={`/#${item.sectionId}`}
                    onClick={(e) => handleHomeNav(e, item.sectionId)}
                    className="rounded-xl px-3.5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-rose-50 hover:text-maroon-800"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
