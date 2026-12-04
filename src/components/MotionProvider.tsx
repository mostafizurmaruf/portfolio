"use client";
import { MotionConfig, useReducedMotion } from 'framer-motion';
import { ReactLenis } from 'lenis/react';
import 'lenis/dist/lenis.css';

export function MotionProvider({ children }: { children: React.ReactNode }) {
  // Respect the OS "reduce motion" setting: skip inertia scrolling entirely
  // and fall back to native scroll (see globals.css for the anchor offset).
  const prefersReducedMotion = useReducedMotion();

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
      {children}
    </MotionConfig>
  );
}
