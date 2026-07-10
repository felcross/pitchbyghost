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

  // Preload da próxima imagem para evitar flash na troca de slide
  useEffect(() => {
    if (estado !== "apresentando") return;

    const proximoIndice = indiceAtual + 1;
    if (proximoIndice < deck.slides.length) {
      const img = new Image();
      img.src = deck.slides[proximoIndice].imagem;
    }
  }, [estado, indiceAtual, deck.slides]);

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
    <div className="relative h-dvh w-full overflow-hidden">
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
          <>
            <SlideStage
              imagemSrc={slideAtual.imagem}
              chaveTroca={indiceAtual}
              alt={`${deck.titulo} — slide ${indiceAtual + 1}`}
            />

            {/* Scrim superior para legibilidade de texto */}
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-x-0 top-0 z-10 h-32"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, transparent 100%)",
              }}
            />

            {/* Scrim inferior para legibilidade de controles */}
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-x-0 bottom-0 z-10 h-24"
              style={{
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.3) 0%, transparent 100%)",
              }}
            />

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
                style={{
                  paddingBottom: "env(safe-area-inset-bottom, 0px)",
                }}
              >
                <button
                  onClick={reiniciarTudo}
                  className="border border-white/30 px-8 py-3 font-body text-sm font-medium uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-white"
                >
                  Apresentar novamente
                </button>
                <button
                  onClick={() => setEstado("titulo")}
                  className="font-body text-xs font-medium uppercase tracking-[0.2em] text-white/40 transition-colors duration-300 hover:text-accent"
                >
                  Encerrar
                </button>
              </motion.div>
            )}
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
