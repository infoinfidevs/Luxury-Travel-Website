import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const scenes = [
  {
    image: '/images/diptych-1a.jpg',
    label: 'Alpine Light',
    title: 'Sunrise on the high passes.',
    location: 'The Bernina · Switzerland',
  },
  {
    image: '/images/diptych-2b.jpg',
    label: 'The Coast',
    title: 'Cliffs the colour of dusk.',
    location: 'Cinque Terre · Italy',
  },
  {
    image: '/images/diptych-3a.jpg',
    label: 'Quiet Forests',
    title: 'Where the air smells of pine.',
    location: 'Black Forest · Germany',
  },
  {
    image: '/images/diptych-4a.jpg',
    label: 'Last Stop',
    title: 'A new beginning, every time.',
    location: 'The North · Norway',
  },
];

export default function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const captionsRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const eyebrowRef = useRef<HTMLSpanElement>(null);
  const overheadHeadlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const strip = stripRef.current;
    const captions = captionsRef.current;
    if (!section || !viewport || !strip || !captions) return;

    const ctx = gsap.context(() => {
      const captionEls = Array.from(
        captions.querySelectorAll<HTMLElement>('.scene-caption')
      );
      const sceneEls = Array.from(
        strip.querySelectorAll<HTMLElement>('.scene-frame')
      );
      const sceneImgs = Array.from(
        strip.querySelectorAll<HTMLImageElement>('.scene-image')
      );

      // Initial state
      gsap.set(captionEls, { autoAlpha: 0, y: 24 });
      if (captionEls[0]) gsap.set(captionEls[0], { autoAlpha: 1, y: 0 });

      // Slow zoom on the first frame's image
      sceneImgs.forEach((img, i) =>
        gsap.set(img, { scale: i === 0 ? 1.04 : 1.12 })
      );

      // Strip translation: shift x by -((scenes.length - 1) / scenes.length * 100)% of strip width
      const stripPercent = ((scenes.length - 1) / scenes.length) * 100;

      // Header eyebrow + headline reveal once on enter
      gsap.fromTo(
        eyebrowRef.current,
        { y: 18, opacity: 0 },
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
      if (overheadHeadlineRef.current) {
        const lines =
          overheadHeadlineRef.current.querySelectorAll('.line-mask span');
        gsap.fromTo(
          lines,
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.4,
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

      // Main pinned timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
          pin: viewport,
          onUpdate: (self) => {
            const p = self.progress;
            const idx = Math.min(
              Math.floor(p * scenes.length),
              scenes.length - 1
            );
            if (counterRef.current) {
              counterRef.current.textContent = String(idx + 1).padStart(2, '0');
            }
            if (progressBarRef.current) {
              progressBarRef.current.style.width = `${p * 100}%`;
            }
          },
        },
      });

      // Animate the strip horizontally across the entire scrub
      tl.to(strip, { xPercent: -stripPercent, ease: 'none' }, 0);

      // For each scene transition, swap the active scene's image scale + caption
      scenes.forEach((_, i) => {
        if (i === 0) return;
        const t = i / scenes.length; // start of scene i
        const tEnd = (i + 0.5) / scenes.length;

        // Caption swap
        tl.to(
          captionEls[i - 1],
          { autoAlpha: 0, y: -24, duration: 0.08, ease: 'power2.in' },
          t - 0.04
        );
        tl.to(
          captionEls[i],
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.12,
            ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
          },
          t
        );

        // Slow zoom: settle the new active image to scale 1.04, push old away to 1.12
        tl.to(
          sceneImgs[i - 1],
          { scale: 1.12, duration: 0.18, ease: 'power1.inOut' },
          t - 0.05
        );
        tl.to(
          sceneImgs[i],
          { scale: 1.04, duration: 0.4, ease: 'power1.out' },
          t
        );
        // mark unused
        void tEnd;
      });

      // Vertical drift on each scene's image as it passes through the viewport (subtle parallax)
      sceneEls.forEach((sceneEl, i) => {
        const img = sceneImgs[i];
        if (!img) return;
        gsap.to(img, {
          yPercent: -8,
          ease: 'none',
          scrollTrigger: {
            trigger: sceneEl,
            containerAnimation: tl,
            start: 'left right',
            end: 'right left',
            scrub: true,
          },
        });
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative"
      style={{ height: `${scenes.length * 100}vh`, background: '#06060A' }}
    >
      {/* Sticky viewport */}
      <div
        ref={viewportRef}
        className="relative w-full overflow-hidden"
        style={{ height: '100vh' }}
      >
        {/* === Header (eyebrow + persistent headline) === */}
        <div
          className="absolute inset-x-0 top-0 z-20 flex flex-col items-center text-center pointer-events-none"
          style={{
            padding: 'clamp(96px, 14vh, 150px) clamp(20px, 5vw, 60px) 0',
          }}
        >
          <span
            ref={eyebrowRef}
            className="opacity-0"
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '0.4em',
              textTransform: 'uppercase',
              color: 'var(--accent-warm-bright)',
              textShadow: '0 1px 12px rgba(0, 0, 0, 0.6)',
            }}
          >
            Moments · in motion
          </span>
          <h2
            ref={overheadHeadlineRef}
            className="font-serif text-white mt-5"
            style={{
              fontSize: 'clamp(36px, 5vw, 76px)',
              fontWeight: 400,
              letterSpacing: '-0.02em',
              lineHeight: 1.04,
              maxWidth: '14ch',
              textShadow: '0 4px 24px rgba(0, 0, 0, 0.55)',
            }}
          >
            <span className="line-mask block overflow-hidden">
              <span className="block">Every window</span>
            </span>
            <span className="line-mask block overflow-hidden">
              <span
                className="block type-italic"
                style={{ color: 'var(--accent-warm-bright)' }}
              >
                a frame.
              </span>
            </span>
          </h2>
        </div>

        {/* === Top-right scene counter === */}
        <div
          className="absolute z-20 flex items-baseline gap-2 pointer-events-none"
          style={{
            top: 'clamp(28px, 4vh, 48px)',
            right: 'clamp(20px, 5vw, 60px)',
          }}
        >
          <span
            ref={counterRef}
            className="font-serif"
            style={{
              fontSize: 'clamp(28px, 3vw, 40px)',
              fontWeight: 500,
              color: 'var(--accent-warm-bright)',
              lineHeight: 1,
              letterSpacing: '-0.02em',
            }}
          >
            01
          </span>
          <span
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '11px',
              fontWeight: 500,
              letterSpacing: '0.18em',
              color: 'rgba(255, 255, 255, 0.45)',
              textTransform: 'uppercase',
            }}
          >
            / {String(scenes.length).padStart(2, '0')}
          </span>
        </div>

        {/* === Top-left scroll affordance === */}
        <div
          className="absolute z-20 hidden md:flex items-center gap-3 pointer-events-none"
          style={{
            top: 'clamp(28px, 4vh, 48px)',
            left: 'clamp(20px, 5vw, 60px)',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '10px',
              fontWeight: 500,
              letterSpacing: '0.32em',
              color: 'rgba(255, 255, 255, 0.5)',
              textTransform: 'uppercase',
            }}
          >
            Scroll
          </span>
          <span
            style={{
              width: '60px',
              height: '1px',
              background:
                'linear-gradient(90deg, rgba(255, 255, 255, 0.3), transparent)',
            }}
          />
        </div>

        {/* === Filmstrip === */}
        <div
          ref={stripRef}
          className="flex h-full will-change-transform"
          style={{
            width: `${scenes.length * 100}vw`,
          }}
        >
          {scenes.map((scene, i) => (
            <div
              key={i}
              className="scene-frame relative shrink-0 overflow-hidden"
              style={{ width: '100vw', height: '100%' }}
            >
              <img
                src={scene.image}
                alt={scene.title}
                className="scene-image absolute inset-0 w-full h-full object-cover"
                style={{ transform: 'scale(1.12)', willChange: 'transform' }}
                loading={i === 0 ? 'eager' : 'lazy'}
              />

              {/* Cinematic overlay */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(6, 6, 10, 0.65) 0%, rgba(6, 6, 10, 0.15) 35%, rgba(6, 6, 10, 0.4) 65%, rgba(6, 6, 10, 0.95) 100%)',
                }}
              />
              {/* Side feathering between scenes */}
              {i < scenes.length - 1 && (
                <div
                  className="absolute inset-y-0 right-0 pointer-events-none"
                  style={{
                    width: '15vw',
                    background:
                      'linear-gradient(90deg, transparent, rgba(6, 6, 10, 0.5))',
                  }}
                />
              )}
              {/* Vignette */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(140% 100% at 50% 50%, transparent 50%, rgba(0, 0, 0, 0.55) 100%)',
                }}
              />
            </div>
          ))}
        </div>

        {/* === Persistent caption stack === */}
        <div
          ref={captionsRef}
          className="absolute inset-x-0 z-20 flex justify-center pointer-events-none"
          style={{
            bottom: 'clamp(110px, 16vh, 160px)',
            padding: '0 clamp(20px, 5vw, 60px)',
          }}
        >
          <div
            className="relative w-full text-center"
            style={{ maxWidth: '720px', minHeight: 'clamp(140px, 18vh, 180px)' }}
          >
            {scenes.map((scene, i) => (
              <div
                key={i}
                className="scene-caption absolute inset-x-0"
                style={{ willChange: 'opacity, transform' }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '11px',
                    fontWeight: 600,
                    letterSpacing: '0.32em',
                    color: 'var(--accent-warm-bright)',
                    textTransform: 'uppercase',
                    textShadow: '0 1px 12px rgba(0, 0, 0, 0.55)',
                  }}
                >
                  {scene.label}
                </span>
                <h3
                  className="font-serif text-white mt-4"
                  style={{
                    fontSize: 'clamp(22px, 2.6vw, 38px)',
                    fontWeight: 400,
                    lineHeight: 1.15,
                    letterSpacing: '-0.015em',
                    textShadow: '0 2px 18px rgba(0, 0, 0, 0.6)',
                  }}
                >
                  <span className="type-italic">{scene.title}</span>
                </h3>
                <p
                  className="mt-4"
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '11px',
                    fontWeight: 500,
                    letterSpacing: '0.22em',
                    color: 'rgba(255, 255, 255, 0.55)',
                    textTransform: 'uppercase',
                    textShadow: '0 1px 10px rgba(0, 0, 0, 0.5)',
                  }}
                >
                  {scene.location}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* === Bottom progress bar === */}
        <div
          className="absolute z-20 flex items-center gap-3 pointer-events-none"
          style={{
            bottom: 'clamp(40px, 6vh, 70px)',
            left: '50%',
            transform: 'translateX(-50%)',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '10px',
              fontWeight: 500,
              letterSpacing: '0.28em',
              color: 'rgba(255, 255, 255, 0.4)',
              textTransform: 'uppercase',
            }}
          >
            Journey
          </span>
          <div
            style={{
              width: 'clamp(140px, 22vw, 240px)',
              height: '1px',
              background: 'rgba(255, 255, 255, 0.12)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              ref={progressBarRef}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                height: '100%',
                width: '0%',
                background:
                  'linear-gradient(90deg, var(--accent-warm-bright), #BC8A53)',
                boxShadow: '0 0 12px rgba(232, 194, 154, 0.7)',
                transition: 'width 0.05s linear',
              }}
            />
          </div>
        </div>

        {/* === Edge gradients to fade strip into next/prev sections === */}
        <div
          className="absolute inset-x-0 top-0 h-32 z-10 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(11, 11, 14, 0.7), transparent)',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-32 z-10 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, transparent, rgba(11, 11, 14, 0.95))',
          }}
        />
      </div>
    </section>
  );
}
