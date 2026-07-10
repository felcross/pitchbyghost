#!/usr/bin/env node
// Otimiza imagens de public/capa/ para WebP, redimensionadas para tiles do bento-grid.
// Uso: node scripts/optimize-capa.mjs

import { readdir, mkdir, stat } from "node:fs/promises";
import { join, basename, extname } from "node:path";
import sharp from "sharp";

const CAPA_DIR = join(import.meta.dirname, "..", "public", "capa");
const OUTPUT_DIR = join(CAPA_DIR, "optimized");

// Tamanho alvo para tiles: 400px de largura (desktop tiles são ~25% de 1920px)
const TARGET_WIDTH = 400;

async function main() {
  await mkdir(OUTPUT_DIR, { recursive: true });

  const files = await readdir(CAPA_DIR);
  const pngFiles = files.filter((f) => extname(f).toLowerCase() === ".png");

  console.log(`Encontradas ${pngFiles.length} imagens PNG em public/capa/`);

  for (const file of pngFiles) {
    const inputPath = join(CAPA_DIR, file);
    const name = basename(file, ".png");
    const outputPath = join(OUTPUT_DIR, `${name}.webp`);

    try {
      await sharp(inputPath)
        .resize(TARGET_WIDTH, null, { withoutEnlargement: true })
        .webp({ quality: 80 })
        .toFile(outputPath);

      const metadata = await sharp(outputPath).metadata();
      const fileStats = await stat(outputPath);
      const sizeKB = Math.round(fileStats.size / 1024);
      console.log(`✓ ${name}.webp — ${metadata.width}×${metadata.height}, ${sizeKB}KB`);
    } catch (err) {
      console.error(`✗ ${file}: ${err.message}`);
    }
  }

  console.log("\nPronto! Imagens otimizadas em public/capa/optimized/");
}

main().catch(console.error);
