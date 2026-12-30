import { useEffect, useRef, useState, type RefObject } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import {
  EyeOff,
  PieChart,
  PiggyBank,
  Wallet,
} from 'lucide-react';
import berandaImg from '../assets/screenshots/niteni-beranda.jpg';
import privasiImg from '../assets/screenshots/niteni-privasi.jpg';
import analisisImg from '../assets/screenshots/niteni-analisis.jpg';
import rencanaImg from '../assets/screenshots/niteni-rencana.jpg';
import { PhoneMockup } from './PhoneMockup';

interface FeatureChapter {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  detail: string;
  icon: typeof Wallet;
  image: string;
  imageAlt: string;
}

const CHAPTERS: FeatureChapter[] = [
  {
    id: 'beranda',
    number: '01',
    title: 'Ringkasan Saldo & Kategori',
    shortTitle: 'Beranda',
    description:
      'Lihat saldo, total masuk-keluar, rata-rata harian, dan ringkasan kategori dalam satu halaman.',
    detail: 'Tinggal geser antar bulan, ganti mode Harian/Bulanan, atau catat cepat lewat tombol +.',
    icon: Wallet,
    image: berandaImg,
    imageAlt: 'Layar Beranda Bulanan Niteni menampilkan saldo, pengeluaran, pemasukan, dan kategori',
  },
  {
    id: 'privasi',
    number: '02',
    title: 'Catatan Harian & Mode Privasi',
    shortTitle: 'Privasi',
    description:
      'Cek catatan per tanggal dan sembunyikan semua nominal sekali ketuk saat buka aplikasi di tempat umum.',
    detail: 'Data tersimpan lokal di HP sendiri, tanpa perlu daftar akun atau login.',
    icon: EyeOff,
    image: privasiImg,
    imageAlt: 'Layar Beranda Harian Niteni dengan Mode Privasi aktif menyembunyikan nominal',
  },
  {
    id: 'analisis',
    number: '03',
    title: 'Analisis Proporsi Pengeluaran',
    shortTitle: 'Analisis',
    description:
      'Pantau porsi pengeluaran dan pemasukan bulanan lewat diagram per kategori dan jumlah transaksinya.',
    detail: 'Langsung kelihatan kategori mana yang paling banyak menyedot pengeluaran.',
    icon: PieChart,
    image: analisisImg,
    imageAlt: 'Layar Analisis dan Mutasi Niteni menampilkan grafik proporsi pengeluaran per kategori',
  },
  {
    id: 'rencana',
    number: '04',
    title: 'Rencana & Jatah Harian',
    shortTitle: 'Rencana',
    description:
      'Atur siklus sesuai tanggal gajian, pantau sisa jatah hari ini, dan cek hemat atau minus di kalender siklus.',
    detail: 'Bantu jaga pengeluaran tetap aman sampai siklus berikutnya tanpa hitung manual.',
    icon: PiggyBank,
    image: rencanaImg,
    imageAlt: 'Layar Rencana Niteni menampilkan jatah hari ini, dana siklus, dan kalender siklus',
  },
];

export const FEATURE_DESKTOP_PHONE_WIDTH_CLASS = 'w-[268px]';
export const FEATURE_MOBILE_PHONE_WIDTH_CLASS =
  'w-[min(232px,calc((100svh-15.5rem)*0.46))] sm:w-[min(264px,calc((100svh-17rem)*0.46))]';

interface StickyFeatureShowcaseProps {
  desktopContainerRef?: RefObject<HTMLDivElement | null>;
  desktopStickyRef?: RefObject<HTMLDivElement | null>;
  desktopPhoneSlotRef?: RefObject<HTMLDivElement | null>;
  mobileContainerRef?: RefObject<HTMLDivElement | null>;
  mobileStickyRef?: RefObject<HTMLDivElement | null>;
  mobilePhoneSlotRef?: RefObject<HTMLDivElement | null>;
  phoneLayerOpacity?: MotionValue<number>;
  transitionProgress?: MotionValue<number>;
  isPhoneInteractive?: boolean;
  prefersReducedMotion?: boolean;
  onActiveIndexChange?: (index: number) => void;
}

