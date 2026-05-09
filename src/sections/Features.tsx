import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Diamond, Calendar, Compass, ShoppingBag } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    Icon: Diamond,
    title: 'Handpicked',
    desc: "Destinations chosen for their soul.",
    anim: 'twinkle',
    iconKey: 'diamond',
  },
  {
    Icon: Calendar,
    title: 'Seamless',
    desc: "Every detail handled, so you don't have to.",
    anim: 'float',
    iconKey: 'calendar',
  },
  {
    Icon: Compass,
    title: 'Expert Guides',
    desc: 'Local experts who bring places to life.',
    anim: 'spin',
    iconKey: 'compass',
  },
  {
    Icon: ShoppingBag,
    title: 'Iconic Stays',
    desc: 'Remarkable stays that feel like home.',
    anim: 'tilt',
    iconKey: 'bag',
  },
];

export default function Features() {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        panelRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );

      if (panelRef.current) {
        const items = panelRef.current.querySelectorAll('.feature-item');
        gsap.fromTo(
          items,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: panelRef.current,
              start: 'top 82%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{
        background: 'var(--bg-primary)',
        padding: 'clamp(40px, 6vh, 80px) var(--space-page-x) clamp(40px, 6vh, 80px)',
        marginTop: '-90px',
        zIndex: 5,
      }}
    >
      <div
        ref={panelRef}
        className="liquid-glass max-w-7xl mx-auto opacity-0"
        style={{
          borderRadius: 'var(--radius-lg)',
          padding: 'clamp(24px, 3vw, 40px) clamp(20px, 3vw, 48px)',
          backdropFilter: 'blur(40px) saturate(180%)',
          WebkitBackdropFilter: 'blur(40px) saturate(180%)',
        }}
      >
        <div
          className="grid gap-y-6"
          style={{
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            columnGap: 'clamp(20px, 3vw, 48px)',
          }}
        >
          {features.map(({ Icon, title, desc, anim, iconKey }, i) => (
            <div
              key={title}
              className="feature-item flex items-center gap-4 opacity-0 relative"
            >
              {/* Vertical separator (except first) */}
              {i > 0 && (
                <span
                  className="absolute left-0 top-1/2 -translate-y-1/2 hidden md:block"
                  style={{
                    width: '1px',
                    height: '50%',
                    background:
                      'linear-gradient(180deg, transparent, rgba(255, 255, 255, 0.1), transparent)',
                    transform: 'translate(-24px, -50%)',
                  }}
                />
              )}

              {/* Icon */}
              <span
                className="gold-icon shrink-0"
                data-anim={anim}
                data-icon={iconKey}
                style={{ width: '52px', height: '52px' }}
              >
                <Icon size={20} strokeWidth={1.5} />
              </span>

              {/* Text */}
              <div className="flex flex-col">
                <span
                  className="uppercase"
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '11.5px',
                    fontWeight: 600,
                    letterSpacing: '0.22em',
                    color: '#fff',
                  }}
                >
                  {title}
                </span>
                <span
                  className="mt-2"
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '12.5px',
                    fontWeight: 300,
                    lineHeight: 1.5,
                    color: 'var(--text-secondary)',
                    maxWidth: '180px',
                  }}
                >
                  {desc}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
