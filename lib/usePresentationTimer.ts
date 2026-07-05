import { useCallback, useEffect, useRef, useState } from "react";
import type { Slide } from "./types";

interface UsePresentationTimerResult {
  indiceAtual: number;
  slideAtual: Slide | null;
  progresso: number; // 0 a 1, dentro do slide atual
  pausado: boolean;
  acabou: boolean;
  pausar: () => void;
  retomar: () => void;
  proximo: () => void;
  anterior: () => void;
  reiniciar: () => void;
}

const PASSO_MS = 100;

export function usePresentationTimer(slides: Slide[]): UsePresentationTimerResult {
  const [indiceAtual, setIndiceAtual] = useState(0);
  const [decorridoMs, setDecorridoMs] = useState(0);
  const [pausado, setPausado] = useState(false);
  const [acabou, setAcabou] = useState(false);

  const intervaloRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const slideAtual = slides[indiceAtual] ?? null;

  const limparIntervalo = useCallback(() => {
    if (intervaloRef.current) {
      clearInterval(intervaloRef.current);
      intervaloRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (pausado || acabou || !slideAtual) {
      limparIntervalo();
      return;
    }

    intervaloRef.current = setInterval(() => {
      setDecorridoMs((atual) => {
        const duracaoMs = slideAtual.duracao * 1000;
        if (atual + PASSO_MS >= duracaoMs) {
          // hora de avançar de slide
          setIndiceAtual((i) => {
            const proximoIndice = i + 1;
            if (proximoIndice >= slides.length) {
              setAcabou(true);
              return i;
            }
            return proximoIndice;
          });
          return 0;
        }
        return atual + PASSO_MS;
      });
    }, PASSO_MS);

    return limparIntervalo;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pausado, acabou, indiceAtual, slideAtual, slides.length]);

  const pausar = useCallback(() => setPausado(true), []);
  const retomar = useCallback(() => setPausado(false), []);

  const proximo = useCallback(() => {
    setDecorridoMs(0);
    setIndiceAtual((i) => Math.min(i + 1, slides.length - 1));
  }, [slides.length]);

  const anterior = useCallback(() => {
    setDecorridoMs(0);
    setIndiceAtual((i) => Math.max(i - 1, 0));
  }, []);

  const reiniciar = useCallback(() => {
    setDecorridoMs(0);
    setIndiceAtual(0);
    setAcabou(false);
    setPausado(false);
  }, []);

  const progresso = slideAtual ? decorridoMs / (slideAtual.duracao * 1000) : 0;

  return {
    indiceAtual,
    slideAtual,
    progresso,
    pausado,
    acabou,
    pausar,
    retomar,
    proximo,
    anterior,
    reiniciar,
  };
}
