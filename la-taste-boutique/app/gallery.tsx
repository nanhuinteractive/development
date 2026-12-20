"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, Images, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { boutique } from "./catalog";
import { photoUrl } from "./photo";

const shop = "La Taste";
const storefrontPhotographer = "Çħtħøňăťøş Ħøųşťițæńīą";
const photos = [
  { id: "boutique", title: "Inside La Taste", alt: "Wooden shelves with perfumes, a table of glass candy jars, and hanging dried flowers", credit: shop },
  { id: "sylvie", title: "Pottery by Sylvie", alt: "Hand-painted pitchers and bowls with birds and leafy branches", credit: shop },
  { id: "belle-amour", title: "Fragonard’s Belle d’Amour", alt: "Belle d’Amour perfume beside its floral box", credit: shop },
  { id: "fragrance", title: "The Fragonard shelves", alt: "A display of soaps and perfume boxes in a wooden cabinet", credit: "Eli Cordova" },
  { id: "bath", title: "Mistral bath and body", alt: "Verbena and floral bath products on the shop shelves", credit: "Juno Sat-Vollhardt" },
  { id: "sweets", title: "At the candy counter", alt: "Glass candy jars and bags of colorful wrapped sweets", credit: "Kate Block" },
  { id: "window", title: "A morning on Rice Boulevard", alt: "Sunlight across the boutique’s front tables and doorway", credit: shop },
  { id: "counter", title: "A look through the window", alt: "A view of the counter and dried flowers from outside at dusk", credit: storefrontPhotographer },
  { id: "storefront", title: "2417 Rice Boulevard", alt: "La Taste’s illuminated display window, sign and front door in Rice Village", credit: storefrontPhotographer },
];

function Album({ initial, dismiss }: { initial: number; dismiss: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(initial);
  const origin = useRef<{x: number; y: number} | null>(null);
  const photo = photos[index];
  const fromShop = photo.credit === shop;

  useEffect(() => {
    const el = dialog.current!;
    el.showModal();
    return () => el.close();
  }, []);

  function move(delta: number) {
    setIndex((current) => (current + delta + photos.length) % photos.length);
  }

  return (
    <dialog ref={dialog} className="album" aria-label="La Taste photo gallery" onCancel={dismiss}
      onClick={(event) => { if (event.target === event.currentTarget) dismiss(); }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") move(1);
        if (event.key === "ArrowLeft") move(-1);
      }}>
      <div className="album-bar">
        <span>La Taste</span>
        <span>{index + 1} / {photos.length}</span>
        <button className="icon-button" aria-label="Close gallery" onClick={dismiss}><X /></button>
      </div>
      <figure>
        <div className="album-image"
          onTouchStart={({ touches }) => {
            origin.current = touches.length === 1 ? {x: touches[0].clientX, y: touches[0].clientY} : null;
          }}
          onTouchEnd={({ changedTouches }) => {
            if (!origin.current) return;
            const dx = changedTouches[0].clientX - origin.current.x;
            const dy = changedTouches[0].clientY - origin.current.y;
            if (Math.abs(dx) > 52 && Math.abs(dx) > Math.abs(dy) * 2) move(dx < 0 ? 1 : -1);
            origin.current = null;
          }}>
          <Image key={photo.id} alt={photo.alt} src={photoUrl(photo.id)} unoptimized fill loading="eager" />
        </div>
        <figcaption>
          <button className="icon-button" aria-label="Previous photo" onClick={() => move(-1)}><ArrowLeft /></button>
          <div aria-live="polite" aria-atomic="true">
            <h3>{photo.title}</h3>
            <a href={fromShop ? boutique.facebook : boutique.maps} target="_blank" rel="noopener noreferrer">
              {photo.credit} · {fromShop ? "Facebook" : "Google Maps"}
            </a>
          </div>
          <button className="icon-button" aria-label="Next photo" onClick={() => move(1)}><ArrowRight /></button>
        </figcaption>
      </figure>
    </dialog>
  );
}

export function BoutiqueGallery({ feature }: { feature?: string }) {
  const [open, setOpen] = useState(false);
  const initial = photos.findIndex((photo) => photo.id === (feature ?? "storefront"));
  return (
    <>
      <button className={feature ? "feature-gallery" : "visit-gallery"} onClick={() => setOpen(true)}
        aria-label="View boutique photos" aria-haspopup="dialog">
        {!feature && <Image className="shop-photo" src={photoUrl("storefront")} width={972} height={1296}
          unoptimized alt="La Taste’s illuminated storefront at 2417 Rice Boulevard" />}
        <span className="album-label"><Images size={18} />{feature ? "View Photos" : "View All Photos"}</span>
      </button>
      {open && <Album initial={initial} dismiss={() => setOpen(false)} />}
    </>
  );
}
