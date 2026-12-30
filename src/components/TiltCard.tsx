import { useEffect, useRef, type ReactNode } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { usePointerCapabilities } from '../hooks/usePointerCapabilities';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  withGlare?: boolean;
  disabled?: boolean;
}

export function TiltCard({
  children,
  className = '',
  maxTilt = 4.5,
  withGlare = true,
  disabled = false,
}: TiltCardProps) {
  const { enableMouseEffects } = usePointerCapabilities();
  const ref = useRef<HTMLDivElement>(null);

  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useMotionValue(0);

  const rotateX = useSpring(rotateXRaw, { stiffness: 220, damping: 24, mass: 0.5 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 220, damping: 24, mass: 0.5 });

  const glareBg = useMotionTemplate`radial-gradient(280px circle at ${glareX}% ${glareY}%, rgba(163, 42, 73, 0.11), transparent 70%)`;

  useEffect(() => {
    if (disabled || maxTilt <= 0) {
      rotateXRaw.set(0);
      rotateYRaw.set(0);
      rotateX.jump(0);
      rotateY.jump(0);
      glareOpacity.set(0);
    }
  }, [disabled, maxTilt, rotateXRaw, rotateYRaw, rotateX, rotateY, glareOpacity]);

  if (!enableMouseEffects || disabled || maxTilt <= 0) {
    return <div className={className}>{children}</div>;
  }

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (disabled || maxTilt <= 0 || event.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    rotateYRaw.set((px - 0.5) * maxTilt * 2);
    rotateXRaw.set((0.5 - py) * maxTilt * 2);
    glareX.set(px * 100);
    glareY.set(py * 100);
    glareOpacity.set(1);
  };

  const handlePointerLeave = () => {
    rotateXRaw.set(0);
    rotateYRaw.set(0);
    glareOpacity.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
        transformStyle: 'preserve-3d',
      }}
      className={`relative will-change-transform ${className}`}
    >
      {children}
      {withGlare && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
          style={{
            background: glareBg,
            opacity: glareOpacity,
          }}
        />
      )}
    </motion.div>
  );
}
