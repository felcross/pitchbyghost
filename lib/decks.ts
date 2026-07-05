import fs from "node:fs";
import path from "node:path";
import type { Deck } from "./types";

const DECKS_DIR = path.join(process.cwd(), "content", "decks");

/**
 * Lê todos os arquivos JSON em content/decks/ e retorna a lista de decks.
 * Roda só em build time (static export) — nunca no cliente.
 */
export function getAllDecks(): Deck[] {
  if (!fs.existsSync(DECKS_DIR)) return [];

  return fs
    .readdirSync(DECKS_DIR)
    .filter((arquivo) => arquivo.endsWith(".json"))
    .map((arquivo) => {
      const conteudo = fs.readFileSync(path.join(DECKS_DIR, arquivo), "utf-8");
      const slug = arquivo.replace(/\.json$/, "");
      return { ...JSON.parse(conteudo), slug } as Deck;
    });
}

export function getDeckBySlug(slug: string): Deck | null {
  const caminho = path.join(DECKS_DIR, `${slug}.json`);
  if (!fs.existsSync(caminho)) return null;
  const conteudo = fs.readFileSync(caminho, "utf-8");
  return { ...JSON.parse(conteudo), slug } as Deck;
}
