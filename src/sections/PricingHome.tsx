import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Feather, Compass, Plane, ArrowRight } from 'lucide-react';
import { useTilt } from '../hooks/useTilt';

gsap.registerPlugin(ScrollTrigger);

type Plan = {
  Icon: typeof Feather;
  name: string;
  description: string;
  features: string[];
  price: string;
  cadence: string;
  highlight?: boolean;
  anim?: string;
  iconKey?: string;
};

const plans: Plan[] = [
  {
    Icon: Feather,
    name: 'Voyager Suite',
    description: 'Curated single-route luxury rail departures with signature service.',
    features: [
      'Deluxe Pullman Suite Cabin',
      'Full Onboard Fine Dining & Drinks',
      'Sunset Welcome Champagne Reception',
      'Private Station Lounge Access',
      '24/7 Dedicated Concierge',
    ],
    price: '$2,850',
    cadence: '/ journey',
    anim: 'float',
    iconKey: 'feather',
  },
  {
    Icon: Compass,
    name: 'Grand Atelier',
    description: 'Our flagship multi-route grand tour featuring private suites and bespoke tours.',
    features: [
      'Private Double Suite with En-Suite',
      'Up to Three Connected Routes',
      'Chef Tasting Menu & Wine Pairings',
      'Private Chauffeur Ground Transfers',
      'Personal Travel Curator & Butler',
      'Curated Off-Train Excursions',
    ],
    price: '$5,950',
    cadence: '/ journey',
    highlight: true,
    anim: 'spin',
    iconKey: 'compass',
  },
  {
    Icon: Plane,
    name: 'Maison Private Charter',
    description: 'A fully bespoke, privately commissioned carriage crafted entirely around you.',
    features: [
      'Privately Reserved Carriage Charter',
      'Personal Onboard Executive Chef',
      'Helicopter & Private Ground Transfers',
      'Private In-Suite Spa & Wellness',
      'Custom Route & Schedule Design',
    ],
    price: 'Bespoke',
    cadence: '/ tailored',
    anim: 'tilt',
    iconKey: 'plane',
  },
];

