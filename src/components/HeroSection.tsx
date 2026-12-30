import { useEffect, useRef, useState, type RefObject } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import berandaImg from '../assets/screenshots/niteni-beranda.jpg';
import welcomeImg from '../assets/screenshots/niteni-welcome.jpg';
import { RELEASE_INFO } from '../config/release';
import { DownloadButton } from './DownloadButton';
import { PhoneMockup } from './PhoneMockup';
import { TiltCard } from './TiltCard';

interface HeroSectionProps {
  onRequestDownload: () => void;
  frontPhoneSlotRef?: RefObject<HTMLDivElement | null>;
  transitionProgress?: MotionValue<number>;
  hideFrontPhone?: boolean;
}

export function HeroSection({
  onRequestDownload,
  frontPhoneSlotRef,
  transitionProgress,
  hideFrontPhone = false,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const effectiveProgress = transitionProgress ?? scrollYProgress;

  // Strong, unmistakable multi-axis parallax separation
  const watermarkX = useTransform(scrollYProgress, [0, 1], [0, isDesktop ? -130 : -90]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, isDesktop ? 28 : -16]);
  const backPhoneX = useTransform(effectiveProgress, [0, 0.78], [0, isDesktop ? 48 : 34]);
  const backPhoneY = useTransform(effectiveProgress, [0, 0.78], [0, isDesktop ? 60 : 40]);
  const backPhoneRotate = useTransform(effectiveProgress, [0, 0.78], [6, 14]);
  const backPhoneScale = useTransform(effectiveProgress, [0, 0.78], [1, 0.9]);
  const backPhoneOpacity = useTransform(effectiveProgress, [0.05, 0.58], [0.95, 0]);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative overflow-x-clip pt-6 pb-10 sm:pt-7 sm:pb-16 lg:pt-6 lg:pb-16"
    >
      {/* Oversized horizontal parallax watermark */}
      <motion.div
        aria-hidden="true"
        style={{ x: watermarkX }}
        className="pointer-events-none absolute top-1/2 left-0 -z-10 -translate-y-1/2 text-[9rem] font-extrabold tracking-[0.14em] whitespace-nowrap text-maroon-700/[0.045] select-none sm:text-[13rem] lg:text-[16rem]"
      >
        NITENI&nbsp;&nbsp;MUTASI&nbsp;&nbsp;KEUANGAN
      </motion.div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-7 px-5 sm:gap-10 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left copy column — left-aligned on mobile & desktop, with top-right room for mascot on mobile */}
        <motion.div
          style={{ y: copyY }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 flex flex-col items-start text-left lg:col-span-6"
        >
          <h1 className="pr-14 text-[2rem] leading-[1.12] font-extrabold tracking-tight text-ink sm:pr-16 sm:text-5xl lg:pr-0 lg:text-[3.5rem] lg:leading-[1.07]">
            Catat Keuangan &amp;{' '}
            <span className="text-maroon-gradient">Atur Jatah Harian</span> Lebih Rapi.
          </h1>

          <p className="mt-4 max-w-sm pr-8 text-[15px] leading-relaxed text-ink-muted sm:mt-5 sm:max-w-lg sm:pr-0 sm:text-lg">
            Aplikasi Android untuk catat pemasukan, atur budget siklus, dan lihat porsi pengeluaran. Langsung pakai tanpa akun, data tersimpan di HP sendiri.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-start gap-3.5 sm:mt-6 sm:gap-4">
            <DownloadButton
              onRequestDownload={onRequestDownload}
              variant="primary"
              label="Download APK"
              className="shrink-0 !px-5 !py-3 sm:!px-6 sm:!py-3.5"
            />
            <div className="flex flex-col items-start border-l border-maroon-700/15 pl-3.5 text-left leading-tight">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-ink sm:text-sm">
                <span>Gratis</span>
                <span className="text-maroon-700/35" aria-hidden="true">&middot;</span>
                <span>{RELEASE_INFO.minAndroid}</span>
              </div>
              <span className="mt-0.5 text-[11px] font-semibold text-ink-muted sm:text-xs">
                Unduh via {RELEASE_INFO.releaseHostLabel}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Right multi-axis parallax phone stage (z-[5] so mascot can float in front of phones) */}
        <div className="relative z-[5] mx-auto flex w-full max-w-[350px] items-center justify-center pt-0 sm:max-w-[440px] sm:pt-2 lg:col-span-6 lg:max-w-none lg:pt-0">
          <div className="relative flex w-full items-center justify-center">
            {/* Back phone — glides down, right & fades out as front phone travels */}
            <motion.div
              style={{
                y: backPhoneY,
                x: backPhoneX,
                rotate: backPhoneRotate,
                scale: backPhoneScale,
                opacity: backPhoneOpacity,
              }}
              className="relative z-[1] -ml-14 mt-10 w-[50%] max-w-[235px] will-change-transform sm:-ml-16 sm:w-[48%] sm:max-w-[250px]"
            >
              <motion.div
                initial={{ opacity: 0, x: 28, y: 20 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ duration: 0.72, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              >
                <TiltCard maxTilt={6} className="rounded-[2.6rem]">
                  <PhoneMockup
                    src={welcomeImg}
                    alt="Tampilan layar awal selamat datang aplikasi Niteni"
                  />
                </TiltCard>
              </motion.div>
            </motion.div>

            {/* Front phone slot — kept static in flow for exact measurement */}
            <div
              ref={frontPhoneSlotRef}
              className="relative z-[2] -order-1 w-[56%] max-w-[265px] sm:w-[54%] sm:max-w-[292px]"
            >
              {hideFrontPhone ? (
                <div aria-hidden="true">
                  <PhoneMockup
                    src={berandaImg}
                    alt=""
                    className="pointer-events-none invisible"
                  />
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.68, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
                >
                  <TiltCard maxTilt={7} className="rounded-[2.6rem]">
                    <PhoneMockup
                      src={berandaImg}
                      alt="Tampilan layar Beranda Bulanan aplikasi Niteni"
                    />
                  </TiltCard>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
