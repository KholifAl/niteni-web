import { useLayoutEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { CheckCircle2, Download, Settings } from 'lucide-react';
import { RELEASE_INFO } from '../config/release';
import { usePointerCapabilities } from '../hooks/usePointerCapabilities';
import { TiltCard } from './TiltCard';

interface InstallStripProps {
  onRequestDownload: () => void;
}

const STEPS = [
  {
    number: '01',
    icon: Download,
    title: 'Unduh APK di GitHub',
    description: 'Buka halaman rilis Niteni di GitHub lalu unduh file APK versi terbaru.',
  },
  {
    number: '02',
    icon: Settings,
    title: 'Izinkan Instalasi',
    description: 'Buka file APK yang terunduh, lalu aktifkan izin install dari sumber tak dikenal.',
  },
  {
    number: '03',
    icon: CheckCircle2,
    title: 'Isi Nama, Langsung Pakai',
    description:
      'Setelah terpasang, buka Niteni, masukkan namamu, dan langsung mulai mencatat.',
  },
];

const CARD_GAP = 16;

function MobileInstallSlideCard({
  step,
  index,
  total,
  progress,
  isActive,
  cardRef,
}: {
  step: (typeof STEPS)[number];
  index: number;
  total: number;
  progress: MotionValue<number>;
  isActive: boolean;
  cardRef?: React.RefObject<HTMLDivElement | null>;
}) {
  const Icon = step.icon;
  const center = index / Math.max(1, total - 1);
  const spread = 1 / Math.max(1, total - 1);

  const scale = useTransform(
    progress,
    [center - spread, center, center + spread],
    [0.91, 1, 0.91]
  );
  const opacity = useTransform(
    progress,
    [center - spread, center, center + spread],
    [0.42, 1, 0.42]
  );
  const y = useTransform(
    progress,
    [center - spread, center, center + spread],
    [12, 0, 12]
  );
  const rotate = useTransform(
    progress,
    [center - spread, center, center + spread],
    [-2.5, 0, 2.5]
  );
  const iconScale = useTransform(
    progress,
    [center - spread * 0.7, center, center + spread * 0.7],
    [0.86, 1.08, 0.86]
  );

  return (
    <motion.div
      ref={cardRef}
      style={{ scale, opacity, y, rotate, width: 'var(--card-w)' }}
      className="shrink-0 will-change-transform"
    >
      <div
        className={`glass-card flex flex-col items-center rounded-3xl px-6 py-7 text-center transition-colors duration-300 ${
          isActive
            ? 'border-maroon-700/25 bg-white/95 shadow-[0_22px_42px_-20px_rgba(100,14,39,0.28)]'
            : 'border-maroon-700/10 bg-white/75'
        }`}
      >
        <span className="inline-flex items-center rounded-full bg-rose-50 px-3 py-1 text-[10px] font-extrabold tracking-wider text-maroon-700 uppercase">
          Langkah {step.number}
        </span>

        <motion.div
          style={{ scale: iconScale }}
          className={`mt-4 flex h-14 w-14 items-center justify-center rounded-2xl transition-colors duration-300 ${
            isActive
              ? 'bg-gradient-to-br from-maroon-600 to-maroon-800 text-white shadow-[0_12px_24px_-10px_rgba(126,25,55,0.55)]'
              : 'bg-rose-50 text-maroon-700'
          }`}
        >
          <Icon className="h-6 w-6" />
        </motion.div>

        <h3 className="mt-4 text-lg font-extrabold tracking-tight text-ink">
          {step.title}
        </h3>
        <p className="mt-2 max-w-[230px] text-[13px] leading-relaxed text-ink-muted">
          {step.description}
        </p>
      </div>
    </motion.div>
  );
}

export function InstallStrip({ onRequestDownload }: InstallStripProps) {
  const { prefersReducedMotion } = usePointerCapabilities();
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const firstCardRef = useRef<HTMLDivElement>(null);

  const [slideStep, setSlideStep] = useState(() =>
    typeof window !== 'undefined'
      ? Math.min(310, window.innerWidth - 56) + CARD_GAP
      : 326
  );
  const [activeSlide, setActiveSlide] = useState(0);

  const { scrollYProgress } = useScroll({
    target: mobileTrackRef,
    offset: ['start start', 'end end'],
  });

  // Continuous bar shows scroll progress through each reading pause
  const smoothBarProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    mass: 0.4,
  });

  // Plateaued mapping: hold each step steady for reading, then slide decisively to the next
  const steppedProgress = useTransform(
    scrollYProgress,
    [0, 0.28, 0.36, 0.64, 0.72, 1],
    [0, 0, 0.5, 0.5, 1, 1]
  );

  const smoothSlideProgress = useSpring(steppedProgress, {
    stiffness: 180,
    damping: 26,
    mass: 0.45,
  });

  const trackX = useTransform(
    smoothSlideProgress,
    [0, 1],
    [0, -slideStep * (STEPS.length - 1)]
  );

  useMotionValueEvent(smoothSlideProgress, 'change', (latest) => {
    const idx = Math.min(
      STEPS.length - 1,
      Math.max(0, Math.round(latest * (STEPS.length - 1)))
    );
    setActiveSlide(idx);
  });

  useLayoutEffect(() => {
    const measure = () => {
      if (firstCardRef.current && firstCardRef.current.offsetWidth > 0) {
        setSlideStep(firstCardRef.current.offsetWidth + CARD_GAP);
      } else if (typeof window !== 'undefined') {
        setSlideStep(Math.min(310, window.innerWidth - 56) + CARD_GAP);
      }
    };

    measure();
    window.addEventListener('resize', measure, { passive: true });

    let resizeObserver: ResizeObserver | undefined;
    if (firstCardRef.current && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(measure);
      resizeObserver.observe(firstCardRef.current);
    }

    return () => {
      window.removeEventListener('resize', measure);
      resizeObserver?.disconnect();
    };
  }, []);

  const handleSelectMobileSlide = (index: number) => {
    setActiveSlide(index);
    const el = mobileTrackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const sectionTop = rect.top + window.scrollY;
    const scrollable = el.offsetHeight - window.innerHeight;
    if (scrollable > 0) {
      const targetStops = [0.08, 0.48, 0.88];
      const targetProgress = targetStops[index] ?? index / Math.max(1, STEPS.length - 1);
      window.scrollTo({
        top: sectionTop + targetProgress * scrollable,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="install" className="relative scroll-mt-16">
      {/* Mobile Scroll-Linked Horizontal Sliding Stage */}
      {prefersReducedMotion ? (
        <div className="px-5 py-14 md:hidden">
          <div className="mx-auto flex max-w-sm flex-col items-center text-center">
            <h2 className="text-2xl font-extrabold tracking-tight text-ink">
              Cara Install APK
            </h2>
            <p className="mt-1.5 text-sm text-ink-muted">
              Tiga langkah pasang Niteni di HP Android.
            </p>
            {RELEASE_INFO.apkUrl || RELEASE_INFO.releaseUrl ? (
              <a
                href={RELEASE_INFO.apkUrl ?? RELEASE_INFO.releaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 cursor-pointer text-sm font-bold text-maroon-800 underline underline-offset-4"
              >
                Unduh APK
              </a>
            ) : (
              <button
                type="button"
                onClick={onRequestDownload}
                className="mt-3 cursor-pointer text-sm font-bold text-maroon-800 underline underline-offset-4"
              >
                Unduh APK
              </button>
            )}

            <div className="mt-7 flex w-full flex-col gap-4">
              {STEPS.map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.number}
                    className="glass-card flex flex-col items-center rounded-2xl p-6 text-center"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-50 text-maroon-700">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-3 text-base font-extrabold tracking-tight text-ink">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <div ref={mobileTrackRef} className="relative h-[300vh] md:hidden">
          <div
            style={{ ['--card-w' as string]: 'min(310px, calc(100vw - 56px))' }}
            className="sticky top-16 flex h-[calc(100svh-4rem)] flex-col items-center justify-center overflow-x-clip py-6"
          >
            {/* Centered Header */}
            <div className="relative z-20 px-5 text-center">
              <h2 className="text-2xl font-extrabold tracking-tight text-ink">
                Cara Install APK
              </h2>
              <p className="mt-1.5 text-sm text-ink-muted">
                Tiga langkah pasang Niteni di HP Android.
              </p>
              {RELEASE_INFO.apkUrl || RELEASE_INFO.releaseUrl ? (
                <a
                  href={RELEASE_INFO.apkUrl ?? RELEASE_INFO.releaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-rose-50 px-4 py-1.5 text-xs font-bold text-maroon-800 ring-1 ring-maroon-700/15 transition-colors hover:bg-rose-100"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Unduh APK</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onRequestDownload}
                  className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-rose-50 px-4 py-1.5 text-xs font-bold text-maroon-800 ring-1 ring-maroon-700/15 transition-colors hover:bg-rose-100"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Unduh APK</span>
                </button>
              )}
            </div>

            {/* Horizontal Sliding Track */}
            <div className="relative z-10 mt-8 w-full overflow-x-clip py-2">
              <motion.div
                style={{
                  x: trackX,
                  paddingInline: 'calc(50% - var(--card-w) / 2)',
                  gap: CARD_GAP,
                }}
                className="flex w-max items-center will-change-transform"
              >
                {STEPS.map((step, idx) => (
                  <MobileInstallSlideCard
                    key={step.number}
                    step={step}
                    index={idx}
                    total={STEPS.length}
                    progress={smoothSlideProgress}
                    isActive={activeSlide === idx}
                    cardRef={idx === 0 ? firstCardRef : undefined}
                  />
                ))}
              </motion.div>
            </div>

            {/* Step dots + Progress bar */}
            <div className="relative z-20 mt-6 flex w-full max-w-[240px] flex-col items-center px-5">
              <div className="flex items-center gap-2">
                {STEPS.map((step, idx) => (
                  <button
                    key={step.number}
                    type="button"
                    onClick={() => handleSelectMobileSlide(idx)}
                    aria-label={`Lihat langkah ${step.number}`}
                    className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                      activeSlide === idx
                        ? 'w-7 bg-maroon-700'
                        : 'w-2 bg-maroon-700/20'
                    }`}
                  />
                ))}
              </div>

              <div className="mt-3 h-[2px] w-full overflow-hidden rounded-full bg-maroon-700/12">
                <motion.div
                  style={{ scaleX: smoothBarProgress, transformOrigin: 'left' }}
                  className="h-full w-full bg-gradient-to-r from-maroon-500 to-maroon-900"
                />
              </div>

              <p className="mt-2.5 text-[10px] font-semibold tracking-wider text-ink-subtle uppercase">
                Gulir untuk geser langkah ({STEPS[activeSlide].number}/03)
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Desktop 3-Column Grid */}
      <div className="hidden py-16 sm:py-20 md:block">
        <div className="relative z-20 mx-auto max-w-6xl px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                Cara Install APK
              </h2>
              <p className="mt-1.5 text-sm text-ink-muted sm:text-base">
                Tiga langkah pasang Niteni di HP Android.
              </p>
            </div>

            {RELEASE_INFO.apkUrl || RELEASE_INFO.releaseUrl ? (
              <a
                href={RELEASE_INFO.apkUrl ?? RELEASE_INFO.releaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="cursor-pointer text-sm font-bold text-maroon-800 underline underline-offset-4 transition-colors hover:text-maroon-600"
              >
                Unduh APK
              </a>
            ) : (
              <button
                type="button"
                onClick={onRequestDownload}
                className="cursor-pointer text-sm font-bold text-maroon-800 underline underline-offset-4 transition-colors hover:text-maroon-600"
              >
                Unduh APK
              </button>
            )}
          </div>

          <div className="mt-8 grid grid-cols-3 gap-4">
            {STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.number}
                  initial={{
                    opacity: 0,
                    x: idx === 0 ? -22 : idx === 2 ? 22 : 0,
                    y: 14,
                  }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.48,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <TiltCard maxTilt={4} className="h-full rounded-2xl">
                    <div className="glass-card flex h-full flex-col rounded-2xl p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-50 text-maroon-700">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="text-xl font-extrabold text-maroon-700/20">
                          {step.number}
                        </span>
                      </div>
                      <h3 className="mt-4 text-base font-extrabold tracking-tight text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                        {step.description}
                      </p>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
