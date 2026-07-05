"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TitleScreen } from "./TitleScreen";
import { SlideStage } from "./SlideStage";
import { PauseButton } from "./Controls";
import { usePresentationTimer } from "@/lib/usePresentationTimer";
import type { Deck } from "@/lib/types";

type Estado = "titulo" | "apresentando";

interface PresentationWizardProps {
  deck: Deck;
}

const TEMPO_OCIOSO_MS = 2500;

export function PresentationWizard({ deck }: PresentationWizardProps) {
  const [estado, setEstado] = useState<Estado>("titulo");
  const [controlesVisiveis, setControlesVisiveis] = useState(true);
  const audioRef = useRef<HTMLAudioElement>(null);
  const ociosoTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const {
    indiceAtual,
    slideAtual,
    pausado,
    acabou,
    pausar,
    retomar,
    reiniciar,
  } = usePresentationTimer(deck.slides);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || estado !== "apresentando") return;
    if (pausado || acabou) {
      audio.pause();
    } else {
      audio.currentTime = 0;
      audio.play().catch(() => {});
    }
  }, [pausado, acabou, estado]);

  useEffect(() => {
    if (estado !== "apresentando") return;

    const aoTeclar = (e: KeyboardEvent) => {
      if (e.code === "Space") {
        e.preventDefault();
        pausado ? retomar() : pausar();
      }
    };

    window.addEventListener("keydown", aoTeclar);
    return () => window.removeEventListener("keydown", aoTeclar);
  }, [estado, pausado, pausar, retomar]);

  useEffect(() => {
    if (estado !== "apresentando") return;

    const mostrarEAgendarSumico = () => {
      setControlesVisiveis(true);
      if (ociosoTimeoutRef.current) clearTimeout(ociosoTimeoutRef.current);
      ociosoTimeoutRef.current = setTimeout(
        () => setControlesVisiveis(false),
        TEMPO_OCIOSO_MS
      );
    };

    mostrarEAgendarSumico();
    window.addEventListener("mousemove", mostrarEAgendarSumico);
    return () => {
      window.removeEventListener("mousemove", mostrarEAgendarSumico);
      if (ociosoTimeoutRef.current) clearTimeout(ociosoTimeoutRef.current);
    };
  }, [estado]);

  const comecar = () => {
    setEstado("apresentando");
  };

  const reiniciarTudo = () => {
    reiniciar();
    const audio = audioRef.current;
    if (audio) {
      audio.currentTime = 0;
      audio.play().catch(() => {});
    }
  };

  return (
    <div className={`relative h-dvh w-full overflow-hidden ${estado === "titulo" ? "bg-cream" : "bg-cream"}`}>
      <audio ref={audioRef} src={deck.musica} loop preload="auto" />

      <AnimatePresence mode="wait">
        {estado === "titulo" && (
          <TitleScreen
            key="titulo"
            titulo={deck.titulo}
            subtitulo={deck.subtitulo}
            aoComecar={comecar}
          />
        )}

        {estado === "apresentando" && slideAtual && (
          <motion.div
            key="apresentando"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex h-full w-full items-center justify-center px-4 md:px-8"
          >
            <SlideStage imagemSrc={slideAtual.imagem} chaveTroca={indiceAtual} />

            {!acabou && (
              <PauseButton
                visivel={controlesVisiveis}
                pausado={pausado}
                onPausar={pausar}
                onRetomar={retomar}
              />
            )}

            {acabou && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="fixed bottom-20 left-1/2 z-50 flex -translate-x-1/2 flex-col items-center gap-4 md:bottom-10"
              >
                <button
                  onClick={reiniciarTudo}
                  className="border border-dark/30 px-8 py-3 font-body text-sm font-medium uppercase tracking-[0.2em] text-dark transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-white md:border-white/30 md:text-white"
                >
                  Apresentar novamente
                </button>
                <button
                  onClick={() => setEstado("titulo")}
                  className="font-body text-xs font-medium uppercase tracking-[0.2em] text-dark/50 transition-colors duration-300 hover:text-accent md:text-white/40"
                >
                  Encerrar
                </button>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
