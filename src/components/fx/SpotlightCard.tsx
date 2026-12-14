import { useRef, type ReactNode } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  enableTilt?: boolean;
  holographic?: boolean;
}

export function SpotlightCard({
  children,
  className = '',
  enableTilt = false,
  holographic = false,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    const glow = glowRef.current;
    if (!card || !glow) return;

    const clientX = e.clientX;
    const clientY = e.clientY;

    if (rafRef.current) return;
    rafRef.current = window.requestAnimationFrame(() => {
      const rect = card.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      glow.style.setProperty('--sx', `${x}px`);
      glow.style.setProperty('--sy', `${y}px`);

      if (enableTilt && rect.width > 0 && rect.height > 0) {
        const px = (x / rect.width - 0.5) * 2;
        const py = (y / rect.height - 0.5) * 2;
        const rotY = px * 2.2;
        const rotX = -py * 2.2;
        card.style.transform = `perspective(1200px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      }
      rafRef.current = 0;
    });
  };

  const handlePointerLeave = () => {
    if (rafRef.current) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    if (enableTilt && cardRef.current) {
      cardRef.current.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
    }
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        enableTilt
          ? {
              transition: 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
              willChange: 'transform',
            }
          : undefined
      }
      className={`glass-card group relative overflow-hidden rounded-3xl shadow-xl shadow-slate-900/5 dark:shadow-black/35 ${className}`}
    >
      {holographic && (
        <div
          aria-hidden="true"
          className="holographic-sheen pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-65"
        />
      )}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(420px circle at var(--sx, 50%) var(--sy, 50%), rgba(56, 189, 248, 0.14), transparent 65%)',
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
