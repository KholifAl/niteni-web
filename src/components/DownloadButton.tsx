import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import { RELEASE_INFO } from '../config/release';

interface DownloadButtonProps {
  onRequestDownload: () => void;
  variant?: 'primary' | 'inverted' | 'compact';
  showMeta?: boolean;
  label?: string;
  className?: string;
}

export function DownloadButton({
  onRequestDownload,
  variant = 'primary',
  showMeta = false,
  label = 'Download APK',
  className = '',
}: DownloadButtonProps) {
  const styles = {
    primary:
      'shimmer-btn bg-gradient-to-br from-[#941C38] via-[#7E1937] to-[#640E27] text-white shadow-[0_14px_30px_-10px_rgba(126,25,55,0.5)] hover:shadow-[0_18px_36px_-10px_rgba(126,25,55,0.62)] px-6 py-3.5 text-sm sm:text-base rounded-2xl',
    inverted:
      'shimmer-btn bg-white text-maroon-800 shadow-[0_14px_32px_-12px_rgba(31,18,22,0.28)] hover:bg-rose-50 px-7 py-4 text-sm sm:text-base rounded-2xl',
    compact:
      'shimmer-btn bg-gradient-to-br from-[#941C38] to-[#640E27] text-white shadow-[0_8px_20px_-8px_rgba(126,25,55,0.5)] px-4 py-2.5 text-xs sm:text-sm rounded-xl',
  }[variant];

  const classes = `group relative inline-flex cursor-pointer items-center justify-center gap-2.5 overflow-hidden font-bold tracking-tight transition-shadow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon-700 ${styles} ${className}`;

  const content = (
    <>
      <span className="relative z-10 inline-flex items-center justify-center transition-transform duration-300 group-hover:translate-y-0.5">
        <Download className={variant === 'compact' ? 'h-4 w-4' : 'h-[18px] w-[18px]'} />
      </span>
      <span className="relative z-10 flex flex-col items-start leading-tight">
        <span>{label}</span>
        {showMeta && (
          <span
            className={`text-[11px] font-medium ${
              variant === 'inverted' ? 'text-ink-muted' : 'text-rose-100/90'
            }`}
          >
            {RELEASE_INFO.minAndroid} • Gratis • {RELEASE_INFO.releaseHostLabel}
          </span>
        )}
      </span>
    </>
  );

  if (RELEASE_INFO.apkUrl) {
    return (
      <motion.a
        href={RELEASE_INFO.apkUrl}
        download={RELEASE_INFO.fileName}
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 420, damping: 24 }}
        className={classes}
      >
        {content}
      </motion.a>
    );
  }

  if (RELEASE_INFO.releaseUrl) {
    return (
      <motion.a
        href={RELEASE_INFO.releaseUrl}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 420, damping: 24 }}
        className={classes}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      onClick={onRequestDownload}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
      className={classes}
    >
      {content}
    </motion.button>
  );
}
