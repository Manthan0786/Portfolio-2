import type { Variants } from "framer-motion";

const easeOut = [0.22, 1, 0.36, 1] as const;

/** Hero: coordinated load-in */
export const heroContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.08,
      staggerChildren: 0.065,
    },
  },
};

export const heroItem: Variants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.52, ease: easeOut },
  },
};

export function heroContainerFor(reduced: boolean): Variants {
  if (reduced) {
    return {
      hidden: {},
      visible: { transition: { delayChildren: 0, staggerChildren: 0 } },
    };
  }
  return heroContainer;
}

export function heroItemFor(reduced: boolean): Variants {
  if (reduced) {
    return {
      hidden: { opacity: 1, y: 0 },
      visible: { opacity: 1, y: 0, transition: { duration: 0 } },
    };
  }
  return heroItem;
}

/** Scroll-in stagger for grids / lists */
export const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.05 },
  },
};

export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.44, ease: easeOut },
  },
};

export function staggerContainerFor(reduced: boolean): Variants {
  if (reduced) {
    return {
      hidden: {},
      show: { transition: { staggerChildren: 0, delayChildren: 0 } },
    };
  }
  return staggerContainer;
}

export function staggerItemFor(reduced: boolean): Variants {
  if (reduced) {
    return {
      hidden: { opacity: 1, y: 0 },
      show: { opacity: 1, y: 0, transition: { duration: 0 } },
    };
  }
  return staggerItem;
}

/** Section title chip */
export const titleReveal: Variants = {
  hidden: { opacity: 0, scale: 0.92 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 400, damping: 24 },
  },
};

export function titleRevealFor(reduced: boolean): Variants {
  if (reduced) {
    return {
      hidden: { opacity: 1, scale: 1 },
      show: { opacity: 1, scale: 1, transition: { duration: 0 } },
    };
  }
  return titleReveal;
}
