import { Variants } from "framer-motion";

export const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.1,
    },
  },
};

export const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
};

export const languageBarVariants: Variants = {
  hidden: { scaleX: 0, originX: 0 },
  show: {
    scaleX: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

export const hoverCard: Variants = {
  rest: {
    y: 0,
    borderColor: "var(--surface-border)",
    boxShadow: "none",
    transition: {
      duration: 0.2,
      ease: "easeOut",
    },
  },
  hover: {
    y: -4,
    borderColor: "var(--accent-border)",
    boxShadow: "var(--accent-glow)",
    transition: {
      duration: 0.2,
      ease: "easeOut",
    },
  },
};
