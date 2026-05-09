import { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * Magnetic hover effect — element is gently pulled toward the cursor.
 * Uses gsap.quickTo so it shares the same transform pipeline as other
 * GSAP tweens on the element (no transform-property fights).
 */
export function useMagnetic<T extends HTMLElement>(strength = 0.25) {
  const ref = useRef<T | null>(null);
  const xToRef = useRef<gsap.QuickToFunc | null>(null);
  const yToRef = useRef<gsap.QuickToFunc | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    xToRef.current = gsap.quickTo(ref.current, 'x', {
      duration: 0.45,
      ease: 'power3.out',
    });
    yToRef.current = gsap.quickTo(ref.current, 'y', {
      duration: 0.45,
      ease: 'power3.out',
    });
  }, []);

  const onMouseMove = useCallback(
    (e: React.MouseEvent<T>) => {
      const el = ref.current;
      if (!el || !xToRef.current || !yToRef.current) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      xToRef.current((e.clientX - cx) * strength);
      yToRef.current((e.clientY - cy) * strength);
    },
    [strength]
  );

  const onMouseLeave = useCallback(() => {
    xToRef.current?.(0);
    yToRef.current?.(0);
  }, []);

  return { ref, onMouseMove, onMouseLeave };
}
