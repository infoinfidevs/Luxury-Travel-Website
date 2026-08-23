import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Minus, Plus, ArrowRight, Star } from 'lucide-react';
import Footer from '../sections/Footer';

gsap.registerPlugin(ScrollTrigger);

/* ---------- Data ---------- */

type Plan = {
  name: string;
  tagline: string;
  price: string;
  cadence: string;
  description: string;
  features: string[];
  cta: string;
  highlight?: boolean;
  badge?: string;
};

const plans: Plan[] = [
  {
    name: 'Voyager Suite',
    tagline: 'For the curious explorer',
    price: '$2,850',
    cadence: 'per journey',
    description:
      'A taste of Aetheria. Curated single-route departures with our signature service.',
    features: [
      'Deluxe Pullman suite cabin',
      'Full onboard fine dining & drinks',
      'Sunset welcome champagne reception',
      'Private station lounge access',
      '24/7 Dedicated concierge',
    ],
    cta: 'Reserve Voyager',
  },
  {
    name: 'Grand Atelier',
    tagline: 'For the seasoned aesthete',
    price: '$5,950',
    cadence: 'per journey',
    description:
      'Our flagship experience. Multi-route grand tours with private suites and bespoke moments.',
    features: [
      'Up to three connected routes',
      'Private double suite with en-suite',
      'Chef tasting menu & wine pairing',
      'Private station lounge access',
      'Personal travel curator & steward',
      'Bespoke off-train cultural tours',
      'Private chauffeur ground transfers',
    ],
    cta: 'Reserve Atelier',
    highlight: true,
    badge: 'Most popular',
  },
  {
    name: 'Maison Private Charter',
    tagline: 'For absolute exclusivity',
    price: 'Bespoke',
    cadence: 'tailored',
    description:
      'A privately commissioned journey. Carriage, culinary team, and schedule crafted entirely around you.',
    features: [
      'Fully custom itinerary & route control',
      'Privately reserved carriage charter',
      'Personal executive chef on board',
      'White-glove helicopter & ground transfers',
      'Private in-suite spa & wellness',
      'Dedicated master journey designer',
      'Unlimited route & schedule flexibility',
    ],
    cta: 'Commission Maison',
  },
];

const featureMatrix = [
  { feature: 'Curated routes per journey', voyager: '1 Route', atelier: 'Up to 3 Routes', maison: 'Unlimited' },
  { feature: 'Private cabin suite with en-suite', voyager: false, atelier: true, maison: true },
  { feature: 'Chef-curated tasting menu & pairings', voyager: false, atelier: true, maison: true },
  { feature: 'Personal travel curator & butler', voyager: false, atelier: true, maison: true },
  { feature: 'Privately reserved carriage charter', voyager: false, atelier: false, maison: true },
  { feature: 'Private chauffeur & helicopter transfers', voyager: false, atelier: 'Chauffeur', maison: 'Chauffeur & Helicopter' },
  { feature: 'Concierge support', voyager: '24/7', atelier: '24/7 Priority', maison: 'Dedicated Master Curator' },
  { feature: 'Private off-train cultural excursions', voyager: 'Group', atelier: 'Bespoke Private', maison: 'Tailored Private' },
  { feature: 'In-suite spa & wellness treatments', voyager: false, atelier: false, maison: true },
];

const pricingTestimonials = [
  {
    quote:
      'The Grand Atelier package was worth every dollar — the private suite and chef-curated tasting menu turned a train journey into the most memorable week of my life.',
    name: 'Sofia Albrecht',
    plan: 'Grand Atelier · 2025',
    initial: 'S',
    color: '#D4A574',
  },
  {
    quote:
      'Aetheria understands what luxury actually means. It isn\'t excess. It\'s deliberate, curated, and quietly beautiful from the first moment to the last.',
    name: 'Hiroshi Tanaka',
    plan: 'Maison Charter · 2025',
    initial: 'H',
    color: '#7BA3C4',
  },
];

