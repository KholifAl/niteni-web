import { useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { usePointerCapabilities } from '../hooks/usePointerCapabilities';
import { MASCOT_EXPRESSIONS, MascotAvatar } from './MascotAvatar';

const MOBILE_STOP_POINTS = [0, 0.12, 0.2, 0.38, 0.56, 0.64, 0.84, 1];
const DESKTOP_STOP_POINTS = [0, 0.14, 0.24, 0.42, 0.6, 0.76, 0.86, 1];

const BURST_DOTS = [
  { x: -34, y: -28, color: '#941C38', size: 7 },
  { x: 36, y: -24, color: '#FCB86F', size: 8 },
  { x: -28, y: 28, color: '#C8727F', size: 6 },
  { x: 32, y: 26, color: '#7E1937', size: 6 },
];

export function ScrollCompanionMascot() {
  const { enableMouseEffects, prefersReducedMotion } = usePointerCapabilities();
  const [expressionIndex, setExpressionIndex] = useState(0);
  const [burstKey, setBurstKey] = useState(0);
  const [isBlinking, setIsBlinking] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 1024 : false
  );
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });
  const [isAtTop, setIsAtTop] = useState(() =>
    typeof window !== 'undefined' ? window.scrollY < 80 : true
  );

  const { scrollY, scrollYProgress } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsAtTop(latest < 80);
  });

  // Ultra-silky, slow-trailing spring progression
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 22,
    damping: 14,
    mass: 1.2,
  });

  // Gentle banking tilt from scroll velocity
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    stiffness: 60,
    damping: 20,
  });
  const velocityTilt = useTransform(smoothVelocity, [-2400, 2400], [-7, 7]);

  const activeStopPoints = isMobile ? MOBILE_STOP_POINTS : DESKTOP_STOP_POINTS;

  // Continuous targets staying strictly on the safe outer margins inside sections
  const rawX = useTransform(
    smoothProgress,
    activeStopPoints,
    isMobile
      ? [89, 91, 9, 8, 10, 9, 90, 89]
      : [88, 91, 6, 4, 7, 5, 89, 90]
  );
  const rawY = useTransform(
    smoothProgress,
    activeStopPoints,
    isMobile
      ? [16, 44, 20, 48, 68, 36, 26, 62]
      : [18, 46, 22, 50, 70, 38, 28, 62]
  );
  const rawRotate = useTransform(
    smoothProgress,
    activeStopPoints,
    [-10, 10, -14, 10, -12, 8, 350, 360]
  );
  const scrollScale = useTransform(
    smoothProgress,
    activeStopPoints,
    [1.0, 0.96, 1.0, 1.02, 0.98, 0.96, 1.02, 1.0]
  );

  // Second cushioned spring layer for extra smooth, unhurried left <-> right glide
  const smoothX = useSpring(rawX, { stiffness: 16, damping: 11, mass: 1.4 });
  const smoothY = useSpring(rawY, { stiffness: 20, damping: 12, mass: 1.2 });
  const smoothRotate = useSpring(rawRotate, { stiffness: 16, damping: 11, mass: 1.4 });

  const mascotSize = isMobile ? 38 : 82;
  const burstScale = isMobile ? 0.62 : 1;
  const footerMaxY = useMotionValue(
    typeof window !== 'undefined' ? window.innerHeight - mascotSize : 820
  );

  const left = useTransform(smoothX, (v) => `${v}vw`);
  const top = useTransform(
    [smoothY, footerMaxY],
    ([yVh, maxPx]: number[]) =>
      `${Math.min((yVh / 100) * (typeof window !== 'undefined' ? window.innerHeight : 900), maxPx)}px`
  );

  useEffect(() => {
    const updateFooterCeiling = () => {
      const clearance = mascotSize / 2 + 24;
      const minTop = mascotSize / 2 + 80;
      const footer = document.querySelector('footer');
      if (footer) {
        const footerTop = footer.getBoundingClientRect().top;
        footerMaxY.set(Math.max(minTop, footerTop - clearance));
      } else {
        footerMaxY.set(window.innerHeight - clearance);
      }
    };

    updateFooterCeiling();
    window.addEventListener('scroll', updateFooterCeiling, { passive: true });
    window.addEventListener('resize', updateFooterCeiling, { passive: true });

    const footerEl = document.querySelector('footer');
    let resizeObserver: ResizeObserver | undefined;
    if (footerEl && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(updateFooterCeiling);
      resizeObserver.observe(footerEl);
    }

    return () => {
      window.removeEventListener('scroll', updateFooterCeiling);
      window.removeEventListener('resize', updateFooterCeiling);
      resizeObserver?.disconnect();
    };
  }, [footerMaxY, mascotSize]);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 1024);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Subtle natural blinking when expression is "happy"
  useEffect(() => {
    const interval = window.setInterval(() => {
      setIsBlinking(true);
      window.setTimeout(() => setIsBlinking(false), 150);
    }, 3900);
    return () => window.clearInterval(interval);
  }, []);

  // Desktop cursor eye tracking (disabled on touch devices)
  useEffect(() => {
    if (!enableMouseEffects) return;
    let rafId = 0;
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const nx = (event.clientX / window.innerWidth - 0.5) * 2;
        const ny = (event.clientY / window.innerHeight - 0.5) * 2;
        setEyeOffset({
          x: Math.max(-2.6, Math.min(2.6, nx * 2.6)),
          y: Math.max(-2.2, Math.min(2.2, ny * 2.2)),
        });
      });
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [enableMouseEffects]);

  const handleClick = () => {
    setExpressionIndex((prev) => (prev + 1) % MASCOT_EXPRESSIONS.length);
    setBurstKey((prev) => prev + 1);
  };

  const currentExpression = MASCOT_EXPRESSIONS[expressionIndex];

  if (prefersReducedMotion) {
    return (
      <div className="pointer-events-none fixed right-5 bottom-5 z-30">
        <button
          type="button"
          onClick={handleClick}
          aria-label="Maskot Niteni — ketuk untuk ganti ekspresi"
          className="pointer-events-auto cursor-pointer bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-maroon-700"
        >
          <MascotAvatar
            expression={currentExpression}
            size={mascotSize}
            isBlinking={isBlinking}
          />
        </button>
      </div>
    );
  }

  return (
    <div
      aria-hidden="false"
      className={`pointer-events-none fixed inset-0 overflow-hidden ${
        isAtTop ? 'z-30' : 'z-10'
      }`}
    >
      <motion.div
        style={{
          left,
          top,
          scale: scrollScale,
        }}
        className="absolute -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        <motion.div style={{ rotate: smoothRotate }}>
          <motion.div
            style={{ rotate: velocityTilt }}
            animate={{ y: [0, -8, 0] }}
            transition={{
              duration: 3.6,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="relative"
          >
            {/* Subtle sparkle burst on click (no chat box) */}
            <AnimatePresence>
              {burstKey > 0 && (
                <div key={burstKey} className="pointer-events-none absolute inset-0">
                  {BURST_DOTS.map((dot, i) => (
                    <motion.span
                      key={i}
                      initial={{ opacity: 1, x: 0, y: 0, scale: 0.4 }}
                      animate={{
                        opacity: 0,
                        x: dot.x * burstScale,
                        y: dot.y * burstScale,
                        scale: 1.15,
                      }}
                      transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
                      style={{
                        backgroundColor: dot.color,
                        width: Math.max(4, Math.round(dot.size * burstScale)),
                        height: Math.max(4, Math.round(dot.size * burstScale)),
                      }}
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
                    />
                  ))}
                </div>
              )}
            </AnimatePresence>

            <motion.button
              type="button"
              onClick={handleClick}
              key={burstKey}
              initial={burstKey > 0 ? { scaleX: 1.2, scaleY: 0.82 } : false}
              animate={{ scaleX: 1, scaleY: 1 }}
              transition={{ type: 'spring', stiffness: 420, damping: 14 }}
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.86 }}
              aria-label="Maskot Niteni — ketuk untuk ganti ekspresi"
              className="pointer-events-auto block cursor-pointer rounded-full bg-transparent p-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-maroon-700"
            >
              <MascotAvatar
                expression={currentExpression}
                size={mascotSize}
                eyeOffsetX={eyeOffset.x}
                eyeOffsetY={eyeOffset.y}
                isBlinking={isBlinking}
              />
            </motion.button>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
