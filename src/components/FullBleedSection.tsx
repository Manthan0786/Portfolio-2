import type { ReactNode } from "react";

const bleedOut =
  "w-[100vw] max-w-[100vw]" as const;

type FullBleedSectionProps = {
  id?: string;
  /** Background + vertical padding for the entire band (title + content) */
  className: string;
  children: ReactNode;
  /** Bottom rule between sections */
  borderBottom?: boolean;
};

/**
 * Breaks out of the page column so background paints edge-to-edge for the whole section.
 */
export function FullBleedSection({
  id,
  className,
  children,
  borderBottom = true,
}: FullBleedSectionProps) {
  return (
    <section
      id={id}
      className={borderBottom ? "border-b-[3px] border-ink" : undefined}
    >
      <div
        className={`${bleedOut} ${className}`}
        style={{ marginLeft: "calc(50% - 50vw)" }}
      >
        <div className="mx-auto max-w-[1100px] px-4 md:px-7">{children}</div>
      </div>
    </section>
  );
}
