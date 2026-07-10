"use client";

import { memo } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

interface SlideStageProps {
  imagemSrc: string;
  chaveTroca: string | number;
  alt?: string;
}

export const SlideStage = memo(function SlideStage({
  imagemSrc,
  chaveTroca,
  alt,
}: SlideStageProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatePresence mode="wait">
      <motion.img
        key={chaveTroca}
        src={imagemSrc}
        alt={alt ?? ""}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{
          duration: prefersReducedMotion ? 0.01 : 0.6,
          ease: "easeOut",
        }}
        className="fixed inset-0 z-0 h-full w-full object-cover"
      />
    </AnimatePresence>
  );
});
