import { useEffect, useState } from 'react';

interface PointerCapabilities {
  isDesktopPointer: boolean;
  prefersReducedMotion: boolean;
  enableMouseEffects: boolean;
}

export function usePointerCapabilities(): PointerCapabilities {
  const [state, setState] = useState<PointerCapabilities>(() => {
    if (typeof window === 'undefined') {
      return {
        isDesktopPointer: false,
        prefersReducedMotion: false,
        enableMouseEffects: false,
      };
    }

    const isDesktopPointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    return {
      isDesktopPointer,
      prefersReducedMotion,
      enableMouseEffects: isDesktopPointer && !prefersReducedMotion,
    };
  });

  useEffect(() => {
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => {
      const isDesktopPointer = pointerQuery.matches;
      const prefersReducedMotion = motionQuery.matches;
      setState({
        isDesktopPointer,
        prefersReducedMotion,
        enableMouseEffects: isDesktopPointer && !prefersReducedMotion,
      });
    };

    update();
    pointerQuery.addEventListener('change', update);
    motionQuery.addEventListener('change', update);

    return () => {
      pointerQuery.removeEventListener('change', update);
      motionQuery.removeEventListener('change', update);
    };
  }, []);

  return state;
}
