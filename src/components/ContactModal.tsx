import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Mail, ShieldCheck, X } from 'lucide-react';
import { CONTACT_INFO } from '../config/release';
import type { AppRoute } from '../pages/SupportPages';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (path: AppRoute) => void;
}

export function ContactModal({ isOpen, onClose, onNavigate }: ContactModalProps) {
  const [category, setCategory] = useState(CONTACT_INFO.categories[0]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [accepted, setAccepted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleOpenLegal = (path: AppRoute) => {
    onClose();
    onNavigate(path);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const buildMailtoHref = () => {
    const subject = `[Niteni - ${category}]${name.trim() ? ` dari ${name.trim()}` : ''}`;
    const bodyLines = [
      name.trim() ? `Nama: ${name.trim()}` : null,
      `Kategori: ${category}`,
      '',
      message.trim() || 'Halo Tim Niteni,',
    ].filter((line): line is string => line !== null);

    return `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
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
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="relative z-10 max-h-[92vh] w-full max-w-md overflow-y-auto rounded-[24px] bg-white p-5 shadow-[0_32px_80px_-20px_rgba(74,9,27,0.42)] ring-1 ring-maroon-700/12 sm:p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <h2
                id="contact-modal-title"
                className="text-lg font-extrabold tracking-tight text-ink sm:text-xl"
              >
                Kontak &amp; Masukan Niteni
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup jendela kontak"
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-canvas text-ink-muted transition-colors hover:bg-rose-50 hover:text-maroon-800"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:text-[13px]">
              Punya pertanyaan, saran fitur, atau ingin melaporkan kendala? Isi pesan di bawah dan
              centang persetujuan untuk membuka kontak email resmi kami.
            </p>

            <div className="mt-4 space-y-3.5">
              <div>
                <label
                  htmlFor="contact-category"
                  className="mb-1.5 block text-xs font-bold text-ink"
                >
                  Keperluan / Kategori
                </label>
                <select
                  id="contact-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-xl border border-maroon-700/18 bg-white px-3 py-2.5 text-sm font-medium text-ink outline-none focus:border-maroon-700 focus:ring-2 focus:ring-maroon-700/15"
                >
                  {CONTACT_INFO.categories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-bold text-ink"
                >
                  Nama / Panggilan (Opsional)
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Misal: Budi / Pengguna Niteni"
                  className="w-full rounded-xl border border-maroon-700/18 bg-white px-3 py-2.5 text-sm text-ink outline-none placeholder:text-ink-subtle/70 focus:border-maroon-700 focus:ring-2 focus:ring-maroon-700/15"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-bold text-ink"
                >
                  Pesan Singkat (Opsional)
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tulis pertanyaan, masukan fitur, atau kendala yang kamu alami..."
                  className="w-full resize-none rounded-xl border border-maroon-700/18 bg-white px-3 py-2.5 text-sm text-ink outline-none placeholder:text-ink-subtle/70 focus:border-maroon-700 focus:ring-2 focus:ring-maroon-700/15"
                />
              </div>

              <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-maroon-700/12 bg-canvas/60 p-3 text-xs leading-relaxed text-ink-muted">
                <input
                  type="checkbox"
                  checked={accepted}
                  onChange={(e) => setAccepted(e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded accent-maroon-800"
                />
                <span>
                  Saya telah membaca dan menyetujui{' '}
                  <button
                    type="button"
                    onClick={() => handleOpenLegal('/terms')}
                    className="cursor-pointer font-bold text-maroon-800 underline underline-offset-2 hover:text-maroon-600"
                  >
                    Syarat &amp; Ketentuan
                  </button>{' '}
                  serta{' '}
                  <button
                    type="button"
                    onClick={() => handleOpenLegal('/privacy-policy')}
                    className="cursor-pointer font-bold text-maroon-800 underline underline-offset-2 hover:text-maroon-600"
                  >
                    Kebijakan Privasi
                  </button>{' '}
                  Niteni.
                </span>
              </label>

              {accepted ? (
                <div className="flex items-center justify-between gap-2 rounded-xl border border-income/30 bg-income-soft/45 px-3.5 py-2.5">
                  <div className="min-w-0">
                    <div className="text-[11px] font-semibold text-income">Email Resmi</div>
                    <div className="truncate text-sm font-extrabold text-ink">
                      {CONTACT_INFO.email}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-income/30 bg-white px-3 py-1.5 text-xs font-bold text-income transition-colors hover:bg-income-soft"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? 'Tersalin' : 'Salin'}</span>
                  </button>
                </div>
              ) : (
                <div className="flex items-start gap-2.5 rounded-xl border border-dashed border-maroon-700/18 bg-canvas/40 px-3.5 py-2.5 text-xs leading-relaxed text-ink-muted">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-maroon-700" />
                  <span>
                    Centang persetujuan Syarat &amp; Ketentuan dan Kebijakan Privasi di atas untuk
                    menampilkan alamat email resmi &amp; mengirim pesan.
                  </span>
                </div>
              )}
            </div>

            <div className="mt-5 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-full border border-maroon-700/18 bg-white px-5 py-2.5 text-xs font-bold text-maroon-900 transition-colors hover:bg-rose-50 sm:text-sm"
              >
                Tutup
              </button>

              {accepted ? (
                <a
                  href={buildMailtoHref()}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-maroon-800 px-5 py-2.5 text-xs font-bold text-white shadow-[0_8px_20px_-8px_rgba(100,14,39,0.5)] transition-colors hover:bg-maroon-950 sm:text-sm"
                >
                  <Mail className="h-4 w-4" />
                  <span>Kirim via Aplikasi Email</span>
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-full bg-maroon-800/40 px-5 py-2.5 text-xs font-bold text-white sm:text-sm"
                >
                  <Mail className="h-4 w-4" />
                  <span>Kirim via Aplikasi Email</span>
                </button>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
