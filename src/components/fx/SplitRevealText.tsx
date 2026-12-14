import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface SplitRevealTextProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'span' | 'p';
}

export function SplitRevealText({
  text,
  className = '',
  as = 'span',
}: SplitRevealTextProps) {
  const reduced = useReducedMotion();
  const words = text.split(' ');
  const Tag = motion[as];

  return (
    <AnimatePresence mode="wait">
      <Tag
        key={text}
        className={`inline-flex flex-wrap gap-x-[0.28em] ${className}`}
        initial={reduced ? false : 'hidden'}
        animate="visible"
        exit={reduced ? undefined : 'exit'}
      >
        {words.map((word, idx) => (
          <motion.span
            key={`${word}-${idx}`}
            className="inline-block"
            variants={{
              hidden: { opacity: 0, y: 14, filter: 'blur(6px)' },
              visible: {
                opacity: 1,
                y: 0,
                filter: 'blur(0px)',
                transition: {
                  duration: 0.36,
                  delay: idx * 0.045,
                  ease: [0.22, 1, 0.36, 1],
                },
              },
              exit: {
                opacity: 0,
                y: -8,
                filter: 'blur(4px)',
                transition: { duration: 0.16 },
              },
            }}
          >
            {word}
          </motion.span>
        ))}
      </Tag>
    </AnimatePresence>
  );
}
