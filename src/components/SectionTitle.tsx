import { motion, useReducedMotion } from "framer-motion";
import { titleRevealFor } from "../motion/variants";

export type SectionTitleAccent =
  | "accent"
  | "lime"
  | "pink"
  | "sky"
  | "violet"
  | "amber"
  | "mint";

type SectionTitleProps = {
  id?: string;
  children: string;
  accent?: SectionTitleAccent;
};

/** Per-section title chip color (distinct from section bleed gradient) */
const titlePanel: Record<SectionTitleAccent, string> = {
  accent: "bg-accent text-white",
  lime: "bg-lime text-ink",
  pink: "bg-pink text-ink",
  sky: "bg-sky text-ink",
  violet: "bg-violet text-ink",
  amber: "bg-amber text-ink",
  mint: "bg-mint text-ink",
};

/** Unique tilt per section (maps to the accent used in App for each block) */
const titleTilt: Record<SectionTitleAccent, string> = {
  pink: "rotate-[2.4deg]",
  lime: "-rotate-[3.1deg]",
  violet: "rotate-[1.1deg]",
  sky: "-rotate-[2deg]",
  amber: "rotate-[3deg]",
  mint: "-rotate-[1.6deg]",
  accent: "-rotate-[2.7deg]",
};

export function SectionTitle({
  id,
  children,
  accent = "accent",
}: SectionTitleProps) {
  const reduced = useReducedMotion() === true;
  const displayTitle = children.replace(/_/g, " ");

  return (
    <div className="mb-8 md:mb-10">
      <motion.h2
        id={id}
        className="m-0 w-fit max-w-full font-display text-[clamp(1.55rem,4.2vw,2.35rem)] uppercase leading-[1.02] tracking-tight"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.35, margin: "0px 0px -40px 0px" }}
        variants={titleRevealFor(reduced)}
      >
        <span
          className={`inline-flex max-w-full origin-left items-center border-[3px] border-ink px-3 py-2 shadow-[5px_5px_0_0_var(--color-ink)] sm:py-2.5 ${titleTilt[accent]} ${titlePanel[accent]}`}
        >
          {displayTitle}
        </span>
      </motion.h2>
    </div>
  );
}
