import type { Variants, Transition } from "framer-motion"

// ── Reduced Motion ──
export { useReducedMotion } from "framer-motion"

// ── Transition Presets ──
export const tSpring: Transition = { type: "spring", stiffness: 260, damping: 20 }
export const tEaseOut: Transition = { duration: 0.2, ease: "easeOut" }
export const tEaseInOut: Transition = { duration: 0.25, ease: [0.16, 1, 0.3, 1] }
export const tSlow: Transition = { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
export const tLayout: Transition = { duration: 0.3, ease: "easeInOut" }
export const tPulse: Transition = { repeat: Infinity, duration: 1.5, ease: "easeInOut" }

// ── Overlay Variants ──
export const fadeInOut: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
}

export const scaleInOut: Variants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: tEaseInOut },
}

export const scaleOut: Variants = {
  hidden: { opacity: 1, scale: 1 },
  visible: { opacity: 0, scale: 0.95 },
}

// ── Side-Direction Variants ──
export const slideFromSide: Record<string, Variants> = {
  top: {
    hidden: { opacity: 0, y: -8 },
    visible: { opacity: 1, y: 0, transition: tEaseInOut },
  },
  bottom: {
    hidden: { opacity: 0, y: 8 },
    visible: { opacity: 1, y: 0, transition: tEaseInOut },
  },
  left: {
    hidden: { opacity: 0, x: -8 },
    visible: { opacity: 1, x: 0, transition: tEaseInOut },
  },
  right: {
    hidden: { opacity: 0, x: 8 },
    visible: { opacity: 1, x: 0, transition: tEaseInOut },
  },
}

// ── Gesture Variants ──
export const hoverScale = { scale: 1.02 }
export const tapScale = { scale: 0.97 }

// ── Mount Variants ──
export const fadeSlideUp: Variants = {
  hidden: { opacity: 0, y: 6 },
  visible: { opacity: 1, y: 0, transition: tEaseOut },
}

// ── Accordion ──
export const accordionContent: Variants = {
  closed: { height: 0, opacity: 0, overflow: "hidden" },
  open: { height: "auto", opacity: 1, overflow: "hidden", transition: tEaseInOut },
}

// ── Pulse (Skeleton) ──
export const pulse: Variants = {
  animate: { opacity: [0.4, 0.8, 0.4] },
}

// ── Slide From Direction (Modal positions, larger offset) ──
export const slideFromPosition: Record<string, Variants> = {
  top: {
    hidden: { opacity: 0, y: -24 },
    visible: { opacity: 1, y: 0, transition: tEaseInOut },
  },
  bottom: {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: tEaseInOut },
  },
  left: {
    hidden: { opacity: 0, x: -24 },
    visible: { opacity: 1, x: 0, transition: tEaseInOut },
  },
  right: {
    hidden: { opacity: 0, x: 24 },
    visible: { opacity: 1, x: 0, transition: tEaseInOut },
  },
}

// ── Nav Menu Content (wider slides) ──
export const slideNavFromSide: Record<string, Variants> = {
  fromStart: { hidden: { opacity: 0, x: -52 }, visible: { opacity: 1, x: 0, transition: tEaseInOut } },
  fromEnd: { hidden: { opacity: 0, x: 52 }, visible: { opacity: 1, x: 0, transition: tEaseInOut } },
  toStart: { hidden: { opacity: 1, x: 0 }, visible: { opacity: 0, x: -52 } },
  toEnd: { hidden: { opacity: 1, x: 0 }, visible: { opacity: 0, x: 52 } },
}
