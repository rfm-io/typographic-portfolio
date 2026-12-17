import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

/** 1 = content moved forward (rolls up from below), -1 = moved back (rolls down from above). */
export type RollDirection = 1 | -1;

const ease = [0.23, 1, 0.32, 1] as const; // --portfolio-ease-out

/**
 * A one-line slot whose content rolls vertically when `rollKey` changes,
 * like an odometer. The direction follows the reader: forward rolls up,
 * back rolls down. Reduced motion swaps the roll for a short fade.
 */
export default function RollingText({ rollKey, direction, children, className = "" }: {
  rollKey: string | number;
  direction: RollDirection;
  children: ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const variants = {
    enter: (dir: RollDirection) => ({ y: reduce ? 0 : dir > 0 ? "100%" : "-100%", opacity: 0 }),
    center: { y: 0, opacity: 1 },
    exit: (dir: RollDirection) => ({ y: reduce ? 0 : dir > 0 ? "-100%" : "100%", opacity: 0 }),
  };

  return (
    // Fixed one-line height: the slot keeps its size even when empty, so the
    // surrounding row never re-aligns when content first appears.
    <span className={`relative inline-flex h-[1lh] min-w-0 items-start overflow-hidden ${className}`}>
      <AnimatePresence mode="popLayout" initial={false} custom={direction}>
        <motion.span
          key={rollKey}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: reduce ? 0.12 : 0.32, ease }}
          className="block min-w-0 truncate"
        >
          {children}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
