import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import gsap from 'gsap';
import { Menu, X, ArrowRight } from 'lucide-react';

type NavLink =
  | { label: string; type: 'anchor'; id: string }
  | { label: string; type: 'route'; to: string };

const navLinks: NavLink[] = [
  { label: 'Destinations', type: 'anchor', id: 'destinations' },
  { label: 'Journeys', type: 'anchor', id: 'experience' },
  { label: 'Stories', type: 'anchor', id: 'testimonials' },
  { label: 'About', type: 'anchor', id: 'booking' },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const scrolledRef = useRef(false);
  const activeIdRef = useRef<string | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  // Scroll handler — toggle solid state, track progress, scroll-spy active section
  useEffect(() => {
    const sectionIds = navLinks.filter((l) => l.type === 'anchor').map((l) =>
      (l as { id: string }).id
    );

    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const y = window.scrollY;
          const isScrolled = y > 60;
          if (scrolledRef.current !== isScrolled) {
            scrolledRef.current = isScrolled;
            setScrolled(isScrolled);
          }

          const docHeight = document.documentElement.scrollHeight - window.innerHeight;
          const progress = docHeight > 0 ? Math.min(1, y / docHeight) : 0;
          if (progressRef.current) {
            progressRef.current.style.width = `${Math.max(0, progress * 76)}%`;
          }

          // Find the section closest to viewport top + 25% offset
          const offset = window.innerHeight * 0.25;
          let current: string | null = null;
          for (const id of sectionIds) {
            const el = document.getElementById(id);
            if (!el) continue;
            const rect = el.getBoundingClientRect();
            if (rect.top - offset <= 0 && rect.bottom - offset > 0) {
              current = id;
              break;
            }
          }
          if (activeIdRef.current !== current) {
            activeIdRef.current = current;
            setActiveId(current);
          }

          ticking = false;
        });
        ticking = true;
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  useEffect(() => {
    if (navRef.current) {
      gsap.fromTo(
        navRef.current,
        { opacity: 0, y: -16 },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          delay: 0.4,
          ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
        }
      );
    }
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const handleAnchor = (id: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLogo = () => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      window.scrollTo({ top: 0 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleReserve = () => {
    setMobileOpen(false);
    if (location.pathname === '/pricing') {
      const el = document.getElementById('pricing-plans');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById('pricing-home');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      const el = document.getElementById('pricing-home');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isActive = (link: NavLink) => {
    if (link.type === 'route') return location.pathname === link.to;
    return activeId === link.id;
  };

  return (
    <>
      <div
        ref={navRef}
        className="fixed left-0 right-0 z-[100] flex items-center justify-between pointer-events-none"
        style={{
          top: scrolled ? '14px' : '24px',
          padding: '0 clamp(20px, 3vw, 56px)',
          transition: 'top 0.7s var(--ease-luxury)',
          opacity: 0,
        }}
      >
        {/* === LEFT: Logo === */}
        <button
          onClick={handleLogo}
          className="pointer-events-auto inline-flex items-center group"
          aria-label="Aetheria Journeys home"
          style={{
            transition: 'transform 0.6s var(--ease-luxury)',
          }}
          onMouseEnter={(e) => {
            const img = e.currentTarget.querySelector('img');
            if (img) {
              img.style.transform = 'scale(1.04)';
              img.style.filter =
                'drop-shadow(0 6px 32px rgba(212, 165, 116, 0.65))';
            }
          }}
          onMouseLeave={(e) => {
            const img = e.currentTarget.querySelector('img');
            if (img) {
              img.style.transform = 'scale(1)';
              img.style.filter = 'drop-shadow(0 4px 22px rgba(212, 165, 116, 0.35))';
            }
          }}
        >
          <img
            src="/images/logo.png"
            alt="Aetheria Journeys"
            style={{
              height: scrolled
                ? 'clamp(54px, 5.4vw, 72px)'
                : 'clamp(64px, 6.2vw, 88px)',
              width: 'auto',
              display: 'block',
              userSelect: 'none',
              filter: 'drop-shadow(0 4px 22px rgba(212, 165, 116, 0.35))',
              transition:
                'height 0.7s var(--ease-luxury), transform 0.6s var(--ease-luxury), filter 0.6s var(--ease-luxury)',
            }}
            draggable={false}
          />
        </button>

        {/* === CENTER: Glass pill with nav links === */}
        <nav
          className={`hidden md:flex pointer-events-auto items-center nav-glass relative ${scrolled ? 'scrolled' : ''}`}
          style={{
            borderRadius: '999px',
            padding: scrolled ? '6px 12px' : '8px 14px',
            gap: '4px',
            animation: 'navFloat 7s ease-in-out infinite',
            transition:
              'padding 0.6s var(--ease-luxury), background 0.6s var(--ease-luxury), box-shadow 0.6s var(--ease-luxury)',
          }}
        >
          {navLinks.map((link) => {
            const active = isActive(link);
            return (
              <button
                key={link.label}
                onClick={() =>
                  link.type === 'anchor'
                    ? handleAnchor(link.id)
                    : navigate(link.to)
                }
                className="relative z-10 group inline-flex items-center justify-center"
                style={{
                  padding: '10px 18px',
                  borderRadius: '999px',
                  background: active
                    ? 'rgba(212, 165, 116, 0.14)'
                    : 'transparent',
                  transition: 'background 0.5s var(--ease-luxury)',
                }}
                onMouseEnter={(e) => {
                  if (!active) {
                    e.currentTarget.style.background =
                      'rgba(255, 255, 255, 0.05)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!active) {
                    e.currentTarget.style.background = 'transparent';
                  }
                }}
              >
                {/* Active indicator dot inside the pill */}
                {active && (
                  <span
                    className="rounded-full mr-2"
                    style={{
                      width: '4px',
                      height: '4px',
                      background: 'var(--accent-warm-bright)',
                      boxShadow: '0 0 10px rgba(232, 194, 154, 0.8)',
                    }}
                  />
                )}
                <span
                  className="uppercase transition-colors duration-500"
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '10.5px',
                    fontWeight: 600,
                    letterSpacing: '0.22em',
                    color: active
                      ? 'var(--accent-warm-bright)'
                      : 'rgba(255, 255, 255, 0.72)',
                  }}
                  onMouseEnter={(e) =>
                    !active && (e.currentTarget.style.color = '#fff')
                  }
                  onMouseLeave={(e) =>
                    !active &&
                    (e.currentTarget.style.color = 'rgba(255, 255, 255, 0.72)')
                  }
                >
                  {link.label}
                </span>
              </button>
            );
          })}

          {/* Scroll progress thread under pill */}
          <span
            className="absolute pointer-events-none"
            style={{
              left: '12%',
              right: '12%',
              bottom: '-1px',
              height: '1px',
              background:
                'linear-gradient(90deg, transparent, rgba(232, 194, 154, 0.5), transparent)',
              opacity: scrolled ? 1 : 0,
              transition: 'opacity 0.7s var(--ease-luxury)',
            }}
          />
          <span
            ref={progressRef}
            className="absolute pointer-events-none"
            style={{
              left: '12%',
              bottom: '-1px',
              height: '1px',
              width: '0%',
              background:
                'linear-gradient(90deg, var(--accent-warm-bright), rgba(232, 194, 154, 0.2))',
              boxShadow: '0 0 8px rgba(232, 194, 154, 0.7)',
              opacity: scrolled ? 1 : 0,
              transition:
                'opacity 0.7s var(--ease-luxury)',
            }}
          />
        </nav>

        {/* === RIGHT: Book Now CTA === */}
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            onClick={handleReserve}
            className="hidden sm:inline-flex items-center group"
            style={{
              background:
                'linear-gradient(135deg, #F5DEB6 0%, #E8C29A 35%, #D4A574 70%, #BC8A53 100%)',
              color: '#0B0B0E',
              borderRadius: '999px',
              padding: scrolled ? '6px 8px 6px 22px' : '8px 8px 8px 26px',
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              fontFamily: 'var(--font-sans)',
              boxShadow:
                '0 8px 24px rgba(212, 165, 116, 0.32), inset 0 1px 0 rgba(255, 255, 255, 0.55), inset 0 -2px 6px rgba(165, 119, 78, 0.3)',
              transition: 'all 0.6s var(--ease-luxury)',
              gap: '12px',
              border: '1px solid rgba(255, 220, 180, 0.4)',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow =
                '0 18px 40px rgba(212, 165, 116, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.7), inset 0 -2px 6px rgba(165, 119, 78, 0.35)';
              const arrow = e.currentTarget.querySelector('.btn-arrow') as HTMLElement | null;
              if (arrow) arrow.style.transform = 'translateX(2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow =
                '0 8px 24px rgba(212, 165, 116, 0.32), inset 0 1px 0 rgba(255, 255, 255, 0.55), inset 0 -2px 6px rgba(165, 119, 78, 0.3)';
              const arrow = e.currentTarget.querySelector('.btn-arrow') as HTMLElement | null;
              if (arrow) arrow.style.transform = 'translateX(0)';
            }}
          >
            <span>Book Now</span>
            <span
              className="inline-flex items-center justify-center rounded-full"
              style={{
                width: scrolled ? '28px' : '32px',
                height: scrolled ? '28px' : '32px',
                background: 'rgba(11, 11, 14, 0.18)',
                transition: 'all 0.6s var(--ease-luxury)',
              }}
            >
              <span
                className="btn-arrow icon-arrow inline-flex items-center justify-center"
              >
                <ArrowRight size={13} strokeWidth={2.4} />
              </span>
            </span>
          </button>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen((s) => !s)}
            className="md:hidden inline-flex items-center justify-center"
            aria-label="Open menu"
            style={{
              width: '46px',
              height: '46px',
              borderRadius: '999px',
              background: 'rgba(11, 11, 14, 0.55)',
              border: '1px solid rgba(232, 194, 154, 0.28)',
              backdropFilter: 'blur(14px)',
              WebkitBackdropFilter: 'blur(14px)',
              color: 'var(--accent-warm-bright)',
              boxShadow:
                '0 6px 20px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(232, 194, 154, 0.15)',
            }}
          >
            {mobileOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`md:hidden fixed inset-0 z-[99] transition-opacity duration-500 ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        style={{
          background: 'rgba(7, 7, 10, 0.92)',
          backdropFilter: 'blur(32px) saturate(180%)',
          WebkitBackdropFilter: 'blur(32px) saturate(180%)',
        }}
        onClick={() => setMobileOpen(false)}
      >
        <div
          className="flex flex-col items-center justify-center h-full gap-7"
          onClick={(e) => e.stopPropagation()}
        >
          {navLinks.map((link, i) => (
            <button
              key={link.label}
              onClick={() =>
                link.type === 'anchor'
                  ? handleAnchor(link.id)
                  : navigate(link.to)
              }
              className="font-serif text-white"
              style={{
                fontSize: 'clamp(32px, 7vw, 48px)',
                fontWeight: 400,
                letterSpacing: '-0.015em',
                opacity: mobileOpen ? 1 : 0,
                transform: mobileOpen ? 'translateY(0)' : 'translateY(20px)',
                transition: `all 0.7s var(--ease-luxury) ${i * 0.05 + 0.1}s`,
              }}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={handleReserve}
            className="btn-primary mt-4"
            style={{
              opacity: mobileOpen ? 1 : 0,
              transform: mobileOpen ? 'translateY(0)' : 'translateY(20px)',
              transition: `all 0.7s var(--ease-luxury) ${navLinks.length * 0.05 + 0.1}s`,
            }}
          >
            Book Now
          </button>
        </div>
      </div>
    </>
  );
}
