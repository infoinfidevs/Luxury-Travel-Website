import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Instagram,
  Facebook,
  Youtube,
  Mail,
  ArrowRight,
  ChevronDown,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const destinationLinks = [
  'Japan',
  'Switzerland',
  'Italy',
  'France',
  'Norway',
];

const journeyLinks = [
  '10-Day Tours',
  'Custom Tours',
  'Honeymoon Escapes',
  'Group Journeys',
  'Private Experiences',
];

const companyLinks = [
  'About Us',
  'Our Story',
  'Travel Guides',
  'Reviews',
  'Careers',
  'Contact Us',
];

const socials = [
  { Icon: Instagram, label: 'Instagram', href: '#', anim: 'pulse', iconKey: 'instagram' },
  { Icon: Facebook, label: 'Facebook', href: '#', anim: undefined, iconKey: 'facebook' },
  { Icon: Youtube, label: 'YouTube', href: '#', anim: undefined, iconKey: 'youtube' },
  { Icon: Mail, label: 'Email', href: '#', anim: 'float', iconKey: 'mail' },
];

function MountainArt({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 50"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <g stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" fill="none">
        {/* Distant range */}
        <path
          d="M0 38 L20 28 L36 32 L58 18 L78 26 L100 14 L122 24 L144 16 L166 28 L188 22 L208 30 L220 26"
          opacity="0.45"
        />
        {/* Mid range */}
        <path
          d="M0 44 L18 36 L40 42 L62 30 L86 38 L108 26 L130 36 L156 32 L178 40 L200 34 L220 38"
          opacity="0.7"
        />
        {/* Foreground line */}
        <line x1="0" y1="48" x2="220" y2="48" opacity="0.35" />
      </g>
    </svg>
  );
}

