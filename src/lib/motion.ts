import type { Transition, Variants } from "framer-motion"

export const MOTION_TRANSITION_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

export const MOTION_DURATIONS = {
  fast: 0.3,
  normal: 0.5,
  slow: 0.8,
} as const

export const DEFAULT_TRANSITION: Transition = {
  duration: MOTION_DURATIONS.normal,
  ease: MOTION_TRANSITION_EASE,
}

export const DEFAULT_VIEWPORT = {
  once: true,
  amount: "some" as const,
}

export const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: DEFAULT_TRANSITION,
  },
}

export const revealVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: (customDelay?: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_DURATIONS.normal,
      ease: MOTION_TRANSITION_EASE,
      delay: customDelay ?? 0,
    },
  }),
}

export const staggerGroupVariants: Variants = {
  hidden: { opacity: 0 },
  visible: (staggerDelay = 0.08) => ({
    opacity: 1,
    transition: {
      staggerChildren: staggerDelay,
      delayChildren: 0.05,
    },
  }),
}

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: DEFAULT_TRANSITION,
  },
}