const faqs = [
  {
    q: 'How far in advance should I book?',
    a: 'Grand Atelier and Maison Private Charter journeys typically book 4–6 months in advance. Voyager departures may have closer availability. Our concierge can advise on optimal windows for specific routes and seasons.',
  },
  {
    q: 'Is travel insurance included?',
    a: 'Comprehensive travel and medical coverage is included with every Grand Atelier and Maison journey. Voyager guests receive a partner insurance discount and can opt in at booking.',
  },
  {
    q: 'Can I customize a Voyager journey?',
    a: 'Voyager packages are structured for classic single-route experiences. For tailored itineraries, we recommend the Grand Atelier package or a Maison Private Charter, both of which include personal curation.',
  },
  {
    q: 'What is your cancellation policy?',
    a: 'Full refunds are available up to 60 days before departure. Between 60 and 14 days, a 50% credit applies toward future journeys. Within 14 days, our travel insurance covers eligible scenarios.',
  },
  {
    q: 'Do you accommodate dietary requirements?',
    a: 'Always. Every onboard chef tailors menus to individual dietary needs and preferences. Please share requirements at booking — we treat culinary preferences as central to your journey.',
  },
  {
    q: 'Are children welcome on board?',
    a: 'Guests aged 12 and above are welcome on Voyager Suite and Grand Atelier journeys. Maison Private Charters can be designed entirely around family travel with tailored programming.',
  },
];

/* ---------- Component ---------- */

