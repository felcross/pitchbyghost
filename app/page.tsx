import Link from "next/link";
import { getAllDecks } from "@/lib/decks";

export default function Home() {
  const decks = getAllDecks();

  return (
    <main className="flex min-h-dvh w-full flex-col items-center justify-center gap-8 px-6 text-center">
      <div className="space-y-4">
        <h1 className="font-display text-3xl font-black tracking-tight text-dark sm:text-4xl">
          Production Company &amp; Creative Studio
        </h1>
        <p className="font-body text-sm font-medium tracking-[0.2em] text-muted uppercase">
          Ghost Studio
        </p>
      </div>

      {decks.length === 0 ? (
        <p className="text-muted">
          Nenhum deck encontrado em <code>content/decks/</code>.
        </p>
      ) : (
        <ul className="flex flex-col gap-3">
          {decks.map((deck) => (
            <li key={deck.slug}>
              <Link
                href={`/apresentacao/${deck.slug}`}
                className="border border-dark/20 px-8 py-3 font-body text-sm font-medium uppercase tracking-[0.2em] text-dark transition-colors duration-300 hover:border-accent hover:bg-accent hover:text-white"
              >
                Intelligence Made Invisible
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
