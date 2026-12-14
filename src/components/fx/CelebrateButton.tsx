import confetti from 'canvas-confetti';
import { motion } from 'framer-motion';
import { PartyPopper } from 'lucide-react';
import type { EventCategory } from '../../types/calendar';
import { CATEGORY_META } from '../../utils/eventUtils';

interface CelebrateButtonProps {
  category: EventCategory;
  label?: string;
  compact?: boolean;
}

export function fireCategoryConfetti(
  category: EventCategory,
  origin?: { x: number; y: number }
) {
  const colors = CATEGORY_META[category].confettiColors;
  confetti({
    particleCount: 70,
    spread: 68,
    startVelocity: 36,
    scalar: 0.95,
    colors,
    origin: origin ?? { x: 0.5, y: 0.6 },
    disableForReducedMotion: true,
  });
}

export function CelebrateButton({
  category,
  label = 'Celebrate',
  compact = false,
}: CelebrateButtonProps) {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (rect.left + rect.width / 2) / window.innerWidth;
    const y = (rect.top + rect.height / 2) / window.innerHeight;
    fireCategoryConfetti(category, { x, y });
  };

  return (
    <motion.button
      type="button"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.93 }}
      onClick={handleClick}
      className={`inline-flex items-center gap-1.5 rounded-xl border border-fuchsia-500/30 bg-gradient-to-r from-fuchsia-500/15 via-violet-500/15 to-cyan-500/15 font-medium text-fuchsia-700 transition hover:border-fuchsia-400/60 hover:from-fuchsia-500/25 hover:to-cyan-500/25 dark:text-fuchsia-200 ${
        compact ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-xs'
      }`}
      title="Launch celebration confetti"
    >
      <PartyPopper className="h-3.5 w-3.5" />
      <span>{label}</span>
    </motion.button>
  );
}
