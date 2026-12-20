"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, ChevronDown, Heart, Mail, MapPin, Menu, Phone, Search, X } from "lucide-react";
import { Wordmark } from "./brand";
import { photoUrl } from "./photo";
import { boutique, collectionName, collections, inquire, pieces, type Piece } from "./catalog";

type Panel = "search" | "favorites" | "menu";
type Store = {
  saved: string[];
  toggle: (piece: Piece) => void;
  inspect: (piece: Piece) => void;
};
const Shop = createContext<Store | null>(null);
const storageKey = "la-taste:favorites";

export function Storefront({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<string[]>([]);
  const [panel, setPanel] = useState<Panel | null>(null);
  const [item, setItem] = useState<Piece | null>(null);

  useEffect(() => {
    function readFavorites() {
      try {
        const value = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
        if (Array.isArray(value)) setSaved(pieces.filter((p) => value.includes(p.id)).map((p) => p.id));
      } catch {
        // A private browsing session can still use in-memory favorites.
      }
    }
    readFavorites();
    window.addEventListener("storage", readFavorites);
    return () => window.removeEventListener("storage", readFavorites);
  }, []);

  function toggle(piece: Piece) {
    const next = saved.includes(piece.id) ? saved.filter((id) => id !== piece.id) : [...saved, piece.id];
    setSaved(next);
    try { localStorage.setItem(storageKey, JSON.stringify(next)); } catch { /* Session only. */ }
  }

  return (
    <Shop.Provider value={{ saved, toggle, inspect: setItem }}>
      <Header show={setPanel} count={saved.length} />
      {children}
      {panel && (
        <Modal label={{search: "Search the boutique", favorites: "Your favorites", menu: "Navigation"}[panel]}
          onDismiss={() => setPanel(null)} drawer>
          {panel === "menu"
            ? <MobileMenu close={() => setPanel(null)} />
            : <PieceList favorites={panel === "favorites"} close={() => setPanel(null)} />}
        </Modal>
      )}
      {item && (
        <Modal label={item.name} onDismiss={() => setItem(null)}>
          <div className="piece-details">
            <PieceImage piece={item} />
            <div>
              <p className="eyebrow">{collectionName(item)}</p>
              <h2>{item.name}</h2>
              <p>{item.description}</p>
              <p className="availability">Selection and patterns vary. Ask us about pricing and availability in the boutique.</p>
              <div className="piece-actions">
                <a className="action dark" href={inquire([item])}>Email the Boutique <Mail /></a>
                <Favorite piece={item} />
              </div>
              <a className="phone" href={boutique.telephone}><Phone size={16} /> {boutique.phone}</a>
            </div>
          </div>
        </Modal>
      )}
    </Shop.Provider>
  );
}

export function StoryLink({ className, onClick }: { className?: string; onClick?: () => void }) {
  // Let the browser scroll even when the URL already ends in #story.
  const home = usePathname() === "/" ? "" : process.env.NEXT_PUBLIC_LA_TASTE_BASE || "/";
  return <a className={className} href={`${home}#story`} onClick={onClick}>Our Story</a>;
}

function Header({ show, count }: { show: (panel: Panel) => void; count: number }) {
  const [expanded, setExpanded] = useState(false);
  const pathname = usePathname();
  const menu = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!expanded) return;
    function closeMenu(event: Event) {
      if (!menu.current?.contains(event.target as Node)) setExpanded(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setExpanded(false);
        trigger.current?.focus();
      }
    }
    document.addEventListener("pointerdown", closeMenu);
    document.addEventListener("focusin", closeMenu);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", closeMenu);
      document.removeEventListener("focusin", closeMenu);
      document.removeEventListener("keydown", escape);
    };
  }, [expanded]);

  return (
    <header className="site-header">
      <div className="header-content frame">
        <nav className="primary-nav" aria-label="Main">
          <Link className="nav-link" href="/#top" aria-current={pathname === "/" ? "page" : undefined}>Home</Link>
          <div ref={menu} className="dropdown">
            <button className="nav-link" ref={trigger} aria-expanded={expanded} aria-controls="collection-menu"
              onClick={() => setExpanded(!expanded)}>Collections <ChevronDown size={15} /></button>
            <div hidden={!expanded} id="collection-menu">
              <CollectionLinks close={() => setExpanded(false)} />
            </div>
          </div>
          <StoryLink className="nav-link" />
        </nav>
        <button aria-label="Open menu" className="icon-button menu-trigger" onClick={() => show("menu")}><Menu /></button>
        <Wordmark />
        <div className="tools">
          <button className="icon-button" onClick={() => show("search")} aria-label="Search the boutique"><Search /></button>
          <button className="icon-button" onClick={() => show("favorites")} aria-label={`Favorites (${count})`}>
            <Heart />{count > 0 && <span className="count">{count}</span>}
          </button>
          <div className="visit-nav">
            <Link href="/#visit" className="nav-link"><MapPin size={19} />Visit Us</Link>
          </div>
        </div>
      </div>
    </header>
  );
}

