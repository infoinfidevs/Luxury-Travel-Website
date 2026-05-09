import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const posRef = useRef({ x: 0, y: 0 });
  const targetRef = useRef({ x: 0, y: 0 });
  const isHoveringRef = useRef(false);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    // Hide on touch devices
    if (window.matchMedia('(hover: none)').matches) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    const onMouseMove = (e: MouseEvent) => {
      targetRef.current.x = e.clientX;
      targetRef.current.y = e.clientY;
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.closest('.liquid-glass') ||
        target.closest('.dest-card') ||
        target.closest('.testimonial-card') ||
        target.closest('.plan-card') ||
        target.closest('.t-card') ||
        target.closest('.faq-item')
      ) {
        isHoveringRef.current = true;
        cursor.style.width = '40px';
        cursor.style.height = '40px';
        cursor.style.background = 'transparent';
        cursor.style.border = '1.5px solid var(--accent-warm)';
      }
    };

    const onMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.closest('.liquid-glass') ||
        target.closest('.dest-card') ||
        target.closest('.testimonial-card') ||
        target.closest('.plan-card') ||
        target.closest('.t-card') ||
        target.closest('.faq-item')
      ) {
        isHoveringRef.current = false;
        cursor.style.width = '10px';
        cursor.style.height = '10px';
        cursor.style.background = 'var(--accent-warm)';
        cursor.style.border = 'none';
      }
    };

    const animate = () => {
      posRef.current.x += (targetRef.current.x - posRef.current.x) * 0.15;
      posRef.current.y += (targetRef.current.y - posRef.current.y) * 0.15;

      if (cursor) {
        cursor.style.transform = `translate3d(${posRef.current.x - (isHoveringRef.current ? 20 : 5)}px, ${posRef.current.y - (isHoveringRef.current ? 20 : 5)}px, 0)`;
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseover', onMouseOver);
    document.addEventListener('mouseout', onMouseOut);
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseout', onMouseOut);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Hide on touch devices
  if (typeof window !== 'undefined' && window.matchMedia('(hover: none)').matches) {
    return null;
  }

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full hidden md:block"
      style={{
        width: '10px',
        height: '10px',
        background: 'var(--accent-warm)',
        mixBlendMode: 'difference',
        transition: 'width 0.3s, height 0.3s, background 0.3s, border 0.3s',
      }}
    />
  );
}
