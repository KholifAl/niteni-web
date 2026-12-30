import { useEffect } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { usePointerCapabilities } from '../hooks/usePointerCapabilities';

export function MouseSpotlight() {
  const { enableMouseEffects } = usePointerCapabilities();
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);

  const springX = useSpring(mouseX, { stiffness: 120, damping: 24, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 120, damping: 24, mass: 0.4 });

  const background = useMotionTemplate`radial-gradient(520px circle at ${springX}px ${springY}px, rgba(163, 42, 73, 0.085), rgba(252, 184, 111, 0.03) 40%, transparent 72%)`;

  useEffect(() => {
    if (!enableMouseEffects) return;

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, [enableMouseEffects, mouseX, mouseY]);

  if (!enableMouseEffects) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-500"
      style={{ background }}
    />
  );
}
