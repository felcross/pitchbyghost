import { notFound } from "next/navigation";
import { PresentationWizard } from "@/components/PresentationWizard";
import { getAllDecks, getDeckBySlug } from "@/lib/decks";

export function generateStaticParams() {
  return getAllDecks().map((deck) => ({ slug: deck.slug }));
}

export default async function ApresentacaoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const deck = getDeckBySlug(slug);

  if (!deck) notFound();

  return <PresentationWizard deck={deck} />;
}
