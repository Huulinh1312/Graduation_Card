"use client";

import React from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ContainerShipSvg } from "./MaritimeVectors";

export default function ScrollVoyageBar() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  const shipLeft = useTransform(smoothProgress, [0, 1], ["4%", "88%"]);

  return (
    <div
      className="fixed top-0 left-0 right-0 z-40 pointer-events-none select-none"
      aria-hidden="true"
    >
      <div className="relative h-8 bg-gradient-to-b from-[#0F294A]/90 via-[#0F294A]/65 to-transparent backdrop-blur-[2px]">
        {/* Sea horizon line */}
        <div className="absolute left-3 right-3 bottom-1.5 h-[2px] rounded-full bg-[#BAE6FD]/40 overflow-hidden">
          <motion.div
            style={{ scaleX: smoothProgress, transformOrigin: "left" }}
            className="h-full w-full bg-gradient-to-r from-[#38BDF8] via-[#F59E0B] to-[#EA580C]"
          />
        </div>

        {/* Sailing container ship */}
        <motion.div
          style={{ left: shipLeft }}
          className="absolute bottom-1 -translate-x-1/2"
        >
          <ContainerShipSvg className="w-12 h-5 drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]" />
        </motion.div>
      </div>
    </div>
  );
}