export default function Footer() {
  const sectionRef = useRef<HTMLElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);
  const bannerEyebrowRef = useRef<HTMLSpanElement>(null);
  const bannerHeadlineRef = useRef<HTMLHeadingElement>(null);
  const bannerCopyRef = useRef<HTMLParagraphElement>(null);
  const mainRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        bannerEyebrowRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
          scrollTrigger: {
            trigger: bannerRef.current,
            start: 'top 78%',
            toggleActions: 'play none none none',
          },
        }
      );

      if (bannerHeadlineRef.current) {
        const lines = bannerHeadlineRef.current.querySelectorAll('.line-mask span');
        gsap.fromTo(
          lines,
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.4,
            stagger: 0.1,
            ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
            scrollTrigger: {
              trigger: bannerRef.current,
              start: 'top 78%',
              toggleActions: 'play none none none',
            },
          }
        );
      }

      gsap.fromTo(
        bannerCopyRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          delay: 0.3,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: bannerRef.current,
            start: 'top 78%',
            toggleActions: 'play none none none',
          },
        }
      );

      if (mainRef.current) {
        const cols = mainRef.current.querySelectorAll('.footer-col');
        gsap.fromTo(
          cols,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.1,
            stagger: 0.1,
            ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
            scrollTrigger: {
              trigger: mainRef.current,
              start: 'top 85%',
              toggleActions: 'play none none none',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 2400);
    setEmail('');
  };

  return (
    <footer
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #050505 0%, #0B0B0B 40%, #16110D 100%)',
        color: '#F7F1E8',
      }}
    >
      {/* === TOP BANNER === */}
      <div
        ref={bannerRef}
        className="relative w-full overflow-hidden"
        style={{
          minHeight: 'clamp(420px, 60vh, 620px)',
        }}
      >
        {/* Background image */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'url(/images/footer-image.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            transform: 'scale(1.04)',
          }}
        />

        {/* Cinematic gradients */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(5, 5, 5, 0.55) 0%, rgba(5, 5, 5, 0.25) 35%, rgba(5, 5, 5, 0.4) 65%, rgba(5, 5, 5, 0.92) 100%)',
          }}
        />
        {/* Vignette */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(120% 90% at 50% 50%, transparent 50%, rgba(0, 0, 0, 0.65) 100%)',
          }}
        />
        {/* Warm wash */}
        <div
          className="absolute inset-0 pointer-events-none mix-blend-overlay"
          style={{
            background:
              'linear-gradient(135deg, rgba(214, 165, 111, 0.18) 0%, transparent 40%, transparent 60%, rgba(214, 165, 111, 0.1) 100%)',
            opacity: 0.6,
          }}
        />
        {/* Soft ambient glow */}
        <div
          className="absolute pointer-events-none"
          style={{
            width: '60vw',
            height: '60vw',
            top: '20%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            background:
              'radial-gradient(circle, rgba(214, 165, 111, 0.18) 0%, rgba(214, 165, 111, 0) 60%)',
            filter: 'blur(40px)',
            animation: 'ambientPulse 9s ease-in-out infinite',
          }}
        />

        {/* Banner content */}
        <div
          className="relative z-10 flex flex-col items-center justify-center text-center"
          style={{
            minHeight: 'clamp(420px, 60vh, 620px)',
            padding:
              'clamp(80px, 10vh, 130px) clamp(24px, 5vw, 80px)',
          }}
        >
          {/* Decorative top divider */}
          <div className="flex items-center gap-4 opacity-90">
            <span
              style={{
                width: 'clamp(40px, 6vw, 70px)',
                height: '1px',
                background:
                  'linear-gradient(90deg, transparent, rgba(214, 165, 111, 0.5))',
              }}
            />
            <span
              className="inline-block"
              style={{
                width: '6px',
                height: '6px',
                transform: 'rotate(45deg)',
                background: 'rgba(214, 165, 111, 0.7)',
                boxShadow: '0 0 12px rgba(214, 165, 111, 0.7)',
              }}
            />
            <span
              style={{
                width: 'clamp(40px, 6vw, 70px)',
                height: '1px',
                background:
                  'linear-gradient(90deg, rgba(214, 165, 111, 0.5), transparent)',
              }}
            />
          </div>

          {/* Eyebrow */}
          <span
            ref={bannerEyebrowRef}
            className="mt-8 opacity-0"
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '11px',
              fontWeight: 500,
              letterSpacing: '0.5em',
              textTransform: 'uppercase',
              color: '#D6A56F',
            }}
          >
            The Journey
          </span>

          {/* Headline — line-by-line mask reveal */}
          <h2
            ref={bannerHeadlineRef}
            className="mt-7 font-serif"
            style={{
              fontSize: 'clamp(40px, 6.4vw, 104px)',
              fontWeight: 300,
              lineHeight: 1.02,
              letterSpacing: '-0.03em',
              color: '#F7F1E8',
              textShadow: '0 4px 32px rgba(0, 0, 0, 0.55)',
            }}
          >
            <span className="line-mask block overflow-hidden">
              <span className="block">Doesn't End</span>
            </span>
            <span className="line-mask block overflow-hidden">
              <span
                className="block"
                style={{
                  fontStyle: 'italic',
                  color: '#E8C29A',
                  fontWeight: 300,
                }}
              >
                Here.
              </span>
            </span>
          </h2>

          {/* Body */}
          <p
            ref={bannerCopyRef}
            className="mx-auto mt-9 opacity-0"
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'clamp(14px, 1.05vw, 16px)',
              fontWeight: 300,
              lineHeight: 1.75,
              color: 'rgba(247, 241, 232, 0.78)',
              maxWidth: '440px',
              textShadow: '0 1px 14px rgba(0, 0, 0, 0.5)',
            }}
          >
            Every ending is a new beginning.
            <br />
            Let's create more stories together.
          </p>

          {/* Bottom decorative divider */}
          <div className="flex items-center gap-4 mt-10 opacity-90">
            <span
              style={{
                width: 'clamp(60px, 10vw, 120px)',
                height: '1px',
                background:
                  'linear-gradient(90deg, transparent, rgba(214, 165, 111, 0.5))',
              }}
            />
            <span
              style={{
                width: 'clamp(60px, 10vw, 120px)',
                height: '1px',
                background:
                  'linear-gradient(90deg, rgba(214, 165, 111, 0.5), transparent)',
              }}
            />
          </div>
        </div>
      </div>

      {/* === MAIN FOOTER === */}
      <div
        className="relative"
        style={{
          padding:
            'clamp(72px, 10vh, 120px) var(--space-page-x) clamp(40px, 6vh, 64px)',
        }}
      >
        {/* Soft ambient glow behind */}
        <div
          className="absolute pointer-events-none"
          style={{
            width: '70vw',
            height: '40vw',
            top: '0%',
            left: '50%',
            transform: 'translateX(-50%)',
            background:
              'radial-gradient(60% 50% at 50% 0%, rgba(214, 165, 111, 0.08) 0%, transparent 70%)',
            filter: 'blur(50px)',
          }}
        />

        <div
          ref={mainRef}
          className="relative max-w-7xl mx-auto grid gap-12 lg:gap-10"
          style={{
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          }}
        >
          {/* === COLUMN 1 — BRAND === */}
          <div
            className="footer-col opacity-0"
            style={{ gridColumn: 'span 2', minWidth: '260px' }}
          >
            <div className="flex items-center gap-3">
              <img
                src="/images/logo.png"
                alt="Aetheria Journeys"
                style={{
                  height: 'clamp(72px, 7vw, 96px)',
                  width: 'auto',
                  filter: 'drop-shadow(0 6px 26px rgba(212, 165, 116, 0.45))',
                }}
                draggable={false}
              />
            </div>

            <p
              className="mt-7"
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '13.5px',
                fontWeight: 300,
                lineHeight: 1.75,
                color: 'rgba(247, 241, 232, 0.6)',
                maxWidth: '320px',
              }}
            >
              Curated journeys to the world's most timeless destinations.
              Designed for memory makers. Made for you.
            </p>

            {/* Social icons — gold-outlined */}
            <div className="flex items-center gap-3 mt-8">
              {socials.map(({ Icon, label, href, anim, iconKey }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="gold-icon gold-icon-outline"
                  data-anim={anim}
                  data-icon={iconKey}
                  style={{ width: '42px', height: '42px' }}
                >
                  <Icon size={15} strokeWidth={1.6} />
                </a>
              ))}
            </div>
          </div>

          {/* === COLUMN 2 — DESTINATIONS === */}
          <FooterColumn heading="Destinations">
            {destinationLinks.map((d) => (
              <FooterLink key={d}>{d}</FooterLink>
            ))}
            <FooterLink accent>
              View all destinations
              <span className="icon-arrow inline-flex">
                <ArrowRight size={11} strokeWidth={2} />
              </span>
            </FooterLink>
          </FooterColumn>

          {/* === COLUMN 3 — JOURNEYS === */}
          <FooterColumn heading="Journeys">
            {journeyLinks.map((j) => (
              <FooterLink key={j}>{j}</FooterLink>
            ))}
            <FooterLink accent>
              All journeys
              <span className="icon-arrow inline-flex">
                <ArrowRight size={11} strokeWidth={2} />
              </span>
            </FooterLink>
          </FooterColumn>

          {/* === COLUMN 4 — COMPANY === */}
          <FooterColumn heading="Company">
            {companyLinks.map((c) => (
              <FooterLink key={c}>{c}</FooterLink>
            ))}
          </FooterColumn>

          {/* === COLUMN 5 — NEWSLETTER === */}
          <div
            className="footer-col opacity-0"
            style={{ gridColumn: 'span 2', minWidth: '260px' }}
          >
            <h3
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '0.32em',
                textTransform: 'uppercase',
                color: '#F7F1E8',
              }}
            >
              Stay Inspired
            </h3>

            <p
              className="mt-5"
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '13.5px',
                fontWeight: 300,
                lineHeight: 1.7,
                color: 'rgba(247, 241, 232, 0.6)',
                maxWidth: '300px',
              }}
            >
              Get travel stories, exclusive offers & inspiration straight to
              your inbox.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-7 flex items-center"
              style={{
                background: 'rgba(11, 11, 11, 0.65)',
                backdropFilter: 'blur(18px) saturate(160%)',
                WebkitBackdropFilter: 'blur(18px) saturate(160%)',
                border: '1px solid rgba(214, 165, 111, 0.22)',
                borderRadius: '999px',
                padding: '5px',
                boxShadow:
                  '0 8px 32px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(247, 241, 232, 0.05)',
                transition: 'all 0.5s var(--ease-luxury)',
                maxWidth: '380px',
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor =
                  'rgba(214, 165, 111, 0.55)';
                e.currentTarget.style.boxShadow =
                  '0 8px 32px rgba(0, 0, 0, 0.45), 0 0 24px rgba(214, 165, 111, 0.18), inset 0 1px 0 rgba(247, 241, 232, 0.08)';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor =
                  'rgba(214, 165, 111, 0.22)';
                e.currentTarget.style.boxShadow =
                  '0 8px 32px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(247, 241, 232, 0.05)';
              }}
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="flex-1 bg-transparent border-none outline-none"
                style={{
                  padding: '11px 18px',
                  color: '#F7F1E8',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '13px',
                  fontWeight: 400,
                  letterSpacing: '0.01em',
                  minWidth: 0,
                }}
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center shrink-0"
                style={{
                  background:
                    'linear-gradient(135deg, #E8C29A 0%, #D6A56F 50%, #BC8A53 100%)',
                  color: '#0B0B0B',
                  borderRadius: '999px',
                  padding: '0 16px',
                  height: '38px',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '11px',
                  fontWeight: 600,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  boxShadow:
                    '0 4px 14px rgba(214, 165, 111, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.45)',
                  transition: 'all 0.5s var(--ease-luxury)',
                  gap: '6px',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-1px)';
                  e.currentTarget.style.boxShadow =
                    '0 12px 28px rgba(214, 165, 111, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.55)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow =
                    '0 4px 14px rgba(214, 165, 111, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.45)';
                }}
              >
                {submitted ? 'Sent ✓' : 'Subscribe'}
              </button>
            </form>

            <p
              className="mt-4"
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '11px',
                fontWeight: 400,
                color: 'rgba(247, 241, 232, 0.4)',
                letterSpacing: '0.04em',
              }}
            >
              No spam. Unsubscribe at any time.
            </p>
          </div>
        </div>

        {/* Hairline separator */}
        <div
          className="max-w-7xl mx-auto mt-16"
          style={{
            height: '1px',
            background:
              'linear-gradient(90deg, transparent, rgba(214, 165, 111, 0.18) 20%, rgba(214, 165, 111, 0.18) 80%, transparent)',
          }}
        />

        {/* === BOTTOM BAR === */}
        <div
          className="max-w-7xl mx-auto mt-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6"
        >
          {/* Left: language + legal */}
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
            {/* Language selector */}
            <button
              className="inline-flex items-center gap-2 rounded-full"
              style={{
                background: 'rgba(247, 241, 232, 0.04)',
                border: '1px solid rgba(214, 165, 111, 0.22)',
                padding: '7px 14px',
                fontFamily: 'var(--font-sans)',
                fontSize: '11px',
                fontWeight: 500,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'rgba(247, 241, 232, 0.75)',
                transition: 'all 0.5s var(--ease-luxury)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor =
                  'rgba(214, 165, 111, 0.55)';
                e.currentTarget.style.color = '#F7F1E8';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor =
                  'rgba(214, 165, 111, 0.22)';
                e.currentTarget.style.color =
                  'rgba(247, 241, 232, 0.75)';
              }}
            >
              <span>EN · USD</span>
              <ChevronDown size={11} strokeWidth={1.8} />
            </button>

            {/* Legal links */}
            {['Privacy Policy', 'Terms & Conditions', 'FAQs'].map((link) => (
              <a
                key={link}
                href="#"
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '11px',
                  fontWeight: 500,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: 'rgba(247, 241, 232, 0.45)',
                  transition: 'color 0.5s var(--ease-luxury)',
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = '#D6A56F')
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color =
                    'rgba(247, 241, 232, 0.45)')
                }
              >
                {link}
              </a>
            ))}
          </div>

          {/* Center: copyright */}
          <span
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '11px',
              fontWeight: 400,
              letterSpacing: '0.12em',
              color: 'rgba(247, 241, 232, 0.4)',
            }}
          >
            © {new Date().getFullYear()} Aetheria Journeys. All rights reserved.
          </span>

          {/* Right: mountain art */}
          <div
            className="self-end lg:self-auto"
            style={{
              width: 'clamp(140px, 18vw, 200px)',
              color: 'rgba(214, 165, 111, 0.55)',
            }}
          >
            <MountainArt className="w-full h-auto" />
          </div>
        </div>
      </div>

      {/* === FAINT GRAIN OVERLAY === */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          opacity: 0.03,
          mixBlendMode: 'overlay',
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.6 0'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
          backgroundSize: '200px 200px',
        }}
      />
    </footer>
  );
}

