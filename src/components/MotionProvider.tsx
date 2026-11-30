"use client";
import { MotionConfig, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { ReactLenis } from 'lenis/react';
import 'lenis/dist/lenis.css';

export function MotionProvider({ children }: { children: React.ReactNode }) {
  // Respect the OS "reduce motion" setting: skip inertia scrolling entirely
  // and fall back to native scroll (see globals.css for the anchor offset).
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
      {/* Smooth, inertia-based wheel scrolling. Uses native scroll under the hood,
          so sticky elements and framer-motion's useScroll keep working. */}
      {!prefersReducedMotion && (
        <ReactLenis
          root
          options={{
            lerp: 0.09,
            wheelMultiplier: 1,
            smoothWheel: true,
            anchors: { offset: -80 },
            stopInertiaOnNavigate: true,
          }}
        />
      )}
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-violet-600 via-violet-500 to-indigo-400"
        aria-hidden
      />
      {children}
    </MotionConfig>
  );
}
