import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote:
      'The Glacier Express was nothing short of magical. Watching the Alps unfold through the panoramic windows felt like stepping into a living painting — every meal, every view, every moment curated to perfection.',
    name: 'Elena Marchetti',
    route: 'Glacier Express · 2024',
    initial: 'E',
    color: '#D4A574',
  },
  {
    quote:
      'I have travelled the world, but nothing prepared me for the romance of the Highland Royal. The misted moors, the haunting whistle of the steam engine, the quiet warmth of the onboard service — this is travel as it should be.',
    name: 'James Whitfield',
    route: 'Highland Royal · 2024',
    initial: 'J',
    color: '#7BA3C4',
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLSpanElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        eyebrowRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );

      if (headlineRef.current) {
        const lines = headlineRef.current.querySelectorAll('.headline-line');
        gsap.fromTo(
          lines,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.3,
            stagger: 0.12,
            ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll('.testimonial-card');
        gsap.fromTo(
          cards,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.3,
            stagger: 0.18,
            ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      gsap.fromTo(
        ctaRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
          scrollTrigger: {
            trigger: ctaRef.current,
            start: 'top 90%',
            toggleActions: 'play none none none',
          },
        }
      );

      // Build orbital ring
      if (ringRef.current) {
        ringRef.current.innerHTML = '';
        const chars = 'V·I·S·T·A·R·A'.split('·').join('     ').split('');
        const ringSize =
          Math.min(section.clientWidth, section.clientHeight) * 0.62;
        const charSize = ringSize * 0.075;
        const radius = ringSize * 0.45;

        chars.forEach((char, index) => {
          const angle = (360 / chars.length) * index;
          const el = document.createElement('div');
          el.textContent = char;
          el.style.cssText = `
            position: absolute;
            width: ${charSize}px;
            height: ${charSize}px;
            top: 50%;
            left: 50%;
            transform: translate3d(-50%, -50%, 0) rotateY(${angle}deg) translateZ(${radius}px) rotateY(${-angle}deg);
            transform-style: preserve-3d;
            backface-visibility: hidden;
            font-family: var(--font-serif);
            font-size: ${charSize}px;
            font-weight: 300;
            color: rgba(255, 255, 255, 0.045);
            line-height: ${charSize}px;
            text-align: center;
          `;
          ringRef.current!.appendChild(el);
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="relative overflow-hidden"
      style={{
        background: 'var(--bg-elevated)',
        padding: 'var(--space-section-y) var(--space-page-x)',
      }}
    >
      {/* Top edge fade */}
      <div
        className="absolute inset-x-0 top-0 h-40 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, var(--bg-primary), transparent)',
        }}
      />

      {/* Orbital wordmark ring */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute"
          style={{
            width: 'min(70vw, 70vh)',
            height: 'min(70vw, 70vh)',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            transformStyle: 'preserve-3d',
            animation:
              'spinRing 30s linear infinite, tiltRing 16s ease-in-out infinite alternate',
          }}
        >
          <div ref={ringRef} />
        </div>
      </div>

      {/* Ambient orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="orb orb-warm"
          style={{
            width: '40vw',
            height: '40vw',
            top: '-20%',
            right: '-10%',
            opacity: 0.12,
          }}
        />
        <div
          className="orb orb-cool"
          style={{
            width: '35vw',
            height: '35vw',
            bottom: '-10%',
            left: '-15%',
            opacity: 0.1,
          }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center">
          <span
            ref={eyebrowRef}
            className="type-eyebrow inline-block opacity-0"
            style={{ color: 'var(--accent-warm)' }}
          >
            Voices · Real Travelers
          </span>

          <h2
            ref={headlineRef}
            className="type-h1 text-white mt-6"
            style={{ marginBottom: '72px' }}
          >
            <span className="headline-line block">Words from</span>
            <span
              className="headline-line block type-italic"
              style={{ color: 'var(--accent-warm-bright)' }}
            >
              the journey.
            </span>
          </h2>
        </div>

        {/* Testimonial cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="testimonial-card liquid-glass rounded-[var(--radius-lg)] opacity-0 relative"
              style={{
                padding: 'clamp(28px, 3vw, 44px)',
                transition: 'all 0.7s var(--ease-luxury)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px) scale(1.01)';
                e.currentTarget.style.boxShadow =
                  '0 32px 80px rgba(0, 0, 0, 0.5), 0 0 70px rgba(212, 165, 116, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.12)';
                e.currentTarget.style.borderColor = 'var(--border-active)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = 'var(--shadow-card)';
                e.currentTarget.style.borderColor = 'var(--border-subtle)';
              }}
            >
              <Quote
                size={32}
                strokeWidth={1.2}
                style={{
                  color: 'var(--accent-warm)',
                  opacity: 0.5,
                  position: 'absolute',
                  top: '24px',
                  right: '24px',
                  transform: 'rotate(180deg)',
                }}
              />

              <p
                className="type-body type-italic mt-2"
                style={{
                  color: 'rgba(255, 255, 255, 0.85)',
                  lineHeight: 1.7,
                  fontSize: 'clamp(16px, 1.2vw, 19px)',
                  fontWeight: 400,
                }}
              >
                "{t.quote}"
              </p>

              <div className="flex items-center gap-4 mt-8 pt-6 border-t border-white/8">
                <div
                  className="rounded-full flex items-center justify-center font-serif"
                  style={{
                    width: '46px',
                    height: '46px',
                    background: `linear-gradient(135deg, ${t.color}, ${t.color}cc)`,
                    color: '#0B0B0E',
                    fontSize: '20px',
                    fontWeight: 500,
                    boxShadow: `0 4px 14px ${t.color}55`,
                  }}
                >
                  {t.initial}
                </div>
                <div>
                  <p
                    className="text-white"
                    style={{
                      fontSize: '15px',
                      fontWeight: 500,
                      letterSpacing: '0.01em',
                    }}
                  >
                    {t.name}
                  </p>
                  <p
                    className="type-eyebrow mt-1"
                    style={{ color: 'var(--text-muted)', fontSize: '10.5px' }}
                  >
                    {t.route}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer CTA — refined waitlist capture */}
        <div
          ref={ctaRef}
          className="text-center opacity-0 mt-24"
        >
          <h3
            className="font-serif text-white"
            style={{
              fontSize: 'clamp(24px, 2.6vw, 36px)',
              fontWeight: 300,
              letterSpacing: '-0.015em',
            }}
          >
            Ready to depart?
          </h3>
          <p
            className="type-body mt-3"
            style={{ color: 'var(--text-muted)' }}
          >
            Join the waitlist for unreleased routes and private invitations.
          </p>

          <form
            className="liquid-glass-strong flex items-center mx-auto mt-8"
            style={{
              maxWidth: '460px',
              borderRadius: 'var(--radius-pill)',
              padding: '5px',
            }}
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 bg-transparent border-none outline-none"
              style={{
                padding: '14px 22px',
                color: 'var(--text-primary)',
                fontSize: '14px',
                letterSpacing: '0.01em',
              }}
            />
            <button
              type="submit"
              className="whitespace-nowrap"
              style={{
                background:
                  'linear-gradient(135deg, #E8C29A 0%, #D4A574 50%, #C9956B 100%)',
                color: '#0B0B0E',
                padding: '12px 26px',
                borderRadius: 'var(--radius-pill)',
                fontSize: '12px',
                fontWeight: 600,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                fontFamily: 'var(--font-sans)',
                boxShadow: '0 4px 14px rgba(212, 165, 116, 0.3)',
                transition: 'all 0.5s var(--ease-luxury)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-1px)';
                e.currentTarget.style.boxShadow =
                  '0 8px 22px rgba(212, 165, 116, 0.45)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow =
                  '0 4px 14px rgba(212, 165, 116, 0.3)';
              }}
            >
              Join Waitlist
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
