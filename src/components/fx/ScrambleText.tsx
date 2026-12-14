import { useEffect, useRef, useState } from 'react';

interface ScrambleTextProps {
  text: string;
  className?: string;
  durationMs?: number;
}

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@&%*+';

export function ScrambleText({
  text,
  className = '',
  durationMs = 460,
}: ScrambleTextProps) {
  const [displayed, setDisplayed] = useState(text);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !text) {
      setDisplayed(text);
      return;
    }

    const start = performance.now();
    const length = text.length;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const revealedCount = Math.floor(progress * length);

      let next = '';
      for (let i = 0; i < length; i++) {
        const ch = text[i];
        if (ch === ' ' || ch === '·' || ch === ',' || ch === '-') {
          next += ch;
        } else if (i < revealedCount) {
          next += ch;
        } else {
          next += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
      }

      setDisplayed(next);

      if (progress < 1) {
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        setDisplayed(text);
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [text, durationMs]);

  return <span className={className}>{displayed}</span>;
}
