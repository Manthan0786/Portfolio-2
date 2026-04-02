import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

const easeOut = [0.22, 1, 0.36, 1] as const;

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Slightly bouncier finish */
  spring?: boolean;
  /** Fraction of viewport before triggering (0–1) */
  amount?: number;
};

export function Reveal({
  children,
  className = "",
  delay = 0,
  spring = false,
  amount = 0.12,
}: RevealProps) {
  const reduced = useReducedMotion() === true;

  const transition = reduced
    ? { duration: 0 }
    : spring
      ? { type: "spring" as const, stiffness: 380, damping: 28, delay }
      : { duration: 0.55, ease: easeOut, delay };

  return (
    <motion.div
      className={className}
      initial={reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: 22 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={transition}
    >
      {children}
    </motion.div>
  );
}
