import React, { useState } from 'react';
import { ExternalLink, Sparkles } from 'lucide-react';

export default function Watermark() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <a
      href="https://infidevs.in"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Visit infidevs.in"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="fixed bottom-6 right-6 z-[90] flex items-center gap-2 px-3.5 py-2 rounded-full transition-all duration-500 ease-out group pointer-events-auto"
      style={{
        background: isHovered
          ? 'rgba(18, 18, 24, 0.85)'
          : 'rgba(12, 12, 16, 0.55)',
        backdropFilter: 'blur(16px) saturate(180%)',
        WebkitBackdropFilter: 'blur(16px) saturate(180%)',
        border: isHovered
          ? '1px solid rgba(212, 165, 116, 0.6)'
          : '1px solid rgba(255, 255, 255, 0.12)',
        boxShadow: isHovered
          ? '0 8px 32px rgba(0, 0, 0, 0.5), 0 0 20px rgba(212, 165, 116, 0.25)'
          : '0 4px 20px rgba(0, 0, 0, 0.35)',
        transform: isHovered ? 'translateY(-2px) scale(1.03)' : 'translateY(0) scale(1)',
      }}
    >
      <span
        className="flex items-center justify-center w-4 h-4 rounded-full transition-transform duration-500"
        style={{
          color: isHovered ? 'var(--accent-warm-bright, #F3E5AB)' : 'var(--accent-warm, #D4A574)',
          transform: isHovered ? 'rotate(15deg) scale(1.1)' : 'rotate(0deg)',
        }}
      >
        <Sparkles size={13} strokeWidth={2.2} />
      </span>

      <span
        style={{
          fontFamily: 'var(--font-sans, Inter, sans-serif)',
          fontSize: '11px',
          fontWeight: 600,
          letterSpacing: '0.12em',
          textTransform: 'lowercase',
          color: isHovered ? '#FFFFFF' : 'rgba(247, 241, 232, 0.75)',
          transition: 'color 0.4s ease',
        }}
      >
        infidevs
      </span>

      <span
        className="transition-all duration-300 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5"
        style={{
          color: isHovered ? 'var(--accent-warm-bright, #F3E5AB)' : 'rgba(255, 255, 255, 0.4)',
        }}
      >
        <ExternalLink size={10} strokeWidth={2.2} />
      </span>
    </a>
  );
}
