"use client";

import Image from "next/image";

const bentoImages = [
  { id: "Captura de tela 2026-07-10 134816", alt: "Fashion editorial collage" },
  { id: "Captura de tela 2026-07-10 134905", alt: "Carnival photo grid" },
  { id: "Captura de tela 2026-07-10 134944", alt: "Mercedes-Benz banner" },
  { id: "Captura de tela 2026-07-10 135014", alt: "Film strip DJ" },
  { id: "Captura de tela 2026-07-10 135052", alt: "Boarding passes" },
  { id: "Captura de tela 2026-07-10 135130", alt: "Mercedes-Benz details" },
  { id: "Captura de tela 2026-07-10 135320", alt: "Music chart promo" },
];

// Bento Grid layout: CSS Grid with explicit spans
// Desktop: 4 columns, some cells span 2col
// Mobile: 2 columns, simpler layout
const gridSpans = [
  { col: "span 2", row: "span 1" },   // 0: wide
  { col: "span 1", row: "span 1" },   // 1
  { col: "span 1", row: "span 1" },   // 2
  { col: "span 1", row: "span 1" },   // 3
  { col: "span 1", row: "span 1" },   // 4
  { col: "span 2", row: "span 1" },   // 5: wide
  { col: "span 2", row: "span 1" },   // 6: wide
];

export default function BentoGrid() {
  return (
    <>
      {/* Desktop grid */}
      <div
        className="hidden md:grid gap-[3px]"
        style={{
          gridTemplateColumns: "repeat(4, 1fr)",
          gridAutoRows: "200px",
        }}
      >
        {bentoImages.map((img, i) => (
          <div
            key={img.id}
            className="relative overflow-hidden"
            style={{
              gridColumn: gridSpans[i].col,
              gridRow: gridSpans[i].row,
            }}
          >
            <Image
              src={`/capa/optimized/${img.id}.webp`}
              alt={img.alt}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover"
              loading="lazy"
            />
          </div>
        ))}
      </div>

      {/* Mobile grid — 2 columns */}
      <div
        className="grid md:hidden gap-[3px]"
        style={{
          gridTemplateColumns: "repeat(2, 1fr)",
          gridAutoRows: "180px",
        }}
      >
        {bentoImages.map((img, i) => (
          <div
            key={img.id}
            className="relative overflow-hidden"
            style={{
              gridColumn: i === 0 || i === 5 || i === 6 ? "span 2" : "span 1",
              gridRow: "span 1",
            }}
          >
            <Image
              src={`/capa/optimized/${img.id}.webp`}
              alt={img.alt}
              fill
              sizes="50vw"
              className="object-cover"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </>
  );
}
