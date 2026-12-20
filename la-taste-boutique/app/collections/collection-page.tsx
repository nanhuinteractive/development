import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { collections, pieces, type Collection } from "../catalog";
import { PieceCard } from "../storefront";
import { Sprig } from "../brand";

export default function CollectionPage({ category }: { category?: Collection }) {
  const selection = category ? pieces.filter((piece) => piece.collection === category.slug) : pieces;
  return (
    <section className="catalog frame">
      <div className="ornament">
        <Sprig /><h1>{category?.name ?? "Our Collections"}</h1><Sprig />
      </div>
      <p>{category?.description ?? "A guide to the French goods you’ll find in our Rice Village boutique."}</p>
      <nav className="filters" aria-label="Collection">
        <Link href="/collections" aria-current={!category ? "page" : undefined}>All</Link>
        {collections.map((group) => (
          <Link href={`/collections/${group.slug}`} key={group.slug}
            aria-current={group === category ? "page" : undefined}>{group.name}</Link>
        ))}
      </nav>
      <div className="pieces">
        {selection.map((piece) => <PieceCard key={piece.id} piece={piece} />)}
      </div>
      <div className="catalog-end">
        <p>Photographed at La Taste. Our selection changes, so please ask about current availability.</p>
        <Link href="/#visit" className="underlink">Plan Your Visit <ArrowRight /></Link>
      </div>
    </section>
  );
}
