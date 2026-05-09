import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, ArrowRight, Instagram, MapPin, Send, Diamond, Compass, Star } from 'lucide-react';
import { useMagnetic } from '../hooks/useMagnetic';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const primaryMagnet = useMagnetic<HTMLButtonElement>(0.22);
  const ghostMagnet = useMagnetic<HTMLButtonElement>(0.18);
  const sectionRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const orbsRef = useRef<HTMLDivElement>(null);
  const leftRailRef = useRef<HTMLDivElement>(null);
  const rightRailRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onReady = () => setVideoReady(true);
    if (video.readyState >= 3) {
      onReady();
    } else {
      video.addEventListener('loadeddata', onReady, { once: true });
      video.addEventListener('canplay', onReady, { once: true });
    }

    const playPromise = video.play();
    if (playPromise) playPromise.catch(() => {});

    return () => {
      video.removeEventListener('loadeddata', onReady);
      video.removeEventListener('canplay', onReady);
    };
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 1.0 });

      tl.fromTo(
        eyebrowRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' },
        0
      );

      if (headlineRef.current) {
        const lines = headlineRef.current.querySelectorAll('.line-mask span');
        tl.fromTo(
          lines,
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.4,
            stagger: 0.12,
            ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
          },
          0.15
        );
      }

      tl.fromTo(
        subRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out' },
        0.7
      );

      tl.fromTo(
        ctaRef.current?.children || [],
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.1, ease: 'power3.out' },
        0.9
      );

      tl.fromTo(
        metaRef.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
        1.1
      );

      // Number count-up on stats
      if (metaRef.current) {
        const valueEls = metaRef.current.querySelectorAll<HTMLElement>(
          '[data-count]'
        );
        valueEls.forEach((el) => {
          const raw = el.dataset.count || '0';
          const target = parseFloat(raw);
          const isInt = !raw.includes('.');
          const suffix = el.dataset.suffix || '';
          const obj = { v: 0 };
          gsap.to(obj, {
            v: target,
            duration: 2.2,
            delay: 1.4,
            ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
            onUpdate: () => {
              const display = isInt
                ? Math.round(obj.v).toLocaleString()
                : obj.v.toFixed(2);
              el.textContent = `${display}${suffix}`;
            },
          });
        });
      }

      tl.fromTo(
        [leftRailRef.current, rightRailRef.current],
        { opacity: 0, x: (i) => (i === 0 ? -20 : 20) },
        { opacity: 1, x: 0, duration: 1.1, ease: 'power3.out' },
        1.2
      );

      tl.fromTo(
        scrollIndicatorRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 1.2, ease: 'power2.out' },
        1.4
      );

      // Cinematic parallax on scroll
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1.2,
        onUpdate: (self) => {
          const p = self.progress;
          if (videoRef.current) {
            videoRef.current.style.transform = `scale(1.08) translate3d(0, ${p * 80}px, 0)`;
          }
          if (contentRef.current) {
            contentRef.current.style.transform = `translate3d(0, ${p * -60}px, 0)`;
            contentRef.current.style.opacity = `${Math.max(0, 1 - p * 1.4)}`;
          }
          if (orbsRef.current) {
            orbsRef.current.style.transform = `translate3d(0, ${p * 120}px, 0)`;
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-full overflow-hidden"
      style={{ height: '100vh', minHeight: '720px', background: 'var(--bg-deeper)' }}
    >
      {/* === Layer 1 — Full-screen video === */}
      <div className="absolute inset-0 z-[1]">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/hero-interior.jpg"
          className="absolute inset-0 w-full h-full object-cover"
          style={{
            transform: 'scale(1.08)',
            opacity: videoReady ? 1 : 0,
            transition: 'opacity 1.6s var(--ease-luxury)',
            willChange: 'transform, opacity',
          }}
        >
          <source src="/videos/hero-bgvideo.mp4" type="video/mp4" />
        </video>

        {/* Fallback during load */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(/images/hero-interior.jpg)',
            opacity: videoReady ? 0 : 1,
            transition: 'opacity 1.6s var(--ease-luxury)',
            filter: 'brightness(0.55) saturate(0.9)',
          }}
        />
      </div>

      {/* === Layer 2 — Cinematic gradient overlays === */}
      <div className="absolute inset-0 z-[2] pointer-events-none">
        {/* Top fade for navbar legibility */}
        <div
          className="absolute inset-x-0 top-0 h-[42%]"
          style={{
            background:
              'linear-gradient(180deg, rgba(7, 7, 10, 0.7) 0%, rgba(7, 7, 10, 0.28) 55%, transparent 100%)',
          }}
        />
        {/* Bottom anchor */}
        <div
          className="absolute inset-x-0 bottom-0 h-[60%]"
          style={{
            background:
              'linear-gradient(180deg, transparent 0%, rgba(7, 7, 10, 0.55) 55%, rgba(11, 11, 14, 0.92) 100%)',
          }}
        />
        {/* Radial vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(120% 90% at 50% 50%, transparent 50%, rgba(0, 0, 0, 0.55) 100%)',
          }}
        />
        {/* Warm wash */}
        <div
          className="absolute inset-0 mix-blend-overlay"
          style={{
            background:
              'linear-gradient(135deg, rgba(212, 165, 116, 0.18) 0%, transparent 35%, transparent 70%, rgba(123, 163, 196, 0.1) 100%)',
            opacity: 0.7,
          }}
        />
        {/* Light shaft */}
        <div
          className="absolute inset-0 light-shaft"
          style={{ animation: 'ambientPulse 9s ease-in-out infinite' }}
        />
      </div>

      {/* === Layer 3 — Floating ambient orbs === */}
      <div ref={orbsRef} className="absolute inset-0 z-[3] pointer-events-none">
        <div
          className="orb orb-warm"
          style={{
            width: '40vw',
            height: '40vw',
            top: '-10%',
            left: '-10%',
            opacity: 0.5,
            animation: 'floatOrb1 18s ease-in-out infinite',
          }}
        />
        <div
          className="orb orb-cool"
          style={{
            width: '35vw',
            height: '35vw',
            bottom: '-12%',
            right: '-8%',
            opacity: 0.4,
            animation: 'floatOrb2 22s ease-in-out infinite',
          }}
        />
        <div
          className="orb orb-amber"
          style={{
            width: '22vw',
            height: '22vw',
            top: '40%',
            right: '20%',
            opacity: 0.28,
            animation: 'floatOrb3 16s ease-in-out infinite',
          }}
        />
      </div>

      {/* === Layer 4 — Content === */}
      <div
        ref={contentRef}
        className="absolute inset-0 z-[5] flex flex-col items-center justify-center"
        style={{
          padding: '0 var(--space-page-x)',
          willChange: 'transform, opacity',
        }}
      >
        <div
          className="flex flex-col items-center text-center w-full"
          style={{ maxWidth: '780px' }}
        >
          {/* Eyebrow */}
          <div ref={eyebrowRef} className="opacity-0">
            <span
              className="type-eyebrow text-white/85"
              style={{
                fontSize: '11px',
                letterSpacing: '0.4em',
              }}
            >
              Journeys
            </span>
          </div>

          {/* Headline — line-by-line mask reveal */}
          <h1
            ref={headlineRef}
            className="type-hero text-white text-shadow-hero mt-6"
            style={{ maxWidth: '11ch' }}
          >
            <span className="line-mask block overflow-hidden">
              <span className="block">That Stay</span>
            </span>
            <span className="line-mask block overflow-hidden">
              <span
                className="block type-italic"
                style={{
                  color: 'var(--accent-warm-bright)',
                  fontStyle: 'italic',
                }}
              >
                With You
              </span>
            </span>
          </h1>

          {/* Subheadline */}
          <p
            ref={subRef}
            className="mt-7 opacity-0"
            style={{
              color: 'rgba(255, 255, 255, 0.82)',
              maxWidth: '460px',
              fontSize: 'clamp(14px, 1.05vw, 16px)',
              fontWeight: 300,
              lineHeight: 1.7,
              textShadow: '0 1px 14px rgba(0, 0, 0, 0.55)',
            }}
          >
            Curated routes. Timeless places.
            <br />
            Moments that live with you forever.
          </p>

          {/* CTAs */}
          <div
            ref={ctaRef}
            className="flex items-center gap-3 mt-9 flex-wrap justify-center"
          >
            <button
              ref={primaryMagnet.ref}
              onMouseMove={primaryMagnet.onMouseMove}
              onMouseLeave={primaryMagnet.onMouseLeave}
              className="btn-primary inline-flex items-center gap-2 opacity-0 will-change-transform"
            >
              Explore Routes
              <span className="icon-arrow inline-flex">
                <ArrowRight size={13} strokeWidth={2.2} />
              </span>
            </button>
            <button
              ref={ghostMagnet.ref}
              onMouseMove={ghostMagnet.onMouseMove}
              onMouseLeave={ghostMagnet.onMouseLeave}
              className="btn-ghost opacity-0 will-change-transform"
            >
              <span className="icon-play-wrap">
                <Play size={11} fill="currentColor" />
              </span>
              Watch Film
            </button>
          </div>

          {/* Stats — inline with golden icons */}
          <div
            ref={metaRef}
            className="flex items-center gap-7 mt-11 opacity-0 flex-wrap justify-center"
          >
            {[
              {
                Icon: Diamond,
                count: '10',
                suffix: 'K+',
                label: 'Travelers',
                anim: 'twinkle',
              },
              {
                Icon: Compass,
                count: '48',
                suffix: '',
                label: 'Routes',
                anim: 'spin',
                iconKey: 'compass',
              },
              {
                Icon: Star,
                count: '4.96',
                suffix: '',
                label: 'Rating',
                filled: true,
                anim: 'pulse',
              },
            ].map(({ Icon, count, suffix, label, filled, anim, iconKey }) => (
              <div className="flex items-center gap-3" key={label}>
                <span
                  className="gold-icon"
                  data-anim={anim}
                  data-icon={iconKey}
                  style={{ width: '34px', height: '34px' }}
                >
                  <Icon
                    size={13}
                    strokeWidth={1.6}
                    fill={filled ? 'currentColor' : 'none'}
                  />
                </span>
                <div className="flex flex-col items-start">
                  <span
                    className="font-serif text-white"
                    data-count={count}
                    data-suffix={suffix}
                    style={{
                      fontSize: '18px',
                      fontWeight: 500,
                      lineHeight: 1,
                      letterSpacing: '-0.01em',
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    0{suffix}
                  </span>
                  <span
                    className="type-eyebrow text-white/55 mt-1"
                    style={{ fontSize: '9px', letterSpacing: '0.22em' }}
                  >
                    {label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* === Left rail — section numbers === */}
      <div
        ref={leftRailRef}
        className="hidden lg:flex absolute left-6 xl:left-10 top-1/2 -translate-y-1/2 z-[6] flex-col gap-5 opacity-0"
      >
        {['01', '02', '03', '04'].map((n, i) => (
          <span
            key={n}
            className="font-serif"
            style={{
              fontSize: '15px',
              fontWeight: 400,
              color: i === 0 ? 'var(--accent-warm-bright)' : 'rgba(255, 255, 255, 0.35)',
              letterSpacing: '0.04em',
              transition: 'color 0.5s var(--ease-luxury)',
            }}
          >
            {n}
          </span>
        ))}
      </div>

      {/* === Right rail — social/utility === */}
      <div
        ref={rightRailRef}
        className="hidden lg:flex absolute right-6 xl:right-10 top-1/2 -translate-y-1/2 z-[6] flex-col gap-3.5 opacity-0"
      >
        {[
          { Icon: Instagram, label: 'Instagram', anim: 'pulse', iconKey: 'instagram' },
          { Icon: MapPin, label: 'Locations', anim: 'float', iconKey: 'pin' },
          { Icon: Send, label: 'Share', anim: undefined, iconKey: 'send' },
        ].map(({ Icon, label, anim, iconKey }) => (
          <button
            key={label}
            aria-label={label}
            className="gold-icon"
            data-anim={anim}
            data-icon={iconKey}
            style={{ width: '42px', height: '42px' }}
          >
            <Icon size={15} strokeWidth={1.6} />
          </button>
        ))}
      </div>

      {/* === Scroll indicator === */}
      <div
        ref={scrollIndicatorRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[6] flex flex-col items-center gap-3 opacity-0"
      >
        <span
          className="type-eyebrow text-white/40"
          style={{ fontSize: '9.5px' }}
        >
          Scroll
        </span>
        <div className="w-[1px] h-10 bg-white/15 relative overflow-hidden">
          <div
            className="absolute top-0 left-0 w-full"
            style={{
              height: '50%',
              background: 'linear-gradient(180deg, transparent, var(--accent-warm))',
              animation: 'scrollPulse 2.4s ease-in-out infinite',
            }}
          />
        </div>
      </div>

      {/* === Bottom edge fade === */}
      <div
        className="absolute inset-x-0 bottom-0 h-32 z-[4] pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, transparent, var(--bg-primary))',
        }}
      />
    </section>
  );
}
