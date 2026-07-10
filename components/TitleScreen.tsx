"use client";

import { motion } from "framer-motion";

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
      className="flex h-full w-full flex-col items-center justify-center gap-10 px-6 text-center bg-cream"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="space-y-4"
      >
        <h1 className="font-display text-4xl font-black tracking-tight text-dark sm:text-5xl">
          {titulo}
        </h1>
        {subtitulo && (
          <p className="font-body text-sm font-medium tracking-[0.2em] text-muted uppercase">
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
    </motion.div>
  );
}
