"use client";

import { motion } from "framer-motion";
import BentoGrid from "./BentoGrid";

interface TitleScreenProps {
  titulo: string;
  subtitulo?: string;
  aoComecar: () => void;
}

export function TitleScreen({ titulo, subtitulo, aoComecar }: TitleScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="relative h-full w-full overflow-hidden"
    >
      {/* Bento-grid background */}
      <div className="absolute inset-0 z-0">
        <BentoGrid />
      </div>

      {/* Scrim for text legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-10"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.5) 100%)",
        }}
      />

      {/* Content */}
      <div className="relative z-20 flex h-full w-full flex-col items-center justify-center gap-10 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-4"
        >
          <h1
            className="font-display text-4xl font-black tracking-tight sm:text-5xl"
            style={{
              color: "rgba(255, 255, 255, 0.35)",
              textShadow:
                "0 0 20px rgba(0, 0, 0, 0.8), 0 0 40px rgba(0, 0, 0, 0.5), 0 2px 4px rgba(0, 0, 0, 0.9)",
            }}
          >
            {titulo}
          </h1>
          {subtitulo && (
            <p className="font-body text-sm font-medium tracking-[0.2em] text-white/70 uppercase">
              {subtitulo}
            </p>
          )}
        </motion.div>

        <motion.button
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          onClick={aoComecar}
          className="bg-accent px-10 py-4 font-body text-sm font-medium uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-dark"
          style={{
            marginBottom: "env(safe-area-inset-bottom, 0px)",
          }}
        >
          Começar
        </motion.button>
      </div>
    </motion.div>
  );
}
