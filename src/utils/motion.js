export const EDITORIAL_EASE = [0.16, 1, 0.3, 1];

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.18,
};

export const fadeUpVariant = {
  hidden: { opacity: 0, y: 22 },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay,
      ease: EDITORIAL_EASE,
    },
  }),
};

export const imageRevealVariant = {
  hidden: { opacity: 0, scale: 1.06 },
  visible: (delay = 0) => ({
    opacity: 1,
    scale: 1,
    transition: {
      duration: 0.85,
      delay,
      ease: EDITORIAL_EASE,
    },
  }),
};
