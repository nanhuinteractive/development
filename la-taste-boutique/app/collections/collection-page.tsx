import BoutiqueLink from "../boutique-link";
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
        <BoutiqueLink href="/collections" aria-current={!category ? "page" : undefined}>All</BoutiqueLink>
        {collections.map((group) => (
          <BoutiqueLink href={`/collections/${group.slug}`} key={group.slug}
            aria-current={group === category ? "page" : undefined}>{group.name}</BoutiqueLink>
        ))}
      </nav>
      <div className="pieces">
        {selection.map((piece) => <PieceCard key={piece.id} piece={piece} />)}
      </div>
      <div className="catalog-end">
        <p>Photographed at La Taste. Our selection changes, so please ask about current availability.</p>
        <BoutiqueLink href="/#visit" className="underlink">Plan Your Visit <ArrowRight /></BoutiqueLink>
      </div>
    </section>
  );
}
