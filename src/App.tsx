import { useEffect, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router';
import { useLenis } from './hooks/useLenis';
import Navigation from './sections/Navigation';
import CustomCursor from './sections/CustomCursor';
import Home from './pages/Home';
import Pricing from './pages/Pricing';

import Watermark from './components/Watermark';

function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onComplete();
    }, 1100);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center"
      style={{ background: 'var(--bg-deeper)' }}
    >
      <div
        className="orb orb-warm"
        style={{
          width: '50vw',
          height: '50vw',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          opacity: 0.25,
        }}
      />

      <div className="relative flex flex-col items-center gap-6">
        <div
          className="font-serif text-white"
          style={{
            fontSize: 'clamp(36px, 5vw, 64px)',
            fontWeight: 300,
            letterSpacing: '-0.025em',
            animation: 'ambientPulse 1.6s ease-in-out infinite',
          }}
        >
          Aetheria
        </div>
        <div
          className="relative"
          style={{
            width: '160px',
            height: '1px',
            background: 'rgba(255, 255, 255, 0.08)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(90deg, transparent, var(--accent-warm), transparent)',
              animation: 'shimmer 1.4s ease-in-out infinite',
              backgroundSize: '200% 100%',
            }}
          />
        </div>
      </div>
    </div>
  );
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);
  useLenis();

  const handleLoadComplete = () => {
    setFadeOut(true);
    setTimeout(() => setLoading(false), 900);
  };

  return (
    <div className="relative" style={{ cursor: 'none' }}>
      <style>{`
        @media (hover: hover) {
          a, button, [role="button"], input, textarea, select {
            cursor: none !important;
          }
        }
      `}</style>

      {loading && (
        <div
          style={{
            opacity: fadeOut ? 0 : 1,
            transition: 'opacity 0.9s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <LoadingScreen onComplete={handleLoadComplete} />
        </div>
      )}

      <ScrollToTop />
      <CustomCursor />
      <Navigation />
      <Watermark />
      <main className="relative">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pricing" element={<Pricing />} />
        </Routes>
      </main>
    </div>
  );
}
