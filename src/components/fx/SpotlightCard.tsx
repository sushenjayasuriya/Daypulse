import { useRef, type ReactNode } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

export function SpotlightCard({ children, className = '' }: SpotlightCardProps) {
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
      glow.style.setProperty('--sx', `${clientX - rect.left}px`);
      glow.style.setProperty('--sy', `${clientY - rect.top}px`);
      rafRef.current = 0;
    });
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      className={`glass-card group relative overflow-hidden rounded-3xl shadow-xl shadow-slate-900/5 dark:shadow-black/35 ${className}`}
    >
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
