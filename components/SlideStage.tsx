"use client";

import { AnimatePresence, motion } from "framer-motion";

interface SlideStageProps {
  imagemSrc: string;
  chaveTroca: string | number;
}

export function SlideStage({ imagemSrc, chaveTroca }: SlideStageProps) {
  return (
    <div className="relative w-full max-w-5xl px-4 md:px-8 md:max-w-7xl">
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-dark">
        <AnimatePresence mode="wait">
          <motion.img
            key={chaveTroca}
            src={imagemSrc}
            alt=""
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="h-full w-full object-contain"
          />
        </AnimatePresence>
      </div>
    </div>
  );
}
