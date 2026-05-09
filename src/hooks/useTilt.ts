import { useCallback, useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * Subtle 3D tilt on hover — element rotates toward the cursor.
 * Returns refs/handlers to spread on the wrapper element.
 *
 * The tilt writes to rotationX/rotationY/rotationZ via gsap.quickTo,
 * which composes transforms — meaning translateY/scale set elsewhere
 * via inline style (or other GSAP tweens) are NOT clobbered as long
 * as those are also handled via GSAP. For inline-style transforms,
 * apply the tilt to a child element instead.
 */
export function useTilt<T extends HTMLElement>(
  options: {
    max?: number; // max rotation in degrees
    scale?: number; // hover scale
    glare?: boolean;
  } = {}
) {
  const { max = 6, scale = 1.012 } = options;
  const ref = useRef<T | null>(null);
  const rxToRef = useRef<gsap.QuickToFunc | null>(null);
  const ryToRef = useRef<gsap.QuickToFunc | null>(null);
  const sToRef = useRef<gsap.QuickToFunc | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.transformPerspective = '1100px';
    el.style.transformStyle = 'preserve-3d';
    rxToRef.current = gsap.quickTo(el, 'rotationX', {
      duration: 0.5,
      ease: 'power3.out',
    });
    ryToRef.current = gsap.quickTo(el, 'rotationY', {
      duration: 0.5,
      ease: 'power3.out',
    });
    sToRef.current = gsap.quickTo(el, 'scale', {
      duration: 0.5,
      ease: 'power3.out',
    });
  }, []);

  const onMouseMove = useCallback(
    (e: React.MouseEvent<T>) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      ryToRef.current?.(px * max);
      rxToRef.current?.(-py * max);
      sToRef.current?.(scale);
    },
    [max, scale]
  );

  const onMouseLeave = useCallback(() => {
    rxToRef.current?.(0);
    ryToRef.current?.(0);
    sToRef.current?.(1);
  }, []);

  return { ref, onMouseMove, onMouseLeave };
}
