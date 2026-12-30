import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { motion, useMotionValue } from 'framer-motion';
import berandaImg from '../assets/screenshots/niteni-beranda.jpg';
import { usePointerCapabilities } from '../hooks/usePointerCapabilities';
import { HeroSection } from './HeroSection';
import { PhoneMockup } from './PhoneMockup';
import { StickyFeatureShowcase } from './StickyFeatureShowcase';
import { TiltCard } from './TiltCard';

interface HeroToFeaturesStageProps {
  onRequestDownload: () => void;
}

interface StageMetrics {
  isDesktop: boolean;
  heroDocLeft: number;
  heroDocTop: number;
  heroWidth: number;
  heroHeight: number;
  targetLeft: number;
  targetWidth: number;
  targetHeight: number;
  stickyStartY: number;
  targetPinnedViewportTop: number;
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

const lerp = (start: number, end: number, t: number) => start + (end - start) * t;

export function HeroToFeaturesStage({
  onRequestDownload,
}: HeroToFeaturesStageProps) {
  const { prefersReducedMotion } = usePointerCapabilities();

  const heroSlotRef = useRef<HTMLDivElement>(null);
  const desktopFeatureContainerRef = useRef<HTMLDivElement>(null);
  const desktopStickyStageRef = useRef<HTMLDivElement>(null);
  const desktopFeatureSlotRef = useRef<HTMLDivElement>(null);
  const mobileFeatureContainerRef = useRef<HTMLDivElement>(null);
  const mobileStickyStageRef = useRef<HTMLDivElement>(null);
  const mobileFeatureSlotRef = useRef<HTMLDivElement>(null);

  const metricsRef = useRef<StageMetrics | null>(null);
  const activeFeatureIndexRef = useRef(0);
  const heroInteractiveRef = useRef(true);
  const featureInteractiveRef = useRef(true);

  const [bridgeWidth, setBridgeWidth] = useState<number | null>(null);
  const [isHeroInteractive, setIsHeroInteractive] = useState(true);
  const [isFeatureInteractive, setIsFeatureInteractive] = useState(true);
  const [shouldAnimateMount] = useState(() =>
    typeof window !== 'undefined' ? window.scrollY < 40 : true
  );

  const transitionProgress = useMotionValue(0);
  const bridgeX = useMotionValue(0);
  const bridgeY = useMotionValue(0);
  const bridgeScale = useMotionValue(1);
  const bridgeRotateZ = useMotionValue(0);
  const bridgeOpacity = useMotionValue(0);
  const featurePhoneOpacity = useMotionValue(1);

  const syncFromScroll = useCallback(() => {
    const m = metricsRef.current;
    if (!m || m.targetWidth <= 0 || m.targetHeight <= 0) return;

    const sy = window.scrollY;
    const p = clamp(sy / Math.max(1, m.stickyStartY), 0, 1);

    transitionProgress.set(p);

    const eased = p * p * (3 - 2 * p);

    const heroCenterX = m.heroDocLeft + m.heroWidth / 2;
    const heroCenterY = (sy < 0 ? m.heroDocTop - sy : m.heroDocTop) + m.heroHeight / 2;
    const targetCenterX = m.targetLeft + m.targetWidth / 2;
    const targetCenterY = m.targetPinnedViewportTop + m.targetHeight / 2;

    const cx = lerp(heroCenterX, targetCenterX, eased);
    const cy = lerp(heroCenterY, targetCenterY, eased);
    const scale = lerp(m.heroWidth / m.targetWidth, 1, eased);
    const rotateZ = lerp(-3, 0, eased);

    bridgeX.set(cx - m.targetWidth / 2);
    bridgeY.set(cy - m.targetHeight / 2);
    bridgeScale.set(scale);
    bridgeRotateZ.set(rotateZ);

    if (!m.isDesktop && activeFeatureIndexRef.current !== 0 && p < 1) {
      const fade = clamp((p - 0.72) / 0.28, 0, 1);
      bridgeOpacity.set(1 - fade);
      featurePhoneOpacity.set(fade);
    } else {
      const docked = p >= 0.999;
      bridgeOpacity.set(docked ? 0 : 1);
      featurePhoneOpacity.set(docked ? 1 : 0);
    }

    const nextHeroInteractive = sy <= 4;
    if (nextHeroInteractive !== heroInteractiveRef.current) {
      heroInteractiveRef.current = nextHeroInteractive;
      setIsHeroInteractive(nextHeroInteractive);
    }

    const nextFeatureInteractive = p >= 0.985;
    if (nextFeatureInteractive !== featureInteractiveRef.current) {
      featureInteractiveRef.current = nextFeatureInteractive;
      setIsFeatureInteractive(nextFeatureInteractive);
    }
  }, [
    bridgeOpacity,
    bridgeRotateZ,
    bridgeScale,
    bridgeX,
    bridgeY,
    featurePhoneOpacity,
    transitionProgress,
  ]);

  const measureMetrics = useCallback(() => {
    const heroEl = heroSlotRef.current;
    if (!heroEl) return;

    const isDesktop = window.innerWidth >= 1024;
    const sy = window.scrollY;

    const heroRect = heroEl.getBoundingClientRect();
    if (heroRect.width <= 0 || heroRect.height <= 0) return;

    const heroDocLeft = heroRect.left;
    const heroDocTop = heroRect.top + sy;

    const containerEl = isDesktop
      ? desktopFeatureContainerRef.current
      : mobileFeatureContainerRef.current;
    const stickyEl = isDesktop
      ? desktopStickyStageRef.current
      : mobileStickyStageRef.current;
    const targetEl = isDesktop
      ? desktopFeatureSlotRef.current
      : mobileFeatureSlotRef.current;

    if (!containerEl || !stickyEl || !targetEl) return;

    const containerRect = containerEl.getBoundingClientRect();
    const stickyRect = stickyEl.getBoundingClientRect();
    const targetRect = targetEl.getBoundingClientRect();
    if (targetRect.width <= 0 || targetRect.height <= 0) return;

    const stickyTopPx = parseFloat(getComputedStyle(stickyEl).top) || 64;
    const stickyStartY = Math.max(1, containerRect.top + sy - stickyTopPx);
    const targetOffsetInSticky = targetRect.top - stickyRect.top;
    const targetPinnedViewportTop = stickyTopPx + targetOffsetInSticky;

    metricsRef.current = {
      isDesktop,
      heroDocLeft,
      heroDocTop,
      heroWidth: heroRect.width,
      heroHeight: heroRect.height,
      targetLeft: targetRect.left,
      targetWidth: targetRect.width,
      targetHeight: targetRect.height,
      stickyStartY,
      targetPinnedViewportTop,
    };

    setBridgeWidth((prev) =>
      prev !== null && Math.abs(prev - targetRect.width) < 0.25
        ? prev
        : targetRect.width
    );

    syncFromScroll();
  }, [syncFromScroll]);

  const handleActiveFeatureIndexChange = useCallback(
    (index: number) => {
      activeFeatureIndexRef.current = index;
      syncFromScroll();
    },
    [syncFromScroll]
  );

  useLayoutEffect(() => {
    if (prefersReducedMotion) return;

    measureMetrics();

    const onScroll = () => syncFromScroll();
    const onResize = () => measureMetrics();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    let resizeObserver: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(measureMetrics);
      resizeObserver.observe(document.body);
      if (heroSlotRef.current) resizeObserver.observe(heroSlotRef.current);
      if (desktopFeatureContainerRef.current) {
        resizeObserver.observe(desktopFeatureContainerRef.current);
      }
      if (desktopStickyStageRef.current) {
        resizeObserver.observe(desktopStickyStageRef.current);
      }
      if (desktopFeatureSlotRef.current) {
        resizeObserver.observe(desktopFeatureSlotRef.current);
      }
      if (mobileFeatureContainerRef.current) {
        resizeObserver.observe(mobileFeatureContainerRef.current);
      }
      if (mobileStickyStageRef.current) {
        resizeObserver.observe(mobileStickyStageRef.current);
      }
      if (mobileFeatureSlotRef.current) {
        resizeObserver.observe(mobileFeatureSlotRef.current);
      }
    }

    let cancelled = false;
    document.fonts?.ready?.then(() => {
      if (!cancelled) measureMetrics();
    });

    return () => {
      cancelled = true;
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      resizeObserver?.disconnect();
    };
  }, [measureMetrics, prefersReducedMotion, syncFromScroll]);

