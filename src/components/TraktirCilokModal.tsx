import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import QRCode from 'qrcode';
import { SquarePen, X } from 'lucide-react';
import { SUPPORT_INFO } from '../config/release';
import { buildDynamicQris } from '../utils/qris';
import { CilokIcon } from './CilokIcon';

interface TraktirCilokModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString('id-ID')}`;
}

export function TraktirCilokModal({ isOpen, onClose }: TraktirCilokModalProps) {
  const [selectedPreset, setSelectedPreset] = useState<number | 'custom'>('custom');
  const [customValue, setCustomValue] = useState('5000');
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const numericCustom = Math.max(0, parseInt(customValue.replace(/\D/g, ''), 10) || 0);
  const isBelowMin = selectedPreset === 'custom' && numericCustom < SUPPORT_INFO.minAmount;
  const isAboveMax = selectedPreset === 'custom' && numericCustom > SUPPORT_INFO.maxAmount;
  const activeAmount =
    selectedPreset === 'custom'
      ? Math.min(SUPPORT_INFO.maxAmount, Math.max(SUPPORT_INFO.minAmount, numericCustom))
      : selectedPreset;

  const dynamicPayload = useMemo(
    () => buildDynamicQris(SUPPORT_INFO.qrisStaticPayload, activeAmount),
    [activeAmount]
  );

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(dynamicPayload, {
      width: 360,
      margin: 1,
      errorCorrectionLevel: 'M',
      color: {
        dark: '#2B0410',
        light: '#FFFFFF',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });

    return () => {
      active = false;
    };
  }, [dynamicPayload]);

  const handleCustomChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const digitsOnly = event.target.value.replace(/\D/g, '').slice(0, 7);
    setCustomValue(digitsOnly);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="traktir-cilok-title"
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
            className="relative z-10 max-h-[94vh] w-full max-w-[420px] overflow-y-auto rounded-[24px] bg-white p-5 shadow-[0_32px_80px_-20px_rgba(74,9,27,0.42)] ring-1 ring-maroon-700/12 sm:p-6"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3">
              <h2
                id="traktir-cilok-title"
                className="text-lg font-extrabold tracking-tight text-ink sm:text-[19px]"
              >
                {SUPPORT_INFO.title}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup jendela traktir cilok"
                className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full bg-canvas text-ink-muted transition-colors hover:bg-rose-50 hover:text-maroon-800"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            <p className="mt-1.5 text-[12.5px] leading-snug text-ink-muted">
              Pilih salah satu nominal atau isi nominal bebas sesukamu. Kode QRIS akan otomatis
              menyesuaikan!
            </p>

            {/* Preset pills with cilok skewer icon */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
              {SUPPORT_INFO.presets.map((amount) => {
                const isSelected = selectedPreset === amount;
                return (
                  <button
                    key={amount}
                    type="button"
                    onClick={() => setSelectedPreset(amount)}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition-all ${
                      isSelected
                        ? 'border-maroon-800 bg-gradient-to-br from-[#7E1937] to-[#560B21] text-white shadow-[0_6px_14px_-6px_rgba(100,14,39,0.5)]'
                        : 'border-maroon-700/15 bg-white text-ink hover:border-maroon-700/35 hover:bg-rose-50/50'
                    }`}
                  >
                    <CilokIcon
                      className={`h-3.5 w-3.5 ${isSelected ? 'text-rose-100' : 'text-ink-muted'}`}
                    />
                    <span>{formatRupiah(amount)}</span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => setSelectedPreset('custom')}
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition-all ${
                  selectedPreset === 'custom'
                    ? 'border-maroon-800 bg-gradient-to-br from-[#7E1937] to-[#560B21] text-white shadow-[0_6px_14px_-6px_rgba(100,14,39,0.5)]'
                    : 'border-maroon-700/15 bg-white text-ink hover:border-maroon-700/35 hover:bg-rose-50/50'
                }`}
              >
                <SquarePen
                  className={`h-3.5 w-3.5 ${
                    selectedPreset === 'custom' ? 'text-rose-100' : 'text-ink-muted'
                  }`}
                />
                <span>Nominal Bebas</span>
              </button>
            </div>

            {/* Custom nominal input */}
            <AnimatePresence initial={false}>
              {selectedPreset === 'custom' && (
                <motion.div
                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                  animate={{ opacity: 1, height: 'auto', marginTop: 12 }}
                  exit={{ opacity: 0, height: 0, marginTop: 0 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="rounded-2xl border border-dashed border-maroon-700/18 bg-canvas/55 px-3.5 py-2.5">
                    <label
                      htmlFor="custom-cilok-amount"
                      className="block text-[11px] font-bold text-ink"
                    >
                      Mau traktir berapa?
                    </label>
                    <div
                      className={`mt-1.5 flex items-center gap-2 rounded-xl border bg-white px-3 py-1.5 focus-within:ring-2 ${
                        isBelowMin || isAboveMax
                          ? 'border-maroon-400 focus-within:border-maroon-400 focus-within:ring-maroon-400/20'
                          : 'border-maroon-700/30 focus-within:border-maroon-700 focus-within:ring-maroon-700/15'
                      }`}
                    >
                      <span className="text-xs font-extrabold text-maroon-800">Rp</span>
                      <input
                        id="custom-cilok-amount"
                        type="text"
                        inputMode="numeric"
                        value={customValue}
                        onChange={handleCustomChange}
                        placeholder="5000"
                        className="w-full bg-transparent text-sm font-extrabold text-ink outline-none placeholder:text-ink-subtle/60"
                      />
                    </div>
                    {isBelowMin ? (
                      <p className="mt-1.5 text-[11px] font-semibold text-maroon-400">
                        Minimal nominal QRIS {formatRupiah(SUPPORT_INFO.minAmount)} (ditampilkan{' '}
                        {formatRupiah(activeAmount)})
                      </p>
                    ) : isAboveMax ? (
                      <p className="mt-1.5 text-[11px] font-semibold text-maroon-400">
                        Maksimal nominal QRIS {formatRupiah(SUPPORT_INFO.maxAmount)} (ditampilkan{' '}
                        {formatRupiah(activeAmount)})
                      </p>
                    ) : (
                      <p className="mt-1.5 text-[11px] text-ink-muted">
                        QRIS otomatis bernilai{' '}
                        <strong className="font-bold text-maroon-800">
                          {formatRupiah(activeAmount)}
                        </strong>
                      </p>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Auto-generated QRIS card */}
            <div className="mt-3.5 rounded-2xl border border-maroon-700/10 bg-canvas/35 p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-maroon-900">
                  {SUPPORT_INFO.merchantName}
                </span>
                <span className="rounded-full bg-rose-50 px-2.5 py-0.5 text-[11px] font-extrabold text-maroon-800 ring-1 ring-maroon-700/10">
                  {formatRupiah(activeAmount)}
                </span>
              </div>

              <div className="mt-3 flex justify-center">
                <div className="flex h-44 w-44 items-center justify-center rounded-xl bg-white p-2 shadow-[0_6px_20px_-10px_rgba(100,14,39,0.16)] ring-1 ring-maroon-700/8 sm:h-[184px] sm:w-[184px]">
                  {qrDataUrl && (
                    <img
                      src={qrDataUrl}
                      alt={`Kode QRIS ${SUPPORT_INFO.merchantName} senilai ${formatRupiah(activeAmount)}`}
                      className="h-full w-full object-contain"
                    />
                  )}
                </div>
              </div>

              <div className="mt-2 text-[11px] font-medium text-ink-muted">
                NMID: {SUPPORT_INFO.nmid}
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="mt-4 w-full cursor-pointer rounded-xl bg-gradient-to-r from-[#721C35] via-[#640E27] to-[#4A091B] py-2.5 text-xs font-bold text-white shadow-[0_10px_22px_-10px_rgba(100,14,39,0.5)] transition-transform hover:-translate-y-0.5 active:translate-y-0 sm:text-sm"
            >
              Selesai &amp; Tutup
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
