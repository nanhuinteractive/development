import Image from "next/image";
import BoutiqueLink from "./boutique-link";
import { ArrowRight, ArrowUpRight, MapPin, Phone, Mail } from "lucide-react";
import { boutique, collections } from "./catalog";
import { Sprig } from "./brand";
import Hero from "./hero";
import { BoutiqueGallery } from "./gallery";
import { photoUrl } from "./photo";

export default function Home() {
  return (
    <>
      <Hero />
      <section id="collections" className="collections frame">
        <div className="ornament">
          <Sprig /><h2>Our Collections</h2><Sprig />
        </div>
        <div className="categories">
          {collections.map((group) => (
            <BoutiqueLink className="category" href={`/collections/${group.slug}`} key={group.slug}>
              <div className="crop">
                <Image src={photoUrl(group.slug)} width={group.width} height={group.height} alt={group.alt} unoptimized />
              </div>
              <h3>{group.name}<ArrowRight aria-hidden="true" /></h3>
            </BoutiqueLink>
          ))}
        </div>
        <BoutiqueLink href="/collections" className="underlink">View All Collections <ArrowRight /></BoutiqueLink>
      </section>
      <section id="story" className="story">
        <div className="split frame">
          <div className="story-copy">
            <p className="eyebrow">Our Story</p>
            <h2>It began in <em>Les Baux</em></h2>
            <p>In the hilltop village of Les Baux-de-Provence, Pat Meeks found the idea for La Taste. The little shops were filled with lavender, fragrant soaps, and beautiful things for the table.</p>
            <p>In 1985, we opened our doors in Houston’s Rice Village. The shelves have grown to include pottery from the South of France, perfumes from Paris, and the French soaps that started it all.</p>
            <a className="underlink" href="#visit">Visit the Boutique <ArrowRight /></a>
          </div>
          <Image className="story-photo" src={photoUrl("window")} width={882} height={1080} unoptimized alt="Sunlight through La Taste’s front window on a table of bath products and glass jars" />
        </div>
      </section>
      <section id="visit" className="visit split frame">
        <BoutiqueGallery />
        <div className="visit-copy">
          <p className="eyebrow">Rice Village · Houston, Texas</p>
          <h2>Visit <em>La Taste</em></h2>
          <div className="details">
            <address>
              <a href={boutique.maps} rel="noopener noreferrer" target="_blank"><MapPin /> <span>{boutique.address}<br />{boutique.city}</span></a>
              <a href={boutique.telephone}><Phone />{boutique.phone}</a>
              <a href={`mailto:${boutique.email}`}><Mail />{boutique.email}</a>
            </address>
            <div className="hours">
              <h3>Boutique Hours</h3>
              <dl>
                <div><dt>Monday – Saturday</dt><dd>10 am – 6 pm</dd></div>
                <div><dt>Sunday</dt><dd>Noon – 5 pm</dd></div>
              </dl>
              <small>Holiday hours may vary.</small>
            </div>
          </div>
          <a className="action dark" href={boutique.maps} target="_blank" rel="noopener noreferrer">Get Directions <ArrowUpRight /></a>
        </div>
      </section>
    </>
  );
}