/* ---------- Subcomponents ---------- */

function FooterColumn({
  heading,
  children,
}: {
  heading: string;
  children: React.ReactNode;
}) {
  return (
    <div className="footer-col opacity-0">
      <h3
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '11px',
          fontWeight: 600,
          letterSpacing: '0.32em',
          textTransform: 'uppercase',
          color: '#F7F1E8',
        }}
      >
        {heading}
      </h3>
      <ul
        className="mt-6 flex flex-col"
        style={{ gap: '13px' }}
      >
        {children}
      </ul>
    </div>
  );
}

function FooterLink({
  children,
  accent = false,
}: {
  children: React.ReactNode;
  accent?: boolean;
}) {
  return (
    <li>
      <a
        href="#"
        className="inline-flex items-center gap-2"
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '13.5px',
          fontWeight: 400,
          letterSpacing: '0.005em',
          color: accent ? '#D6A56F' : 'rgba(247, 241, 232, 0.65)',
          transition: 'all 0.4s var(--ease-luxury)',
          paddingBottom: '2px',
          borderBottom: accent
            ? '1px solid rgba(214, 165, 111, 0.4)'
            : '1px solid transparent',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.color = accent ? '#F7F1E8' : '#F7F1E8';
          e.currentTarget.style.gap = '10px';
          if (accent) {
            e.currentTarget.style.borderBottomColor =
              'rgba(247, 241, 232, 0.55)';
          }
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = accent
            ? '#D6A56F'
            : 'rgba(247, 241, 232, 0.65)';
          e.currentTarget.style.gap = '8px';
          if (accent) {
            e.currentTarget.style.borderBottomColor =
              'rgba(214, 165, 111, 0.4)';
          }
        }}
      >
        {children}
      </a>
    </li>
  );
}
