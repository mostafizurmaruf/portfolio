"use client";
import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        style={{ scaleX }}
        className="fixed inset-x-0 top-0 z-[70] h-[2px] origin-left bg-gradient-to-r from-violet-600 via-violet-500 to-indigo-400"
        aria-hidden
      />
      {children}
    </MotionConfig>
  );
}
