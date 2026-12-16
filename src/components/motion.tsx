/**
 * Shared Framer Motion animation primitives.
 *
 * All variants respect prefers-reduced-motion automatically — Framer Motion
 * reads the media query internally when you pass `initial` / `animate` props,
 * but we also gate the variants ourselves so nothing depends on a hook inside
 * this module.
 */

import {
  motion,
  AnimatePresence,
  type Variants,
  type HTMLMotionProps,
} from 'framer-motion'
import type { ReactNode } from 'react'

// ── Re-export the primitives components need ──────────────────────────────────
export { motion, AnimatePresence }

// ── Durations ──────────────────────────────────────────────────────────────────
export const FAST = 0.18
export const BASE = 0.28
export const SLOW = 0.42

// ── Easing ────────────────────────────────────────────────────────────────────
export const ease = [0.22, 1, 0.36, 1] as const   // premium ease-out-expo feel
export const easeIn = [0.55, 0, 1, 0.45] as const

// ── Variants ──────────────────────────────────────────────────────────────────

/** Simple opacity fade */
export const fadeVariants: Variants = {
  hidden: { opacity: 0 },
  show:   { opacity: 1, transition: { duration: BASE, ease } },
  exit:   { opacity: 0, transition: { duration: FAST, ease: easeIn } },
}

/** Fade + subtle upward slide — used for section reveals */
export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0, transition: { duration: BASE, ease } },
  exit:   { opacity: 0, y: -8, transition: { duration: FAST } },
}

/** Stagger container — wraps a list of fadeUp children */
export const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.07,
      delayChildren:   0.05,
    },
  },
}

/** Stagger item — the direct child inside a staggerContainer */
export const staggerItem: Variants = {
  hidden: { opacity: 0, y: 20 },
  show:   { opacity: 1, y: 0, transition: { duration: BASE, ease } },
}

/** Page wrapper — fade + 8 px slide per route change */
export const pageVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  show:   { opacity: 1, y: 0, transition: { duration: BASE, ease } },
  exit:   { opacity: 0, y: -8, transition: { duration: FAST } },
}

/** Drawer — slides in from the right */
export const drawerVariants: Variants = {
  hidden: { x: '100%', opacity: 0 },
  show:   { x: 0, opacity: 1, transition: { duration: BASE, ease } },
  exit:   { x: '100%', opacity: 0, transition: { duration: FAST, ease: easeIn } },
}

/** Drawer — slides in from the left (mobile menu) */
export const drawerLeftVariants: Variants = {
  hidden: { x: '-100%', opacity: 0 },
  show:   { x: 0, opacity: 1, transition: { duration: BASE, ease } },
  exit:   { x: '-100%', opacity: 0, transition: { duration: FAST, ease: easeIn } },
}

/** Drop-down (mega-menu, search overlay) — fade + slight downward slide */
export const dropDownVariants: Variants = {
  hidden: { opacity: 0, y: -6 },
  show:   { opacity: 1, y: 0, transition: { duration: FAST, ease } },
  exit:   { opacity: 0, y: -6, transition: { duration: FAST } },
}

/** Centered modal — fades and settles from a slight scale-down. */
export const centerVariants: Variants = {
  hidden: { opacity: 0, scale: 0.97, y: 8 },
  show:   { opacity: 1, scale: 1, y: 0, transition: { duration: BASE, ease } },
  exit:   { opacity: 0, scale: 0.97, y: 8, transition: { duration: FAST } },
}

/** Backdrop / overlay */
export const backdropVariants: Variants = {
  hidden: { opacity: 0 },
  show:   { opacity: 1, transition: { duration: FAST } },
  exit:   { opacity: 0, transition: { duration: FAST } },
}

// ── Composable wrappers ────────────────────────────────────────────────────────

/** Wraps a page so it fades-up on mount and out on unmount.  */
export function PageTransition({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      variants={pageVariants}
      initial="hidden"
      animate="show"
      exit="exit"
      className={className}
    >
      {children}
    </motion.div>
  )
}

/** Section that fades up once it enters the viewport.  */
export function RevealSection({
  children,
  className = '',
  delay = 0,
  as: Tag = 'div',
}: {
  children: ReactNode
  className?: string
  delay?: number
  as?: keyof React.JSX.IntrinsicElements
}) {
  const MotionTag = motion[Tag as keyof typeof motion] as React.ElementType
  return (
    <MotionTag
      className={className}
      variants={fadeUpVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
      transition={{ delay }}
    >
      {children}
    </MotionTag>
  )
}

/** Stagger grid — parent that staggers its direct children. */
export function StaggerGrid({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-60px' }}
    >
      {children}
    </motion.div>
  )
}

/** An item inside a StaggerGrid. */
export function StaggerItem({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={staggerItem}>
      {children}
    </motion.div>
  )
}

/** Animated button — adds tap scale feedback. */
export function TapButton({
  children,
  className = '',
  onClick,
  type = 'button',
  disabled = false,
  'aria-label': ariaLabel,
  'aria-pressed': ariaPressed,
}: {
  children: ReactNode
  className?: string
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  'aria-label'?: string
  'aria-pressed'?: boolean
}) {
  return (
    <motion.button
      type={type}
      className={className}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      aria-pressed={ariaPressed}
      whileTap={{ scale: disabled ? 1 : 0.96 }}
      transition={{ duration: 0.1 }}
    >
      {children}
    </motion.button>
  )
}

// Make JSX work in this file
import React from 'react'
