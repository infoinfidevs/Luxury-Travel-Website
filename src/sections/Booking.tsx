import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { useMagnetic } from '../hooks/useMagnetic';

gsap.registerPlugin(ScrollTrigger);

export default function Booking() {
  const cta = useMagnetic<HTMLButtonElement>(0.22);
  const sectionRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLSpanElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Eyebrow
      gsap.fromTo(
        eyebrowRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );

      // Headline blur reveal — char by char (idempotent)
      const splitIntoChars = (el: HTMLElement) => {
        // If already split, return existing chars to avoid double-wrapping
        const existing = el.querySelectorAll('.char');
        if (existing.length > 0) return existing;

        const text = el.dataset.originalText ?? el.textContent ?? '';
        el.dataset.originalText = text;
        el.innerHTML = text
          .split('')
          .map((char) =>
            char === ' '
              ? '<span class="inline-block">&nbsp;</span>'
              : `<span class="char inline-block" style="filter: blur(10px) brightness(140%); will-change: filter;">${char}</span>`
          )
          .join('');
        return el.querySelectorAll('.char');
      };

      const chars1 = line1Ref.current ? splitIntoChars(line1Ref.current) : [];
      const chars2 = line2Ref.current ? splitIntoChars(line2Ref.current) : [];
      const allChars = [...Array.from(chars1), ...Array.from(chars2)];

      gsap.fromTo(
        allChars,
        { filter: 'blur(10px) brightness(140%)', opacity: 0.4 },
        {
          filter: 'blur(0px) brightness(100%)',
          opacity: 1,
          duration: 1.4,
          ease: 'power2.out',
          stagger: { each: 0.04, from: 'start' },
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            end: 'center center',
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        [bodyRef.current, ctaRef.current],
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          stagger: 0.18,
          ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
          scrollTrigger: {
            trigger: section,
            start: 'top 55%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="booking"
      className="relative flex flex-col items-center justify-center overflow-hidden"
      style={{
        background: 'var(--bg-primary)',
        padding: 'var(--space-section-y) var(--space-page-x)',
        minHeight: '85vh',
      }}
    >
      {/* Ambient atmosphere */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="orb orb-warm"
          style={{
            width: '70vw',
            height: '70vw',
            top: '20%',
            left: '50%',
            transform: 'translateX(-50%)',
            opacity: 0.18,
            animation: 'floatOrb1 24s ease-in-out infinite',
          }}
        />
        <div
          className="absolute inset-x-0 top-0 h-32"
          style={{
            background:
              'linear-gradient(180deg, rgba(7, 7, 10, 0.6), transparent)',
          }}
        />
      </div>

      <div
        className="relative w-full text-center"
        style={{ maxWidth: '1080px' }}
      >
        <span
          ref={eyebrowRef}
          className="type-eyebrow inline-block opacity-0"
          style={{ color: 'var(--accent-warm)' }}
        >
          Departure
        </span>

        {/* 3D Perspective Text Container */}
        <div
          className="mt-6"
          style={{
            perspective: '1100px',
            perspectiveOrigin: '50% 50%',
            transformStyle: 'preserve-3d',
          }}
        >
          <span
            ref={line1Ref}
            className="type-display text-white block"
            style={{
              transform: 'rotateY(14deg) rotateX(3deg) translate3d(0, 0, 50px)',
              transformStyle: 'preserve-3d',
            }}
          >
            Your seat
          </span>
          <span
            ref={line2Ref}
            className="type-display block type-italic mt-1"
            style={{
              transform: 'rotateY(-9deg) rotateX(2deg) translate3d(30px, 0, 30px)',
              transformStyle: 'preserve-3d',
              color: 'var(--accent-warm-bright)',
            }}
          >
            is waiting
          </span>
        </div>

        {/* Body */}
        <p
          ref={bodyRef}
          className="type-body-lg mx-auto mt-14 opacity-0"
          style={{
            color: 'var(--text-secondary)',
            maxWidth: '460px',
          }}
        >
          Reserve your window. Limited seats on every route — every passing mile
          a quiet, deliberate luxury.
        </p>

        {/* CTA cluster */}
        <div
          ref={ctaRef}
          className="flex flex-col items-center gap-6 mt-10 opacity-0"
        >
          <button
            ref={cta.ref}
            onMouseMove={cta.onMouseMove}
            onMouseLeave={cta.onMouseLeave}
            className="btn-primary inline-flex items-center gap-2 will-change-transform"
          >
            Reserve Your Journey
            <span className="icon-arrow inline-flex">
              <ArrowRight size={15} strokeWidth={2.2} />
            </span>
          </button>
          <span
            className="type-eyebrow"
            style={{ color: 'var(--text-muted)' }}
          >
            No obligation · Confidential consultation
          </span>
        </div>
      </div>
    </section>
  );
}