  if (prefersReducedMotion) {
    return (
      <>
        <HeroSection onRequestDownload={onRequestDownload} />
        <StickyFeatureShowcase prefersReducedMotion />
      </>
    );
  }

  return (
    <>
      <HeroSection
        onRequestDownload={onRequestDownload}
        frontPhoneSlotRef={heroSlotRef}
        transitionProgress={transitionProgress}
        hideFrontPhone={bridgeWidth !== null}
      />
      <StickyFeatureShowcase
        desktopContainerRef={desktopFeatureContainerRef}
        desktopStickyRef={desktopStickyStageRef}
        desktopPhoneSlotRef={desktopFeatureSlotRef}
        mobileContainerRef={mobileFeatureContainerRef}
        mobileStickyRef={mobileStickyStageRef}
        mobilePhoneSlotRef={mobileFeatureSlotRef}
        phoneLayerOpacity={featurePhoneOpacity}
        transitionProgress={transitionProgress}
        isPhoneInteractive={isFeatureInteractive}
        onActiveIndexChange={handleActiveFeatureIndexChange}
      />

      {bridgeWidth !== null && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[6]"
        >
          <motion.div
            style={{
              x: bridgeX,
              y: bridgeY,
              scale: bridgeScale,
              rotate: bridgeRotateZ,
              opacity: bridgeOpacity,
              width: bridgeWidth,
              transformOrigin: '50% 50%',
            }}
            className="absolute top-0 left-0 will-change-transform"
          >
            <motion.div
              initial={shouldAnimateMount ? { opacity: 0, y: 26 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.68, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
            >
              <div
                className={
                  isHeroInteractive ? 'pointer-events-auto' : 'pointer-events-none'
                }
              >
                <TiltCard
                  maxTilt={7}
                  withGlare={isHeroInteractive}
                  disabled={!isHeroInteractive}
                  className="rounded-[2.6rem]"
                >
                  <PhoneMockup
                    src={berandaImg}
                    alt="Tampilan layar Beranda Bulanan aplikasi Niteni"
                  />
                </TiltCard>
              </div>
            </motion.div>
          </motion.div>
        </div>
      )}
    </>
  );
}
