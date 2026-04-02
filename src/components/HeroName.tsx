import { motion, useReducedMotion } from "framer-motion";

type HeroNameProps = {
  /** Extra delay before this line’s letters (after hero chips) */
  baseDelay: number;
};

const letterSpring = {
  type: "spring" as const,
  stiffness: 420,
  damping: 24,
  mass: 0.72,
};

function AnimatedLine({
  text,
  baseDelay,
  className,
}: {
  text: string;
  baseDelay: number;
  className: string;
}) {
  const chars = [...text];

  return (
    <span
      className={`relative z-10 block w-fit max-w-full px-2 py-1 font-display text-[clamp(2.5rem,11vw,4.8rem)] uppercase tracking-tight ${className}`}
    >
      {chars.map((ch, i) => (
        <motion.span
          key={`${text}-${i}`}
          className="inline-block"
          style={{ whiteSpace: ch === " " ? "pre" : undefined }}
          initial={{ opacity: 0, x: 140, rotate: 10, filter: "blur(12px)" }}
          animate={{
            opacity: 1,
            x: 0,
            rotate: 0,
            filter: "blur(0px)",
            transition: { ...letterSpring, delay: baseDelay + i * 0.048 },
          }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

export function HeroName({ baseDelay }: HeroNameProps) {
  const reduced = useReducedMotion() === true;

  if (reduced) {
    return (
      <h1 className="m-0 flex flex-col gap-2 leading-[0.9]">
        <span className="relative w-fit max-w-full">
          <span
            className="relative z-10 block bg-ink px-2 py-1 font-display text-[clamp(2.5rem,11vw,4.8rem)] uppercase tracking-tight text-card shadow-[6px_6px_0_0_var(--color-violet-deep)]"
            style={{
              boxDecorationBreak: "clone",
              WebkitBoxDecorationBreak: "clone",
            }}
          >
            MANTHAN
          </span>
        </span>
        <span className="relative w-fit max-w-full">
          <span className="block bg-lime px-2 py-1 font-display text-[clamp(2.5rem,11vw,4.8rem)] uppercase tracking-tight text-ink [text-shadow:3px_3px_0_var(--color-ink)]">
            BHARDWAJ
          </span>
        </span>
      </h1>
    );
  }

  const line1 = "MANTHAN";
  const line2 = "BHARDWAJ";
  const gapBetweenLines = 0.14;
  const secondBase = baseDelay + line1.length * 0.048 + gapBetweenLines;

  return (
    <h1 className="m-0 flex flex-col gap-2 leading-[0.9]">
      <span className="relative w-fit max-w-full overflow-visible">
        <AnimatedLine
          text={line1}
          baseDelay={baseDelay}
          className="bg-ink text-card shadow-[6px_6px_0_0_var(--color-violet-deep)]"
        />
      </span>
      <span className="relative w-fit max-w-full overflow-visible">
        <AnimatedLine
          text={line2}
          baseDelay={secondBase}
          className="bg-lime text-ink [text-shadow:3px_3px_0_var(--color-ink)]"
        />
      </span>
    </h1>
  );
}
