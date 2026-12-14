import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { pad2 } from '../../utils/dateUtils';

interface RollingDigitProps {
  digit: string;
}

function RollingDigit({ digit }: RollingDigitProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <span className="inline-block w-[0.64em] text-center">{digit}</span>;
  }

  return (
    <span className="relative inline-flex h-[1.12em] w-[0.64em] items-center justify-center overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={digit}
          initial={{ y: '70%', opacity: 0, scale: 0.92 }}
          animate={{ y: '0%', opacity: 1, scale: 1 }}
          exit={{ y: '-70%', opacity: 0, scale: 0.92 }}
          transition={{
            duration: 0.24,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute inset-0 flex items-center justify-center"
        >
          {digit}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

interface RollingClockProps {
  hours: number;
  minutes: number;
  seconds: number;
  meridiem?: 'AM' | 'PM';
  use24Hour: boolean;
  onToggle24Hour?: () => void;
}

export function RollingClock({
  hours,
  minutes,
  seconds,
  meridiem,
  use24Hour,
  onToggle24Hour,
}: RollingClockProps) {
  const hh = pad2(hours);
  const mm = pad2(minutes);
  const ss = pad2(seconds);

  return (
    <div className="font-mono-clock inline-flex flex-wrap items-center gap-3 select-none">
      <div className="flex items-center text-4xl leading-none font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.5rem] dark:text-white">
        <RollingDigit digit={hh[0]} />
        <RollingDigit digit={hh[1]} />
        <motion.span
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
          className="mx-0.5 inline-flex items-center pb-[0.06em] text-cyan-500 dark:text-cyan-400"
        >
          :
        </motion.span>
        <RollingDigit digit={mm[0]} />
        <RollingDigit digit={mm[1]} />
        <motion.span
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
          className="mx-0.5 inline-flex items-center pb-[0.06em] text-cyan-500 dark:text-cyan-400"
        >
          :
        </motion.span>
        <span className="flex items-center text-cyan-600 dark:text-cyan-300">
          <RollingDigit digit={ss[0]} />
          <RollingDigit digit={ss[1]} />
        </span>
      </div>

      <div className="flex items-center gap-1.5">
        {!use24Hour && meridiem && (
          <span className="inline-flex h-7 items-center rounded-lg border border-cyan-500/30 bg-cyan-500/12 px-2.5 text-xs font-bold tracking-wider text-cyan-700 dark:text-cyan-300">
            {meridiem}
          </span>
        )}
        {onToggle24Hour && (
          <button
            type="button"
            onClick={onToggle24Hour}
            className="inline-flex h-7 items-center rounded-lg border border-slate-900/12 bg-white/80 px-2.5 text-xs font-semibold text-slate-600 transition hover:border-cyan-500/40 hover:text-cyan-600 dark:border-white/15 dark:bg-white/5 dark:text-slate-300 dark:hover:text-cyan-300"
          >
            {use24Hour ? '24H' : '12H'}
          </button>
        )}
      </div>
    </div>
  );
}
