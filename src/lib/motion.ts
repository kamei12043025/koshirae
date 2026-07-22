export const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

export const easeOutSoft = [0.25, 0.1, 0.25, 1] as const;
