import type { TimeOfDay } from '../../types/calendar';

interface AuroraBackgroundProps {
  timeOfDay: TimeOfDay;
}

const GRADIENT_PALETTES: Record<TimeOfDay, [string, string, string]> = {
  dawn: [
    'radial-gradient(circle, rgba(251, 146, 60, 0.24) 0%, rgba(244, 63, 94, 0.14) 38%, transparent 70%)',
    'radial-gradient(circle, rgba(217, 70, 239, 0.2) 0%, rgba(99, 102, 241, 0.12) 40%, transparent 70%)',
    'radial-gradient(circle, rgba(34, 211, 238, 0.16) 0%, rgba(56, 189, 248, 0.08) 42%, transparent 70%)',
  ],
  day: [
    'radial-gradient(circle, rgba(34, 211, 238, 0.22) 0%, rgba(14, 165, 233, 0.12) 40%, transparent 70%)',
    'radial-gradient(circle, rgba(16, 185, 129, 0.18) 0%, rgba(20, 184, 166, 0.1) 42%, transparent 70%)',
    'radial-gradient(circle, rgba(99, 102, 241, 0.16) 0%, rgba(59, 130, 246, 0.08) 42%, transparent 70%)',
  ],
  sunset: [
    'radial-gradient(circle, rgba(249, 115, 22, 0.24) 0%, rgba(244, 63, 94, 0.14) 40%, transparent 70%)',
    'radial-gradient(circle, rgba(139, 92, 246, 0.22) 0%, rgba(217, 70, 239, 0.12) 42%, transparent 70%)',
    'radial-gradient(circle, rgba(251, 191, 36, 0.16) 0%, rgba(236, 72, 153, 0.08) 42%, transparent 70%)',
  ],
  night: [
    'radial-gradient(circle, rgba(79, 70, 229, 0.26) 0%, rgba(124, 58, 237, 0.14) 40%, transparent 70%)',
    'radial-gradient(circle, rgba(6, 182, 212, 0.2) 0%, rgba(37, 99, 235, 0.11) 42%, transparent 70%)',
    'radial-gradient(circle, rgba(16, 185, 129, 0.15) 0%, rgba(20, 184, 166, 0.08) 42%, transparent 70%)',
  ],
};

export function AuroraBackground({ timeOfDay }: AuroraBackgroundProps) {
  const palette = GRADIENT_PALETTES[timeOfDay];

  return (
    <div
      aria-hidden="true"
      style={{ contain: 'strict' }}
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Subtle dot grid */}
      <div className="bg-dot-grid absolute inset-0 opacity-70 dark:opacity-60" />

      {/* Cosmic star-field layer in dark mode */}
      <div className="cosmic-stars absolute inset-0 opacity-0 dark:opacity-80" />

      {/* GPU-only radial gradient aurora orbs (no expensive filter blur) */}
      <div
        className="aurora-blob-1 absolute -top-52 -left-44 h-[720px] w-[720px] rounded-full transition-opacity duration-700"
        style={{ background: palette[0] }}
      />
      <div
        className="aurora-blob-2 absolute top-1/5 -right-48 h-[760px] w-[760px] rounded-full transition-opacity duration-700"
        style={{ background: palette[1] }}
      />
      <div
        className="aurora-blob-3 absolute -bottom-56 left-1/4 h-[680px] w-[680px] rounded-full transition-opacity duration-700"
        style={{ background: palette[2] }}
      />
    </div>
  );
}
