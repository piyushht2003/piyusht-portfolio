"use client";

import { motion, useScroll, useSpring } from "motion/react";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 50,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 right-0 left-0 z-[9999] h-[2.5px] origin-left"
      style={{
        scaleX,
        background:
          "linear-gradient(90deg, #292D22 0%, #77834B 60%, #E2E3D6 100%)",
      }}
    />
  );
}