export default function Pricing() {
  const heroEyebrowRef = useRef<HTMLSpanElement>(null);
  const heroHeadlineRef = useRef<HTMLHeadingElement>(null);
  const heroBodyRef = useRef<HTMLParagraphElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const matrixRef = useRef<HTMLDivElement>(null);
  const testimonialsRef = useRef<HTMLDivElement>(null);
  const faqRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [billingCycle, setBillingCycle] = useState<'season' | 'year'>('season');

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero entrance
      gsap.fromTo(
        heroEyebrowRef.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.9, delay: 0.6, ease: 'power3.out' }
      );

      if (heroHeadlineRef.current) {
        const lines = heroHeadlineRef.current.querySelectorAll('.line-mask span');
        gsap.fromTo(
          lines,
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.3,
            stagger: 0.12,
            ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
            delay: 0.7,
          }
        );
      }

      gsap.fromTo(
        heroBodyRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 1, delay: 1.1, ease: 'power3.out' }
      );

      // Plans cards
      if (cardsRef.current) {
        const cards = cardsRef.current.querySelectorAll('.plan-card');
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
              start: 'top 78%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // Matrix
      if (matrixRef.current) {
        const rows = matrixRef.current.querySelectorAll('.matrix-row');
        gsap.fromTo(
          rows,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.04,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: matrixRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // Testimonials
      if (testimonialsRef.current) {
        const cards = testimonialsRef.current.querySelectorAll('.t-card');
        gsap.fromTo(
          cards,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.16,
            ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
            scrollTrigger: {
              trigger: testimonialsRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // FAQ items
      if (faqRef.current) {
        const items = faqRef.current.querySelectorAll('.faq-item');
        gsap.fromTo(
          items,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.06,
            ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
            scrollTrigger: {
              trigger: faqRef.current,
              start: 'top 80%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      // Final CTA
      gsap.fromTo(
        ctaRef.current,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
          scrollTrigger: {
            trigger: ctaRef.current,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="relative" style={{ background: 'var(--bg-primary)' }}>
      {/* ============ HERO ============ */}
      <section
        className="relative overflow-hidden"
        style={{
          paddingTop: 'clamp(180px, 22vh, 260px)',
          paddingBottom: 'clamp(80px, 10vh, 140px)',
          paddingLeft: 'var(--space-page-x)',
          paddingRight: 'var(--space-page-x)',
        }}
      >
        {/* Atmospheric orbs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div
            className="orb orb-warm"
            style={{
              width: '60vw',
              height: '60vw',
              top: '-20%',
              left: '-15%',
              opacity: 0.28,
              animation: 'floatOrb1 22s ease-in-out infinite',
            }}
          />
          <div
            className="orb orb-cool"
            style={{
              width: '50vw',
              height: '50vw',
              top: '10%',
              right: '-15%',
              opacity: 0.22,
              animation: 'floatOrb2 24s ease-in-out infinite',
            }}
          />
          <div
            className="orb orb-amber"
            style={{
              width: '30vw',
              height: '30vw',
              bottom: '-10%',
              left: '40%',
              opacity: 0.18,
              animation: 'floatOrb3 18s ease-in-out infinite',
            }}
          />
        </div>

        {/* Vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(120% 90% at 50% 50%, transparent 50%, rgba(0, 0, 0, 0.45) 100%)',
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <span
            ref={heroEyebrowRef}
            className="type-eyebrow inline-block opacity-0"
            style={{ color: 'var(--accent-warm)' }}
          >
            Pricing · Curated for the few
          </span>

          <h1
            ref={heroHeadlineRef}
            className="type-hero text-white mt-6"
            style={{ maxWidth: '14ch', margin: '24px auto 0' }}
          >
            <span className="line-mask block overflow-hidden">
              <span className="block">A journey</span>
            </span>
            <span className="line-mask block overflow-hidden">
              <span
                className="block type-italic"
                style={{ color: 'var(--accent-warm-bright)' }}
              >
                priced like one.
              </span>
            </span>
          </h1>

          <p
            ref={heroBodyRef}
            className="mx-auto opacity-0"
            style={{
              color: 'rgba(255, 255, 255, 0.7)',
              maxWidth: '560px',
              fontSize: 'clamp(15px, 1.1vw, 17px)',
              fontWeight: 300,
              lineHeight: 1.7,
              marginTop: '32px',
            }}
          >
            Three deliberate ways to travel with us — each one shaped around the
            kind of experience you want, the moments you want to remember, and
            the company you keep.
          </p>

          {/* Billing toggle (decorative, refined) */}
          <div
            className="liquid-glass-strong inline-flex rounded-full mt-10 relative"
            style={{ padding: '4px' }}
          >
            <button
              onClick={() => setBillingCycle('season')}
              className="relative z-10 transition-colors duration-500"
              style={{
                padding: '10px 22px',
                fontSize: '11px',
                fontWeight: 500,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                fontFamily: 'var(--font-sans)',
                color: billingCycle === 'season' ? '#0B0B0E' : 'rgba(255, 255, 255, 0.7)',
                borderRadius: '999px',
                background:
                  billingCycle === 'season'
                    ? 'linear-gradient(135deg, #E8C29A 0%, #D4A574 50%, #C9956B 100%)'
                    : 'transparent',
                boxShadow:
                  billingCycle === 'season'
                    ? '0 4px 14px rgba(212, 165, 116, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.4)'
                    : 'none',
                transition: 'all 0.6s var(--ease-luxury)',
              }}
            >
              Single Season
            </button>
            <button
              onClick={() => setBillingCycle('year')}
              className="relative z-10 transition-colors duration-500"
              style={{
                padding: '10px 22px',
                fontSize: '11px',
                fontWeight: 500,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                fontFamily: 'var(--font-sans)',
                color: billingCycle === 'year' ? '#0B0B0E' : 'rgba(255, 255, 255, 0.7)',
                borderRadius: '999px',
                background:
                  billingCycle === 'year'
                    ? 'linear-gradient(135deg, #E8C29A 0%, #D4A574 50%, #C9956B 100%)'
                    : 'transparent',
                boxShadow:
                  billingCycle === 'year'
                    ? '0 4px 14px rgba(212, 165, 116, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.4)'
                    : 'none',
                transition: 'all 0.6s var(--ease-luxury)',
              }}
            >
              Annual Membership
            </button>
          </div>

          <p
            className="type-eyebrow mt-5"
            style={{
              color: 'var(--text-muted)',
              fontSize: '10px',
            }}
          >
            {billingCycle === 'year'
              ? 'Annual membership · Save up to 18% across all plans'
              : 'Per-journey pricing · No subscription required'}
          </p>
        </div>
      </section>

      {/* ============ PRICING PLANS ============ */}
      <section
        id="pricing-plans"
        className="relative"
        style={{
          paddingBottom: 'clamp(80px, 10vh, 140px)',
          paddingLeft: 'var(--space-page-x)',
          paddingRight: 'var(--space-page-x)',
        }}
      >
        <div
          ref={cardsRef}
          className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {plans.map((plan) => {
            const yearMultiplier = billingCycle === 'year' ? 0.82 : 1;
            const numericPrice = plan.price.replace(/[^0-9]/g, '');
            const adjustedPrice =
              numericPrice && billingCycle === 'year'
                ? `€${Math.round(parseInt(numericPrice, 10) * yearMultiplier).toLocaleString()}`
                : plan.price;

            return (
              <article
                key={plan.name}
                className={`plan-card relative rounded-[var(--radius-lg)] opacity-0 ${
                  plan.highlight ? 'plan-card-featured' : ''
                }`}
                style={{
                  background: plan.highlight
                    ? 'linear-gradient(180deg, rgba(212, 165, 116, 0.12) 0%, rgba(255, 255, 255, 0.04) 60%)'
                    : 'rgba(255, 255, 255, 0.03)',
                  backdropFilter: 'blur(28px) saturate(160%)',
                  WebkitBackdropFilter: 'blur(28px) saturate(160%)',
                  border: plan.highlight
                    ? '1px solid rgba(212, 165, 116, 0.4)'
                    : '1px solid var(--border-subtle)',
                  boxShadow: plan.highlight
                    ? '0 24px 64px rgba(0, 0, 0, 0.45), 0 0 60px rgba(212, 165, 116, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.12)'
                    : 'var(--shadow-panel)',
                  transition: 'all 0.7s var(--ease-luxury)',
                  padding: 'clamp(32px, 3vw, 44px)',
                  transform: plan.highlight ? 'translateY(-8px)' : 'translateY(0)',
                  overflow: 'hidden',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = plan.highlight
                    ? 'translateY(-14px) scale(1.01)'
                    : 'translateY(-8px) scale(1.01)';
                  e.currentTarget.style.boxShadow = plan.highlight
                    ? '0 36px 80px rgba(0, 0, 0, 0.55), 0 0 90px rgba(212, 165, 116, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.15)'
                    : 'var(--shadow-elevated)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = plan.highlight
                    ? 'translateY(-8px)'
                    : 'translateY(0)';
                  e.currentTarget.style.boxShadow = plan.highlight
                    ? '0 24px 64px rgba(0, 0, 0, 0.45), 0 0 60px rgba(212, 165, 116, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.12)'
                    : 'var(--shadow-panel)';
                }}
              >
                {/* Top shine */}
                <div
                  className="absolute inset-x-0 top-0 h-px pointer-events-none"
                  style={{
                    background: plan.highlight
                      ? 'linear-gradient(90deg, transparent, rgba(212, 165, 116, 0.6), transparent)'
                      : 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.12), transparent)',
                  }}
                />

                {plan.badge && (
                  <div className="flex items-center justify-center mb-5">
                    <span
                      className="inline-flex items-center gap-1.5 rounded-full"
                      style={{
                        background: 'rgba(212, 165, 116, 0.18)',
                        border: '1px solid rgba(212, 165, 116, 0.35)',
                        padding: '5px 12px',
                        fontSize: '10px',
                        fontWeight: 600,
                        letterSpacing: '0.18em',
                        textTransform: 'uppercase',
                        color: 'var(--accent-warm-bright)',
                        fontFamily: 'var(--font-sans)',
                      }}
                    >
                      <Star size={10} fill="currentColor" />
                      {plan.badge}
                    </span>
                  </div>
                )}

                <h3
                  className="font-serif text-white"
                  style={{
                    fontSize: 'clamp(28px, 2.6vw, 36px)',
                    fontWeight: 400,
                    letterSpacing: '-0.02em',
                    lineHeight: 1.1,
                  }}
                >
                  {plan.name}
                </h3>
                <p
                  className="type-italic mt-2"
                  style={{
                    color: 'var(--text-muted)',
                    fontSize: '15px',
                    fontStyle: 'italic',
                  }}
                >
                  {plan.tagline}
                </p>

                <div className="separator-luxury my-7" />

                <div className="flex items-baseline gap-2">
                  <span
                    className="font-serif text-white"
                    style={{
                      fontSize: 'clamp(40px, 4.2vw, 60px)',
                      fontWeight: 400,
                      letterSpacing: '-0.02em',
                      lineHeight: 1,
                    }}
                  >
                    {adjustedPrice}
                  </span>
                  <span
                    className="type-eyebrow"
                    style={{
                      color: 'var(--text-muted)',
                      fontSize: '10px',
                    }}
                  >
                    {plan.cadence}
                  </span>
                </div>

                <p
                  className="mt-6"
                  style={{
                    color: 'var(--text-secondary)',
                    fontSize: '14px',
                    lineHeight: 1.65,
                    fontWeight: 300,
                  }}
                >
                  {plan.description}
                </p>

                <ul
                  className="mt-8 flex flex-col"
                  style={{ gap: '13px' }}
                >
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3"
                      style={{
                        color: 'var(--text-secondary)',
                        fontSize: '13.5px',
                        lineHeight: 1.5,
                      }}
                    >
                      <span
                        className="inline-flex items-center justify-center rounded-full mt-0.5 shrink-0"
                        style={{
                          width: '18px',
                          height: '18px',
                          background: plan.highlight
                            ? 'linear-gradient(135deg, var(--accent-warm-bright), var(--accent-warm))'
                            : 'rgba(255, 255, 255, 0.06)',
                          border: plan.highlight
                            ? 'none'
                            : '1px solid var(--border-subtle)',
                        }}
                      >
                        <Check
                          size={11}
                          strokeWidth={2.6}
                          color={plan.highlight ? '#0B0B0E' : 'var(--accent-warm)'}
                        />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  className={`mt-9 w-full inline-flex items-center justify-center gap-2 ${
                    plan.highlight ? 'btn-primary' : 'btn-ghost'
                  }`}
                >
                  {plan.cta}
                  <ArrowRight size={13} strokeWidth={2.2} />
                </button>
              </article>
            );
          })}
        </div>
      </section>

      {/* ============ FEATURES MATRIX ============ */}
      <section
        className="relative"
        style={{
          paddingTop: 'clamp(80px, 10vh, 140px)',
          paddingBottom: 'clamp(80px, 10vh, 140px)',
          paddingLeft: 'var(--space-page-x)',
          paddingRight: 'var(--space-page-x)',
          background:
            'linear-gradient(180deg, var(--bg-primary), var(--bg-elevated), var(--bg-primary))',
        }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto">
            <span
              className="type-eyebrow"
              style={{ color: 'var(--accent-warm)' }}
            >
              Compare · Plans side by side
            </span>
            <h2
              className="font-serif text-white mt-5"
              style={{
                fontSize: 'clamp(32px, 4.2vw, 60px)',
                fontWeight: 300,
                letterSpacing: '-0.02em',
                lineHeight: 1.08,
              }}
            >
              Every detail{' '}
              <span
                className="type-italic"
                style={{ color: 'var(--accent-warm-bright)' }}
              >
                considered.
              </span>
            </h2>
            <p
              className="mx-auto mt-6"
              style={{
                color: 'var(--text-secondary)',
                fontSize: '15px',
                fontWeight: 300,
                lineHeight: 1.65,
                maxWidth: '500px',
              }}
            >
              Choose by what matters most to you — the depth of curation, the
              degree of privacy, the breadth of routes.
            </p>
          </div>

          <div
            ref={matrixRef}
            className="liquid-glass mt-16 overflow-hidden"
            style={{ borderRadius: 'var(--radius-lg)' }}
          >
            {/* Header row */}
            <div
              className="hidden md:grid grid-cols-[2fr_1fr_1fr_1fr] items-center"
              style={{
                padding: '24px clamp(20px, 2.5vw, 36px)',
                borderBottom: '1px solid var(--border-subtle)',
                background: 'rgba(255, 255, 255, 0.02)',
              }}
            >
              <span
                className="type-eyebrow"
                style={{ color: 'var(--text-muted)' }}
              >
                Feature
              </span>
              <span
                className="type-eyebrow text-center"
                style={{ color: 'var(--text-secondary)' }}
              >
                Voyager
              </span>
              <span
                className="type-eyebrow text-center"
                style={{ color: 'var(--accent-warm-bright)' }}
              >
                Atelier
              </span>
              <span
                className="type-eyebrow text-center"
                style={{ color: 'var(--text-secondary)' }}
              >
                Maison
              </span>
            </div>

            {/* Rows */}
            {featureMatrix.map((row, idx) => (
              <div
                key={row.feature}
                className="matrix-row grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr] items-center"
                style={{
                  padding: '20px clamp(20px, 2.5vw, 36px)',
                  borderBottom:
                    idx === featureMatrix.length - 1
                      ? 'none'
                      : '1px solid rgba(255, 255, 255, 0.04)',
                }}
              >
                <span
                  className="text-white"
                  style={{
                    fontSize: '14px',
                    fontWeight: 400,
                    fontFamily: 'var(--font-sans)',
                    letterSpacing: '0.005em',
                  }}
                >
                  {row.feature}
                </span>
                <MatrixCell value={row.voyager} />
                <MatrixCell value={row.atelier} highlight />
                <MatrixCell value={row.maison} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section
        ref={testimonialsRef}
        className="relative overflow-hidden"
        style={{
          paddingTop: 'clamp(80px, 10vh, 140px)',
          paddingBottom: 'clamp(80px, 10vh, 140px)',
          paddingLeft: 'var(--space-page-x)',
          paddingRight: 'var(--space-page-x)',
        }}
      >
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="orb orb-warm"
            style={{
              width: '40vw',
              height: '40vw',
              top: '20%',
              right: '-10%',
              opacity: 0.14,
            }}
          />
          <div
            className="orb orb-cool"
            style={{
              width: '35vw',
              height: '35vw',
              bottom: '0%',
              left: '-10%',
              opacity: 0.1,
            }}
          />
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="text-center">
            <span
              className="type-eyebrow"
              style={{ color: 'var(--accent-warm)' }}
            >
              From members
            </span>
            <h2
              className="font-serif text-white mt-5"
              style={{
                fontSize: 'clamp(32px, 4.2vw, 60px)',
                fontWeight: 300,
                letterSpacing: '-0.02em',
                lineHeight: 1.08,
              }}
            >
              Quietly,{' '}
              <span
                className="type-italic"
                style={{ color: 'var(--accent-warm-bright)' }}
              >
                they wrote back.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16">
            {pricingTestimonials.map((t) => (
              <div
                key={t.name}
                className="t-card liquid-glass rounded-[var(--radius-lg)] opacity-0"
                style={{
                  padding: 'clamp(28px, 3vw, 44px)',
                  transition: 'all 0.7s var(--ease-luxury)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-6px)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-elevated)';
                  e.currentTarget.style.borderColor = 'var(--border-active)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-card)';
                  e.currentTarget.style.borderColor = 'var(--border-subtle)';
                }}
              >
                <div className="flex items-center gap-1 mb-5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={13}
                      fill="var(--accent-warm-bright)"
                      strokeWidth={0}
                    />
                  ))}
                </div>
                <p
                  className="type-italic"
                  style={{
                    color: 'rgba(255, 255, 255, 0.85)',
                    fontSize: 'clamp(15px, 1.15vw, 18px)',
                    fontWeight: 400,
                    lineHeight: 1.7,
                  }}
                >
                  "{t.quote}"
                </p>

                <div className="flex items-center gap-4 mt-7 pt-6 border-t border-white/8">
                  <div
                    className="rounded-full flex items-center justify-center font-serif"
                    style={{
                      width: '42px',
                      height: '42px',
                      background: `linear-gradient(135deg, ${t.color}, ${t.color}cc)`,
                      color: '#0B0B0E',
                      fontSize: '18px',
                      fontWeight: 500,
                      boxShadow: `0 4px 14px ${t.color}55`,
                    }}
                  >
                    {t.initial}
                  </div>
                  <div>
                    <p
                      className="text-white"
                      style={{ fontSize: '14px', fontWeight: 500 }}
                    >
                      {t.name}
                    </p>
                    <p
                      className="type-eyebrow mt-1"
                      style={{
                        color: 'var(--text-muted)',
                        fontSize: '10px',
                      }}
                    >
                      {t.plan}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section
        className="relative"
        style={{
          paddingTop: 'clamp(80px, 10vh, 140px)',
          paddingBottom: 'clamp(80px, 10vh, 140px)',
          paddingLeft: 'var(--space-page-x)',
          paddingRight: 'var(--space-page-x)',
          background:
            'linear-gradient(180deg, var(--bg-primary), var(--bg-elevated))',
        }}
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center">
            <span
              className="type-eyebrow"
              style={{ color: 'var(--accent-warm)' }}
            >
              Frequent questions
            </span>
            <h2
              className="font-serif text-white mt-5"
              style={{
                fontSize: 'clamp(32px, 4.2vw, 60px)',
                fontWeight: 300,
                letterSpacing: '-0.02em',
                lineHeight: 1.08,
              }}
            >
              The{' '}
              <span
                className="type-italic"
                style={{ color: 'var(--accent-warm-bright)' }}
              >
                fine details.
              </span>
            </h2>
          </div>

          <div ref={faqRef} className="mt-14 flex flex-col gap-3">
            {faqs.map((faq, i) => {
              const open = openFaq === i;
              return (
                <div
                  key={faq.q}
                  className="faq-item liquid-glass opacity-0"
                  style={{
                    borderRadius: 'var(--radius-md)',
                    overflow: 'hidden',
                    transition: 'all 0.6s var(--ease-luxury)',
                    borderColor: open
                      ? 'var(--border-active)'
                      : 'var(--border-subtle)',
                  }}
                >
                  <button
                    onClick={() => setOpenFaq(open ? null : i)}
                    className="w-full flex items-center justify-between text-left"
                    style={{ padding: '22px clamp(20px, 2.4vw, 32px)' }}
                  >
                    <span
                      className="text-white pr-6"
                      style={{
                        fontSize: 'clamp(15px, 1.15vw, 17px)',
                        fontWeight: 500,
                        fontFamily: 'var(--font-sans)',
                        letterSpacing: '-0.005em',
                      }}
                    >
                      {faq.q}
                    </span>
                    <span
                      className="inline-flex items-center justify-center rounded-full shrink-0"
                      style={{
                        width: '32px',
                        height: '32px',
                        background: open
                          ? 'rgba(212, 165, 116, 0.18)'
                          : 'rgba(255, 255, 255, 0.05)',
                        border: open
                          ? '1px solid rgba(212, 165, 116, 0.35)'
                          : '1px solid rgba(255, 255, 255, 0.08)',
                        transition: 'all 0.6s var(--ease-luxury)',
                        color: open ? 'var(--accent-warm-bright)' : '#fff',
                      }}
                    >
                      {open ? <Minus size={14} /> : <Plus size={14} />}
                    </span>
                  </button>
                  <div
                    style={{
                      maxHeight: open ? '400px' : '0',
                      opacity: open ? 1 : 0,
                      overflow: 'hidden',
                      transition: 'all 0.7s var(--ease-luxury)',
                    }}
                  >
                    <p
                      style={{
                        padding: '0 clamp(20px, 2.4vw, 32px) 24px',
                        color: 'var(--text-secondary)',
                        fontSize: '14.5px',
                        lineHeight: 1.7,
                        fontWeight: 300,
                        maxWidth: '720px',
                      }}
                    >
                      {faq.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <section
        className="relative overflow-hidden"
        style={{
          paddingTop: 'clamp(100px, 12vh, 160px)',
          paddingBottom: 'clamp(100px, 12vh, 160px)',
          paddingLeft: 'var(--space-page-x)',
          paddingRight: 'var(--space-page-x)',
          background: 'var(--bg-elevated)',
        }}
      >
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="orb orb-warm"
            style={{
              width: '70vw',
              height: '70vw',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              opacity: 0.22,
              animation: 'floatOrb1 28s ease-in-out infinite',
            }}
          />
        </div>

        <div
          ref={ctaRef}
          className="relative max-w-3xl mx-auto text-center opacity-0"
        >
          <span
            className="type-eyebrow"
            style={{ color: 'var(--accent-warm)' }}
          >
            The departure board
          </span>
          <h2
            className="font-serif text-white mt-6"
            style={{
              fontSize: 'clamp(40px, 6vw, 88px)',
              fontWeight: 300,
              letterSpacing: '-0.025em',
              lineHeight: 1,
            }}
          >
            Begin{' '}
            <span
              className="type-italic"
              style={{ color: 'var(--accent-warm-bright)' }}
            >
              your journey.
            </span>
          </h2>
          <p
            className="mx-auto mt-7"
            style={{
              color: 'var(--text-secondary)',
              fontSize: '16px',
              fontWeight: 300,
              lineHeight: 1.7,
              maxWidth: '440px',
            }}
          >
            Speak with our concierge — confidentially, without obligation. We'll
            help you find the route that finds you.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-10">
            <button className="btn-primary btn-lg inline-flex items-center gap-2">
              Speak to a Curator
              <ArrowRight size={14} strokeWidth={2.2} />
            </button>
            <button className="btn-ghost btn-lg">View Sample Itinerary</button>
          </div>

          <p
            className="type-eyebrow mt-7"
            style={{ color: 'var(--text-muted)', fontSize: '10px' }}
          >
            Confidential consultation · Response within 24 hours
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}

/* ---------- Subcomponent ---------- */

function MatrixCell({
  value,
  highlight = false,
}: {
  value: boolean | string;
  highlight?: boolean;
}) {
  if (typeof value === 'boolean') {
    return (
      <div className="flex items-center justify-start md:justify-center mt-1 md:mt-0">
        <span
          className="inline-flex items-center justify-center rounded-full"
          style={{
            width: '22px',
            height: '22px',
            background: value
              ? highlight
                ? 'linear-gradient(135deg, var(--accent-warm-bright), var(--accent-warm))'
                : 'rgba(255, 255, 255, 0.06)'
              : 'transparent',
            border: value
              ? 'none'
              : '1px solid rgba(255, 255, 255, 0.08)',
          }}
        >
          {value ? (
            <Check
              size={12}
              strokeWidth={2.6}
              color={highlight ? '#0B0B0E' : 'var(--accent-warm)'}
            />
          ) : (
            <Minus
              size={11}
              strokeWidth={1.8}
              color="var(--text-muted)"
            />
          )}
        </span>
      </div>
    );
  }

  return (
    <span
      className="text-center md:block flex items-center justify-start md:justify-center mt-1 md:mt-0"
      style={{
        color: highlight ? 'var(--accent-warm-bright)' : 'var(--text-secondary)',
        fontSize: '13px',
        fontWeight: highlight ? 500 : 400,
        fontFamily: 'var(--font-sans)',
        letterSpacing: '0.01em',
      }}
    >
      {value}
    </span>
  );
}
