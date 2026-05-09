import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Bookmark, ArrowUpRight } from 'lucide-react';
import { useTilt } from '../hooks/useTilt';

gsap.registerPlugin(ScrollTrigger);

type Destination = {
  name: string;
  days: string;
  cities: string[];
  price: string;
  image: string;
};

const destinations: Destination[] = [
  {
    name: 'Timeless Japan',
    days: '10 Days',
    cities: ['Tokyo', 'Kyoto', 'Osaka'],
    price: '$2,490',
    image: '/images/destination-highland.jpg',
  },
  {
    name: 'Swiss Escape',
    days: '12 Days',
    cities: ['Zurich', 'Interlaken', 'Lucerne'],
    price: '$2,990',
    image: '/images/destination-glacier.jpg',
  },
  {
    name: 'Italian Riviera',
    days: '14 Days',
    cities: ['Positano', 'Amalfi', 'Capri'],
    price: '$2,690',
    image: '/images/destination-coastal.jpg',
  },
];

export default function Destinations() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const [bookmarked, setBookmarked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        [labelRef.current, descRef.current, linkRef.current],
        { x: -20, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.12,
          ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );

      if (headlineRef.current) {
        const lines = headlineRef.current.querySelectorAll('.headline-line');
        gsap.fromTo(
          lines,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.3,
            stagger: 0.1,
            ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll('.dest-card');
        gsap.fromTo(
          cards,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            stagger: 0.14,
            ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
            scrollTrigger: {
              trigger: cardsRef.current,
              start: 'top 80%',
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
      id="destinations"
      className="relative"
      style={{
        background: 'var(--bg-primary)',
        padding: 'clamp(60px, 9vh, 130px) 0 var(--space-section-y)',
        overflow: 'hidden',
      }}
    >
      {/* Ambient atmosphere */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="orb orb-warm"
          style={{
            width: '60vw',
            height: '60vw',
            top: '-30%',
            left: '-20%',
            opacity: 0.15,
          }}
        />
        <div
          className="orb orb-cool"
          style={{
            width: '40vw',
            height: '40vw',
            bottom: '-15%',
            right: '-10%',
            opacity: 0.1,
          }}
        />
      </div>

      <div
        className="relative z-10 max-w-7xl mx-auto"
        style={{ padding: '0 var(--space-page-x)' }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 lg:gap-10 items-start">
          {/* === LEFT: Editorial copy === */}
          <div className="lg:sticky lg:top-32">
            <span
              ref={labelRef}
              className="type-eyebrow inline-block opacity-0"
              style={{ color: 'var(--accent-warm)' }}
            >
              Our Journeys
            </span>

            <h2
              ref={headlineRef}
              className="font-serif text-white mt-6"
              style={{
                fontSize: 'clamp(36px, 4.6vw, 64px)',
                fontWeight: 300,
                lineHeight: 1.04,
                letterSpacing: '-0.02em',
              }}
            >
              <span className="headline-line block">Paths Crafted</span>
              <span
                className="headline-line block type-italic"
                style={{ color: 'var(--accent-warm-bright)' }}
              >
                For You
              </span>
            </h2>

            <p
              ref={descRef}
              className="mt-7 opacity-0"
              style={{
                color: 'var(--text-secondary)',
                fontSize: '14.5px',
                fontWeight: 300,
                lineHeight: 1.7,
                maxWidth: '320px',
              }}
            >
              Each journey is a story waiting to unfold — from iconic cities to
              hidden corners, designed to inspire every kind of traveler.
            </p>

            <a
              ref={linkRef}
              href="#"
              className="inline-flex items-center gap-3 mt-10 opacity-0 group"
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '11px',
                fontWeight: 500,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--accent-warm-bright)',
                paddingBottom: '6px',
                borderBottom: '1px solid rgba(212, 165, 116, 0.4)',
                transition: 'gap 0.5s var(--ease-luxury)',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.gap = '14px')}
              onMouseLeave={(e) => (e.currentTarget.style.gap = '12px')}
            >
              View All Journeys
              <span className="icon-arrow inline-flex">
                <ArrowRight size={13} strokeWidth={2} />
              </span>
            </a>
          </div>

          {/* === RIGHT: Destination cards === */}
          <div
            ref={cardsRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            style={{ perspective: '1200px' }}
          >
            {destinations.map((dest) => {
              const isBookmarked = bookmarked[dest.name];
              return (
                <DestinationCard
                  key={dest.name}
                  dest={dest}
                  isBookmarked={isBookmarked}
                  onToggle={() =>
                    setBookmarked((p) => ({
                      ...p,
                      [dest.name]: !p[dest.name],
                    }))
                  }
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Card subcomponent (per-card hooks) ---------- */

function DestinationCard({
  dest,
  isBookmarked,
  onToggle,
}: {
  dest: Destination;
  isBookmarked: boolean;
  onToggle: () => void;
}) {
  const tilt = useTilt<HTMLElement>({ max: 5, scale: 1.02 });
  const imgRef = useRef<HTMLImageElement>(null);
  const [hover, setHover] = useState(false);

  return (
    <article
      ref={(el) => {
        tilt.ref.current = el as HTMLElement;
      }}
      onMouseMove={(e) => tilt.onMouseMove(e as unknown as React.MouseEvent<HTMLElement>)}
      onMouseEnter={() => {
        setHover(true);
        if (imgRef.current) imgRef.current.style.transform = 'scale(1.07)';
      }}
      onMouseLeave={() => {
        setHover(false);
        tilt.onMouseLeave();
        if (imgRef.current) imgRef.current.style.transform = 'scale(1)';
      }}
      className="dest-card relative rounded-[24px] overflow-hidden cursor-pointer opacity-0 group will-change-transform"
      style={{
        aspectRatio: '3 / 4.4',
        background: '#15151A',
        border: hover
          ? '1px solid var(--border-active)'
          : '1px solid var(--border-subtle)',
        boxShadow: hover
          ? '0 28px 64px rgba(0, 0, 0, 0.55), 0 0 60px rgba(212, 165, 116, 0.18)'
          : '0 12px 36px rgba(0, 0, 0, 0.45)',
        transition: 'box-shadow 0.6s var(--ease-luxury), border-color 0.6s var(--ease-luxury)',
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Image */}
      <div className="absolute inset-0">
        <img
          ref={imgRef}
          src={dest.image}
          alt={dest.name}
          className="w-full h-full object-cover"
          style={{
            transition: 'transform 1.4s var(--ease-luxury)',
          }}
          loading="lazy"
        />
      </div>

      {/* Top gradient */}
      <div
        className="absolute inset-x-0 top-0 h-32 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(7, 7, 10, 0.6) 0%, transparent 100%)',
        }}
      />

      {/* Bottom gradient */}
      <div
        className="absolute inset-x-0 bottom-0 pointer-events-none"
        style={{
          height: '60%',
          background:
            'linear-gradient(180deg, transparent 0%, rgba(7, 7, 10, 0.4) 35%, rgba(7, 7, 10, 0.95) 100%)',
        }}
      />

      {/* Days pill + bookmark */}
      <div className="absolute top-5 left-5 right-5 z-10 flex items-start justify-between">
        <span
          className="inline-flex items-center rounded-full"
          style={{
            background: 'rgba(11, 11, 14, 0.55)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            padding: '6px 14px',
            fontFamily: 'var(--font-sans)',
            fontSize: '10px',
            fontWeight: 600,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: '#fff',
          }}
        >
          {dest.days}
        </span>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggle();
          }}
          aria-label={`Bookmark ${dest.name}`}
          className="inline-flex items-center justify-center rounded-full"
          style={{
            width: '32px',
            height: '32px',
            background: 'rgba(11, 11, 14, 0.55)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            border: isBookmarked
              ? '1px solid rgba(212, 165, 116, 0.45)'
              : '1px solid rgba(255, 255, 255, 0.12)',
            color: isBookmarked
              ? 'var(--accent-warm-bright)'
              : 'rgba(255, 255, 255, 0.85)',
            transition: 'all 0.4s var(--ease-luxury)',
          }}
        >
          <Bookmark
            key={isBookmarked ? 'on' : 'off'}
            className="icon-bookmark-pop"
            size={13}
            strokeWidth={1.7}
            fill={isBookmarked ? 'currentColor' : 'none'}
          />
        </button>
      </div>

      {/* Bottom: text + CTA */}
      <div className="absolute inset-x-0 bottom-0 z-10 p-6 md:p-7">
        <h3
          className="font-serif text-white"
          style={{
            fontSize: 'clamp(24px, 1.85vw, 30px)',
            fontWeight: 400,
            letterSpacing: '-0.015em',
            lineHeight: 1.05,
          }}
        >
          {dest.name}
        </h3>

        <p
          className="mt-2 flex items-center gap-1.5 flex-wrap"
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '10px',
            fontWeight: 500,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            color: 'rgba(255, 255, 255, 0.55)',
          }}
        >
          {dest.cities.map((c, i) => (
            <span key={c} className="inline-flex items-center gap-1.5">
              {c}
              {i < dest.cities.length - 1 && (
                <span
                  style={{
                    color: 'var(--accent-warm-bright)',
                    opacity: 0.8,
                  }}
                >
                  ·
                </span>
              )}
            </span>
          ))}
        </p>

        <div
          className="my-5"
          style={{
            height: '1px',
            background:
              'linear-gradient(90deg, rgba(255, 255, 255, 0.16), transparent)',
          }}
        />

        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span
              className="type-eyebrow"
              style={{
                color: 'rgba(255, 255, 255, 0.5)',
                fontSize: '9.5px',
                letterSpacing: '0.24em',
              }}
            >
              From
            </span>
            <span
              className="font-serif mt-0.5"
              style={{
                color: '#fff',
                fontSize: '20px',
                fontWeight: 500,
                lineHeight: 1,
              }}
            >
              {dest.price}
            </span>
          </div>

          <button
            aria-label={`Explore ${dest.name}`}
            className="inline-flex items-center justify-center rounded-full group/cta"
            style={{
              width: '44px',
              height: '44px',
              background: 'transparent',
              border: '1px solid rgba(212, 165, 116, 0.45)',
              color: 'var(--accent-warm-bright)',
              transition: 'all 0.5s var(--ease-luxury)',
            }}
            onMouseEnter={(e) => {
              e.stopPropagation();
              e.currentTarget.style.background =
                'var(--accent-warm-bright)';
              e.currentTarget.style.color = '#0B0B0E';
              e.currentTarget.style.transform = 'rotate(-45deg) scale(1.05)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = 'var(--accent-warm-bright)';
              e.currentTarget.style.transform = 'rotate(0deg) scale(1)';
            }}
          >
            <ArrowUpRight size={16} strokeWidth={2} />
          </button>
        </div>
      </div>
    </article>
  );
}