export default function PricingHome() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        [labelRef.current, subRef.current],
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.1,
          ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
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
            duration: 1.2,
            stagger: 0.1,
            ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 78%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll<HTMLElement>('.plan-card');
        gsap.fromTo(
          cards,
          { y: 80, opacity: 0 },
          {
            // Highlighted card rests at -12px so it stays elevated.
            y: (_i, target) =>
              (target as HTMLElement).classList.contains('plan-card-featured')
                ? -12
                : 0,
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
      id="pricing-home"
      className="relative overflow-hidden"
      style={{
        background: 'var(--bg-primary)',
        padding: 'var(--space-section-y) var(--space-page-x)',
      }}
    >
      {/* Ambient atmosphere */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="orb orb-warm"
          style={{
            width: '70vw',
            height: '70vw',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            opacity: 0.14,
            animation: 'floatOrb1 26s ease-in-out infinite',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span
            ref={labelRef}
            className="type-eyebrow inline-block opacity-0"
            style={{ color: 'var(--accent-warm)' }}
          >
            Pricing
          </span>

          <h2
            ref={headlineRef}
            className="font-serif text-white mt-6"
            style={{
              fontSize: 'clamp(36px, 4.6vw, 60px)',
              fontWeight: 400,
              lineHeight: 1.05,
              letterSpacing: '-0.02em',
            }}
          >
            <span className="headline-line block">Choose Your Journey</span>
          </h2>

          <p
            ref={subRef}
            className="mx-auto mt-6 opacity-0"
            style={{
              color: 'var(--text-secondary)',
              fontSize: '15px',
              fontWeight: 300,
              lineHeight: 1.65,
              maxWidth: '500px',
            }}
          >
            Flexible options. Uncompromised experiences.
          </p>
        </div>

        {/* Cards */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-16 items-stretch"
          style={{ perspective: '1400px' }}
        >
          {plans.map((plan) => (
            <PlanCard key={plan.name} plan={plan} navigate={navigate} />
          ))}
        </div>

        {/* Compare link */}
        <div className="text-center mt-12">
          <button
            onClick={() => navigate('/pricing')}
            className="inline-flex items-center gap-2 group"
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '11px',
              fontWeight: 500,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: 'var(--text-muted)',
              transition: 'color 0.5s var(--ease-luxury)',
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = 'var(--accent-warm-bright)')
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = 'var(--text-muted)')
            }
          >
            Compare Plans in Detail
            <span className="icon-arrow inline-flex">
              <ArrowRight size={12} strokeWidth={2} />
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}

/* ---------- Plan card subcomponent ---------- */

function PlanCard({
  plan,
  navigate,
}: {
  plan: Plan;
  navigate: ReturnType<typeof useNavigate>;
}) {
  const { Icon } = plan;
  const tilt = useTilt<HTMLElement>({
    max: 4,
    scale: plan.highlight ? 1.02 : 1.018,
  });
  const [hover, setHover] = useState(false);

  return (
    <article
      ref={(el) => {
        tilt.ref.current = el as HTMLElement;
      }}
      onMouseMove={(e) =>
        tilt.onMouseMove(e as unknown as React.MouseEvent<HTMLElement>)
      }
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => {
        setHover(false);
        tilt.onMouseLeave();
      }}
      className={`plan-card relative opacity-0 will-change-transform ${
        plan.highlight ? 'plan-card-featured' : ''
      }`}
      style={{
        borderRadius: '24px',
        background: plan.highlight
          ? 'linear-gradient(180deg, rgba(212, 165, 116, 0.12) 0%, rgba(20, 18, 16, 0.7) 60%)'
          : 'rgba(20, 20, 24, 0.6)',
        backdropFilter: 'blur(28px) saturate(160%)',
        WebkitBackdropFilter: 'blur(28px) saturate(160%)',
        border: hover
          ? plan.highlight
            ? '1px solid rgba(212, 165, 116, 0.6)'
            : '1px solid var(--border-active)'
          : plan.highlight
            ? '1px solid rgba(212, 165, 116, 0.45)'
            : '1px solid var(--border-subtle)',
        boxShadow: hover
          ? plan.highlight
            ? '0 36px 80px rgba(0, 0, 0, 0.55), 0 0 90px rgba(212, 165, 116, 0.32), inset 0 1px 0 rgba(255, 255, 255, 0.14)'
            : '0 24px 56px rgba(0, 0, 0, 0.5), 0 0 60px rgba(212, 165, 116, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.08)'
          : plan.highlight
            ? '0 28px 64px rgba(0, 0, 0, 0.5), 0 0 70px rgba(212, 165, 116, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
            : '0 12px 36px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
        padding: 'clamp(28px, 3vw, 40px) clamp(24px, 2.6vw, 36px)',
        paddingTop: plan.highlight ? '52px' : 'clamp(40px, 3.6vw, 52px)',
        transition:
          'box-shadow 0.6s var(--ease-luxury), border-color 0.6s var(--ease-luxury)',
        overflow: 'visible',
        transformStyle: 'preserve-3d',
      }}
    >
      {/* Most Popular ribbon */}
      {plan.highlight && (
        <div
          className="absolute left-1/2 -translate-x-1/2 inline-flex items-center"
          style={{
            top: '-14px',
            background:
              'linear-gradient(135deg, rgba(232, 194, 154, 0.18), rgba(201, 149, 107, 0.12))',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            border: '1px solid rgba(212, 165, 116, 0.5)',
            borderRadius: '999px',
            padding: '7px 18px',
            fontFamily: 'var(--font-sans)',
            fontSize: '9.5px',
            fontWeight: 600,
            letterSpacing: '0.28em',
            textTransform: 'uppercase',
            color: 'var(--accent-warm-bright)',
            whiteSpace: 'nowrap',
            boxShadow: '0 6px 18px rgba(212, 165, 116, 0.25)',
          }}
        >
          Most Popular
        </div>
      )}

      {/* Top shine */}
      <div
        className="absolute inset-x-0 top-0 h-px pointer-events-none"
        style={{
          background: plan.highlight
            ? 'linear-gradient(90deg, transparent, rgba(212, 165, 116, 0.7), transparent)'
            : 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.14), transparent)',
          borderRadius: '24px 24px 0 0',
        }}
      />

      {/* Icon */}
      <div className="flex justify-center">
        <span
          className="gold-icon"
          data-anim={plan.anim}
          data-icon={plan.iconKey}
          style={{ width: '52px', height: '52px' }}
        >
          <Icon size={20} strokeWidth={1.5} />
        </span>
      </div>

      {/* Name */}
      <h3
        className="text-center mt-6"
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '13px',
          fontWeight: 600,
          letterSpacing: '0.32em',
          textTransform: 'uppercase',
          color: '#fff',
        }}
      >
        {plan.name}
      </h3>

      {/* Description */}
      <p
        className="text-center mx-auto mt-4"
        style={{
          color: 'var(--text-secondary)',
          fontSize: '13.5px',
          fontWeight: 300,
          lineHeight: 1.6,
          maxWidth: '260px',
        }}
      >
        {plan.description}
      </p>

      {/* Decorative divider */}
      <div className="flex items-center justify-center mt-7 mb-7">
        <span
          style={{
            width: '40px',
            height: '1px',
            background:
              'linear-gradient(90deg, transparent, rgba(212, 165, 116, 0.5), transparent)',
          }}
        />
        <span
          className="mx-3 inline-flex items-center justify-center"
          style={{
            width: '12px',
            height: '12px',
            transform: 'rotate(45deg)',
            border: '1px solid rgba(212, 165, 116, 0.5)',
            background: 'rgba(212, 165, 116, 0.1)',
          }}
        />
        <span
          style={{
            width: '40px',
            height: '1px',
            background:
              'linear-gradient(90deg, transparent, rgba(212, 165, 116, 0.5), transparent)',
          }}
        />
      </div>

      {/* Features */}
      <ul className="flex flex-col gap-3.5">
        {plan.features.map((f) => (
          <li
            key={f}
            className="flex items-start gap-3"
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '13.5px',
              fontWeight: 400,
              lineHeight: 1.5,
              color: 'rgba(255, 255, 255, 0.82)',
            }}
          >
            <Check
              size={14}
              strokeWidth={2.4}
              color="var(--accent-warm-bright)"
              className="mt-0.5 shrink-0"
            />
            {f}
          </li>
        ))}
      </ul>

      {/* Price */}
      <div
        className="mt-9 pt-6 text-center"
        style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.06)',
        }}
      >
        <div className="flex items-baseline justify-center gap-1.5">
          <span
            className="font-serif text-white"
            style={{
              fontSize: 'clamp(34px, 3.6vw, 46px)',
              fontWeight: 400,
              letterSpacing: '-0.02em',
              lineHeight: 1,
            }}
          >
            {plan.price}
          </span>
          <span
            style={{
              color: 'var(--text-muted)',
              fontSize: '13px',
              fontWeight: 300,
              fontFamily: 'var(--font-sans)',
            }}
          >
            {plan.cadence}
          </span>
        </div>

        <button
          onClick={() => navigate('/pricing')}
          className="mt-7 w-full inline-flex items-center justify-center gap-2 group/cta"
          style={{
            borderRadius: '999px',
            padding: '14px 28px',
            fontFamily: 'var(--font-sans)',
            fontSize: '11px',
            fontWeight: 600,
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            background: plan.highlight
              ? 'linear-gradient(135deg, #E8C29A 0%, #D4A574 50%, #C9956B 100%)'
              : 'transparent',
            color: plan.highlight ? '#0B0B0E' : '#fff',
            border: plan.highlight
              ? 'none'
              : '1px solid rgba(255, 255, 255, 0.18)',
            boxShadow: plan.highlight
              ? '0 8px 22px rgba(212, 165, 116, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.4)'
              : 'none',
            transition: 'all 0.5s var(--ease-luxury)',
          }}
          onMouseEnter={(e) => {
            e.stopPropagation();
            if (plan.highlight) {
              e.currentTarget.style.boxShadow =
                '0 16px 36px rgba(212, 165, 116, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.5)';
            } else {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.06)';
              e.currentTarget.style.borderColor = 'rgba(212, 165, 116, 0.45)';
              e.currentTarget.style.color = 'var(--accent-warm-bright)';
            }
          }}
          onMouseLeave={(e) => {
            if (plan.highlight) {
              e.currentTarget.style.boxShadow =
                '0 8px 22px rgba(212, 165, 116, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.4)';
            } else {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.18)';
              e.currentTarget.style.color = '#fff';
            }
          }}
        >
          Choose Plan
          <span className="icon-arrow inline-flex">
            <ArrowRight size={12} strokeWidth={2.4} />
          </span>
        </button>
      </div>
    </article>
  );
}