function ShowcaseVisual({
  chapter,
  isMobileStage = false,
}: {
  chapter: FeatureChapter;
  isMobileStage?: boolean;
}) {
  const singleWidthClass = isMobileStage
    ? FEATURE_MOBILE_PHONE_WIDTH_CLASS
    : FEATURE_DESKTOP_PHONE_WIDTH_CLASS;

  return (
    <div className="relative flex w-full items-center justify-center">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={chapter.id}
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -12, scale: 0.97 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex flex-col items-center"
        >
          <div className={`relative ${singleWidthClass}`}>
            <PhoneMockup
              src={chapter.image}
              alt={chapter.imageAlt}
            />
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function StickyFeatureShowcase({
  desktopContainerRef,
  desktopStickyRef,
  desktopPhoneSlotRef,
  mobileContainerRef,
  mobileStickyRef,
  mobilePhoneSlotRef,
  phoneLayerOpacity,
  transitionProgress,
  isPhoneInteractive = true,
  prefersReducedMotion = false,
  onActiveIndexChange,
}: StickyFeatureShowcaseProps) {
  const localDesktopContainerRef = useRef<HTMLDivElement>(null);
  const localMobileContainerRef = useRef<HTMLDivElement>(null);
  const desktopRef = desktopContainerRef ?? localDesktopContainerRef;
  const mobileRef = mobileContainerRef ?? localMobileContainerRef;

  const fallbackTransition = useMotionValue(1);
  const effectiveTransition = transitionProgress ?? fallbackTransition;

  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const { scrollYProgress: desktopScrollYProgress } = useScroll({
    target: desktopRef,
    offset: ['start start', 'end end'],
  });

  const { scrollYProgress: mobileScrollYProgress } = useScroll({
    target: mobileRef,
    offset: ['start start', 'end end'],
  });

  // Parallax transforms inside the desktop sticky stage (0px at handoff pixel)
  const phoneStageY = useTransform(desktopScrollYProgress, [0, 1], [0, -24]);

  // Mobile copy fades in smoothly once the Hero phone finishes shrinking and docking
  const mobileContentOpacity = useTransform(effectiveTransition, [0.74, 0.98], [0, 1]);
  const mobileContentY = useTransform(effectiveTransition, [0.74, 0.98], [16, 0]);

  useEffect(() => {
    onActiveIndexChange?.(activeIndex);
  }, [activeIndex, onActiveIndexChange]);

  useMotionValueEvent(desktopScrollYProgress, 'change', (latest) => {
    if (!isDesktop) return;
    const idx = Math.min(
      CHAPTERS.length - 1,
      Math.max(0, Math.floor(latest * CHAPTERS.length))
    );
    setActiveIndex(idx);
  });

  useMotionValueEvent(mobileScrollYProgress, 'change', (latest) => {
    if (isDesktop || prefersReducedMotion) return;
    const idx = Math.min(
      CHAPTERS.length - 1,
      Math.max(0, Math.floor(latest * CHAPTERS.length))
    );
    setActiveIndex(idx);
  });

  const scrollToChapter = (
    targetEl: HTMLDivElement | null,
    index: number
  ) => {
    setActiveIndex(index);
    if (!targetEl) return;
    const rect = targetEl.getBoundingClientRect();
    const sectionTop = rect.top + window.scrollY;
    const scrollable = targetEl.offsetHeight - window.innerHeight;
    if (scrollable > 0) {
      const targetProgress = (index + 0.15) / CHAPTERS.length;
      window.scrollTo({
        top: sectionTop + targetProgress * scrollable,
        behavior: 'smooth',
      });
    }
  };

  const activeChapter = CHAPTERS[activeIndex];

  return (
    <section id="fitur" className="relative scroll-mt-16">
      {/* Desktop Sticky Scroll-Driven Showcase */}
      <div ref={desktopRef} className="relative hidden lg:block lg:h-[260vh]">
        <div
          ref={desktopStickyRef}
          className="sticky top-16 flex h-[calc(100vh-4rem)] items-center overflow-x-clip border-y border-maroon-700/8"
        >
          {/* Stationary background step number */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-6 bottom-2 text-[14rem] leading-none font-extrabold tabular-nums text-maroon-700/[0.045] select-none"
          >
            {activeChapter.number}
          </div>

          <div className="mx-auto grid w-full max-w-6xl grid-cols-12 items-center gap-12 px-8">
            {/* Left interactive scroll-linked feature list */}
            <div className="relative z-20 col-span-6 pl-6">
              {/* Vertical scroll progress rail */}
              <div className="absolute top-2 bottom-2 left-0 w-[2px] bg-maroon-700/12">
                <motion.div
                  style={{ scaleY: desktopScrollYProgress, transformOrigin: 'top' }}
                  className="h-full w-full bg-gradient-to-b from-maroon-500 to-maroon-900"
                />
              </div>

              <div className="space-y-2">
                {CHAPTERS.map((chapter, idx) => {
                  const Icon = chapter.icon;
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => scrollToChapter(desktopRef.current, idx)}
                      className={`group w-full cursor-pointer rounded-2xl border px-5 py-4 text-left transition-all duration-300 ${
                        isActive
                          ? 'border-maroon-700/15 bg-white shadow-[0_14px_34px_-18px_rgba(100,14,39,0.22)]'
                          : 'border-transparent bg-transparent hover:bg-white/60'
                      }`}
                    >
                      <div className="flex items-start gap-3.5">
                        <div
                          className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                            isActive
                              ? 'bg-maroon-700 text-white'
                              : 'bg-rose-50 text-maroon-700 group-hover:bg-rose-100'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-baseline gap-2.5">
                            <span
                              className={`text-xs font-extrabold ${
                                isActive ? 'text-maroon-700' : 'text-ink-subtle'
                              }`}
                            >
                              {chapter.number}
                            </span>
                            <h3
                              className={`text-base font-extrabold tracking-tight ${
                                isActive ? 'text-ink' : 'text-ink-muted'
                              }`}
                            >
                              {chapter.title}
                            </h3>
                          </div>
                          <AnimatePresence initial={false}>
                            {isActive && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                                className="overflow-hidden"
                              >
                                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                                  {chapter.description}
                                </p>
                                <p className="mt-1.5 text-xs font-semibold text-maroon-700">
                                  {chapter.detail}
                                </p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right parallax preview stage (z-[5] so mascot can float in front of phones) */}
            <div className="relative z-[5] col-span-6 flex items-center justify-center">
              {/* Invariant measurement anchor outside scroll parallax */}
              <div
                aria-hidden="true"
                className="pointer-events-none invisible absolute inset-0 flex items-center justify-center"
              >
                <div
                  ref={desktopPhoneSlotRef}
                  className={FEATURE_DESKTOP_PHONE_WIDTH_CLASS}
                >
                  <PhoneMockup src={berandaImg} alt="" />
                </div>
              </div>
              <motion.div
                style={phoneLayerOpacity ? { opacity: phoneLayerOpacity } : undefined}
                className={`relative w-full ${isPhoneInteractive ? '' : 'pointer-events-none'}`}
              >
                <motion.div style={{ y: phoneStageY }} className="relative w-full">
                  <ShowcaseVisual chapter={activeChapter} />
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Sticky Scroll-Driven Showcase with Shrunken Bottom Phone */}
      {prefersReducedMotion ? (
        <div className="border-y border-maroon-700/8 px-5 py-12 sm:px-6 lg:hidden">
          <div className="mx-auto flex max-w-md flex-col items-center text-center">
            <div className="inline-flex items-center gap-1 rounded-full border border-maroon-700/12 bg-white/85 p-1 shadow-[0_10px_28px_-16px_rgba(100,14,39,0.22)] backdrop-blur-md">
              {CHAPTERS.map((chapter, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`cursor-pointer rounded-full text-[11px] font-bold tabular-nums transition-colors ${
                      active
                        ? 'bg-gradient-to-r from-maroon-700 to-maroon-900 px-3 py-1.5 text-white'
                        : 'px-2.5 py-1.5 text-ink-subtle hover:text-maroon-700'
                    }`}
                  >
                    {active ? `${chapter.number} · ${chapter.shortTitle}` : chapter.number}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 min-h-[78px]">
              <h3 className="text-lg font-extrabold tracking-tight text-ink sm:text-xl">
                {activeChapter.title}
              </h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-ink-muted sm:text-sm">
                {activeChapter.description}
              </p>
            </div>

            <div className="mt-6 w-full">
              <ShowcaseVisual chapter={activeChapter} isMobileStage />
            </div>
          </div>
        </div>
      ) : (
        <div ref={mobileRef} className="relative h-[280vh] lg:hidden">
          <div
            ref={mobileStickyRef}
            className="sticky top-16 flex h-[calc(100svh-4rem)] flex-col items-center justify-center gap-3.5 overflow-x-clip border-y border-maroon-700/8 px-5 py-3 sm:gap-5 sm:px-6 sm:py-5"
          >
            {/* Subtle background chapter watermark */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-4 bottom-2 text-[6.5rem] leading-none font-extrabold tabular-nums text-maroon-700/[0.045] select-none"
            >
              {activeChapter.number}
            </div>

            {/* Top controls + copy fade in right as Hero phone docks at bottom */}
            <motion.div
              style={{ opacity: mobileContentOpacity, y: mobileContentY }}
              className="relative z-20 flex w-full max-w-md flex-col items-center text-center"
            >
              {/* Floating editorial pill-track stepper */}
              <div className="inline-flex items-center gap-1 rounded-full border border-maroon-700/12 bg-white/85 p-1 shadow-[0_10px_28px_-16px_rgba(100,14,39,0.22)] backdrop-blur-md">
                {CHAPTERS.map((chapter, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={chapter.id}
                      type="button"
                      onClick={() => scrollToChapter(mobileRef.current, idx)}
                      className={`relative cursor-pointer rounded-full text-[11px] font-bold tabular-nums transition-colors ${
                        active
                          ? 'px-3 py-1.5 text-white'
                          : 'px-2.5 py-1.5 text-ink-subtle hover:text-maroon-700'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="mobile-feature-active-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-gradient-to-r from-maroon-700 to-maroon-900 shadow-[0_6px_14px_-6px_rgba(100,14,39,0.55)]"
                        />
                      )}
                      <span className="relative z-10 whitespace-nowrap">
                        {active ? `${chapter.number} · ${chapter.shortTitle}` : chapter.number}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Delicate centered hairline scroll progress bar */}
              <div className="mt-2.5 h-[2px] w-28 overflow-hidden rounded-full bg-maroon-700/12">
                <motion.div
                  style={{ scaleX: mobileScrollYProgress, transformOrigin: 'left' }}
                  className="h-full w-full bg-gradient-to-r from-maroon-500 to-maroon-900"
                />
              </div>

              {/* Fixed-min-height copy block so bottom phone anchor never shifts */}
              <div className="mt-3 flex min-h-[84px] w-full flex-col items-center justify-start sm:mt-4 sm:min-h-[88px]">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={activeChapter.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col items-center"
                  >
                    <h3 className="text-lg leading-snug font-extrabold tracking-tight text-ink sm:text-xl">
                      {activeChapter.title}
                    </h3>
                    <p className="mt-1.5 max-w-xs text-[13px] leading-relaxed text-ink-muted sm:max-w-md sm:text-sm">
                      {activeChapter.description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Bottom shrunken phone stage */}
            <div className="relative z-[5] flex w-full flex-col items-center pt-1 pb-1">
              {/* Invariant measurement anchor at top-center of ShowcaseVisual */}
              <div
                aria-hidden="true"
                className="pointer-events-none invisible absolute inset-x-0 top-1 flex justify-center"
              >
                <div
                  ref={mobilePhoneSlotRef}
                  className={FEATURE_MOBILE_PHONE_WIDTH_CLASS}
                >
                  <PhoneMockup src={berandaImg} alt="" />
                </div>
              </div>

              <motion.div
                style={phoneLayerOpacity ? { opacity: phoneLayerOpacity } : undefined}
                className={`w-full ${isPhoneInteractive ? '' : 'pointer-events-none'}`}
              >
                <ShowcaseVisual chapter={activeChapter} isMobileStage />
              </motion.div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
