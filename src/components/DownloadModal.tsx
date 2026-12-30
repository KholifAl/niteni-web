import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, FileCheck2, ShieldCheck, Smartphone, X } from 'lucide-react';
import { RELEASE_INFO } from '../config/release';
import { NiteniLogo } from './NiteniLogo';

interface DownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DownloadModal({ isOpen, onClose }: DownloadModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleJumpToGuide = () => {
    onClose();
    const target = document.getElementById('install');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="download-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-ink/45 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl bg-white p-6 shadow-[0_32px_80px_-20px_rgba(74,9,27,0.42)] ring-1 ring-maroon-700/12 sm:p-7"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup jendela download"
              className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl bg-canvas text-ink-muted transition-colors hover:bg-rose-50 hover:text-maroon-800"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-3.5">
              <NiteniLogo size={42} />
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-maroon-700 uppercase">
                  <FileCheck2 className="h-3 w-3" />
                  Rilis Resmi Android
                </div>
                <h2
                  id="download-modal-title"
                  className="mt-0.5 text-xl font-extrabold tracking-tight text-ink"
                >
                  Unduh {RELEASE_INFO.appName} Android
                </h2>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-ink-muted">
              File APK resmi Niteni tersedia gratis di halaman{' '}
              <span className="font-semibold text-maroon-800">{RELEASE_INFO.releaseHostLabel}</span>
              . Pilih versi terbaru lalu pasang di HP Android kamu.
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl bg-canvas p-3.5 ring-1 ring-maroon-700/8">
              <div className="flex items-center gap-2 text-xs text-ink-muted">
                <FileCheck2 className="h-4 w-4 shrink-0 text-maroon-700" />
                <div>
                  <div className="font-bold text-ink">{RELEASE_INFO.releaseHostLabel}</div>
                  <div>Gratis</div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-ink-muted">
                <Smartphone className="h-4 w-4 shrink-0 text-maroon-700" />
                <div>
                  <div className="font-bold text-ink">Android</div>
                  <div>{RELEASE_INFO.minAndroid}</div>
                </div>
              </div>
            </div>

            <div className="mt-3 flex items-center gap-2 text-xs font-medium text-income">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>Bebas iklan &amp; data keuangan tersimpan lokal di HP sendiri.</span>
            </div>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <a
                href={RELEASE_INFO.releaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-[#941C38] to-[#640E27] px-4 py-3 text-sm font-bold text-white transition-transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Buka Rilis di GitHub</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={handleJumpToGuide}
                className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-canvas px-4 py-3 text-sm font-bold text-maroon-800 ring-1 ring-maroon-700/10 transition-colors hover:bg-rose-50"
              >
                <ArrowDown className="h-4 w-4" />
                Panduan
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
