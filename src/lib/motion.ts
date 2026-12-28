import type { Transition } from 'motion/react';

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export const PAGE_TRANSITION: Transition = {
  duration: 0.24,
  ease: EASE_EDITORIAL,
};

export const TAB_SPRING: Transition = {
  type: 'spring',
  stiffness: 520,
  damping: 38,
  mass: 0.8,
};

export const PANEL_TRANSITION: Transition = {
  duration: 0.16,
  ease: EASE_EDITORIAL,
};
