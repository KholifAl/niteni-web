import { ArrowUpRight } from 'lucide-react';
import { RELEASE_INFO } from '../config/release';
import type { AppRoute } from '../pages/SupportPages';
import { NiteniLogo } from './NiteniLogo';

interface FooterProps {
  onNavigate: (path: AppRoute, sectionId?: string) => void;
  onRequestTraktir: () => void;
  onRequestContact: () => void;
}

export function Footer({
  onNavigate,
  onRequestTraktir,
  onRequestContact,
}: FooterProps) {
  const handleRouteClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    path: AppRoute,
    sectionId?: string
  ) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate(path, sectionId);
  };

  return (
    <footer className="relative z-20 border-t border-maroon-700/10 bg-white/80 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 text-center md:grid-cols-2 md:text-left lg:grid-cols-12">
          {/* Brand & About description */}
          <div className="flex flex-col items-center md:items-start lg:col-span-5">
            <a
              href="/"
              onClick={(e) => handleRouteClick(e, '/')}
              className="inline-flex rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon-700"
            >
              <NiteniLogo size={32} withWordmark />
            </a>
            <p className="mt-3.5 max-w-sm text-sm leading-relaxed text-ink-muted">
              Aplikasi Android untuk catat keuangan, atur jatah harian, dan lihat porsi pengeluaran. Gratis, tanpa akun, data tersimpan di HP sendiri.
            </p>
            <p className="mt-3 text-xs font-medium text-ink-muted sm:text-sm">
              Bagian dari {' '}
              <a
                href={RELEASE_INFO.ecosystemUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-0.5 font-bold text-maroon-800 transition-colors hover:text-maroon-600"
              >
                tinulung.id
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </p>
          </div>

          {/* Produk */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-extrabold tracking-wide text-ink uppercase">Produk</h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-ink-muted">
              <li>
                <a
                  href="/"
                  onClick={(e) => handleRouteClick(e, '/')}
                  className="transition-colors hover:text-maroon-800"
                >
                  Beranda
                </a>
              </li>
              <li>
                <a
                  href="/#fitur"
                  onClick={(e) => handleRouteClick(e, '/', 'fitur')}
                  className="transition-colors hover:text-maroon-800"
                >
                  Fitur Utama
                </a>
              </li>
              <li>
                <a
                  href="/#install"
                  onClick={(e) => handleRouteClick(e, '/', 'install')}
                  className="transition-colors hover:text-maroon-800"
                >
                  Cara Install
                </a>
              </li>
              <li>
                <a
                  href={RELEASE_INFO.releaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-maroon-800"
                >
                  <span>Download APK</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onRequestTraktir}
                  className="cursor-pointer transition-colors hover:text-maroon-800"
                >
                  Traktir Cilok
                </button>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-extrabold tracking-wide text-ink uppercase">Legal</h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-ink-muted">
              <li>
                <a
                  href="/privacy-policy"
                  onClick={(e) => handleRouteClick(e, '/privacy-policy')}
                  className="transition-colors hover:text-maroon-800"
                >
                  Kebijakan Privasi
                </a>
              </li>
              <li>
                <a
                  href="/disclaimer"
                  onClick={(e) => handleRouteClick(e, '/disclaimer')}
                  className="transition-colors hover:text-maroon-800"
                >
                  Sanggahan (Disclaimer)
                </a>
              </li>
              <li>
                <a
                  href="/terms"
                  onClick={(e) => handleRouteClick(e, '/terms')}
                  className="transition-colors hover:text-maroon-800"
                >
                  Syarat &amp; Ketentuan
                </a>
              </li>
            </ul>
          </div>

          {/* Tentang & Kontak */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-extrabold tracking-wide text-ink uppercase">
              Tentang &amp; Kontak
            </h3>
            <ul className="mt-3.5 space-y-2.5 text-sm text-ink-muted">
              <li>
                <a
                  href="/about"
                  onClick={(e) => handleRouteClick(e, '/about')}
                  className="transition-colors hover:text-maroon-800"
                >
                  Tentang Niteni
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onRequestContact}
                  className="cursor-pointer transition-colors hover:text-maroon-800"
                >
                  Kontak &amp; Masukan
                </button>
              </li>
              <li>
                <a
                  href={RELEASE_INFO.ecosystemUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-maroon-800"
                >
                  <span>Tinulung.id</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-maroon-700/10 pt-6 text-center text-xs text-ink-subtle sm:flex-row sm:text-left">
          <p>
            &copy; 2026 {RELEASE_INFO.appName} - Aplikasi pengelola keuangan
          </p>
          <p>Data tersimpan lokal</p>
        </div>
      </div>
    </footer>
  );
}