function CollectionLinks({ close }: { close: () => void }) {
  return (
    <>
      {collections.map((group) => (
        <Link key={group.slug} href={`/collections/${group.slug}`} onClick={close}>{group.name}</Link>
      ))}
      <Link className="all-link" href="/collections" onClick={close}>All Collections <ArrowRight size={17} /></Link>
    </>
  );
}

function MobileMenu({ close }: { close: () => void }) {
  return (
    <nav className="mobile-nav" aria-label="Mobile">
      <Link href="/#top" onClick={close}>Home</Link>
      <div className="mobile-groups"><CollectionLinks close={close} /></div>
      <StoryLink onClick={close} />
      <Link href="/#visit" onClick={close}>Visit Us</Link>
      <a className="phone" href={boutique.telephone}><Phone size={16} /> {boutique.phone}</a>
    </nav>
  );
}

function Modal({ label, children, onDismiss, drawer = false }: {
  label: string; children: ReactNode; onDismiss: () => void; drawer?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    dialog.querySelector("input")?.focus();
    return () => dialog.close();
  }, []);

  return (
    <dialog ref={ref} className={drawer ? "drawer" : "detail-modal"} aria-label={label}
      onCancel={onDismiss} onClick={(event) => { if (event.target === event.currentTarget) onDismiss(); }}>
      <div className="dialog-content">
        <button className="icon-button close" aria-label="Close" onClick={onDismiss}><X /></button>
        {children}
      </div>
    </dialog>
  );
}

function PieceImage({ piece }: { piece: Piece }) {
  return <Image src={photoUrl(piece.id)} alt={piece.name} width={piece.dimensions?.[0] ?? 414} height={piece.dimensions?.[1] ?? 414} unoptimized />;
}

function Favorite({ piece }: { piece: Piece }) {
  const { saved, toggle } = useContext(Shop)!;
  const active = saved.includes(piece.id);
  return (
    <button className="favorite icon-button" onClick={() => toggle(piece)} aria-pressed={active}
      aria-label={active ? `Remove ${piece.name} from favorites` : `Save ${piece.name} to favorites`}>
      <Heart fill={active ? "currentColor" : "none"} />
    </button>
  );
}

export function PieceCard({ piece }: { piece: Piece }) {
  const { inspect } = useContext(Shop)!;
  return (
    <article className="piece">
      <button onClick={() => inspect(piece)} aria-label={`View ${piece.name}`}>
        <span className="crop"><PieceImage piece={piece} /></span>
        <span className="piece-name">{piece.name}<ArrowRight size={20} /></span>
      </button>
      <Favorite piece={piece} />
    </article>
  );
}

function PieceList({ favorites, close }: { favorites: boolean; close: () => void }) {
  const { saved, inspect } = useContext(Shop)!;
  const [search, setSearch] = useState("");
  const normalize = (value: string) => value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f’']/g, "");
  const terms = normalize(search).trim().split(/\s+/);
  const results = pieces.filter((piece) => {
    if (favorites) return saved.includes(piece.id);
    const text = normalize([piece.name, piece.id, piece.description, collectionName(piece)].join(" "));
    return terms.every((term) => text.includes(term));
  });
  return (
    <>
      <h2>{favorites ? "Your Favorites" : "Search"}</h2>
      {!favorites && (
        <label className="search-box">
          <Search size={21} />
          <input type="search" value={search} placeholder="Try pottery, Fragonard, or candles" aria-label="Search pieces"
            onChange={(event) => setSearch(event.target.value)} />
        </label>
      )}
      <p className="list-hint" aria-live="polite">
        {favorites ? (results.length ? "Saved on this device for your next visit." : "Tap the heart on any piece to save it here.")
          : (search.trim() ? `${results.length} ${results.length === 1 ? "match" : "matches"}` : "Explore the boutique")}
      </p>
      {results.length === 0 ? (
        <div className="empty">
          {favorites ? <Heart size={34} /> : <p>We couldn’t find that. Try a different search or browse all four collections.</p>}
          <Link className="action dark" href="/collections" onClick={close}>Explore Collections <ArrowRight /></Link>
        </div>
      ) : (
        <>
          <ul className="piece-list">
            {results.map((piece) => (
              <li key={piece.id}>
                <button className="result" aria-label={`View ${piece.name}`} onClick={() => inspect(piece)}>
                  <PieceImage piece={piece} />
                  <span>{piece.name}<small>{collectionName(piece)}</small></span>
                </button>
                <Favorite piece={piece} />
              </li>
            ))}
          </ul>
          {favorites && <a className="action dark email-list" href={inquire(results)}>Email My List to La Taste <Mail /></a>}
        </>
      )}
    </>
  );
}
