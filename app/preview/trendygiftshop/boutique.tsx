"use client";

import Image from "next/image";
import {
  ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, Heart, MapPin,
  Menu, Phone, Plus, Sparkle, X,
} from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore, type TouchEvent } from "react";
import {
  categories, collection, facebook, featured, image, instagram, looks, maps, mobile, phone, whatsapp,
  type Category, type Item,
} from "./catalog";
import s from "./shop.module.css";

const links = [
  ["home", "Home"], ["collection", "Collection"], ["lookbook", "Lookbook"], ["visit", "Visit us"],
];
const savedKey = "trendy-houston:favorites";
const external = { target: "_blank", rel: "noopener noreferrer" };

function watchFavorites(notify: () => void) {
  window.addEventListener("storage", notify);
  window.addEventListener(savedKey, notify);
  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener(savedKey, notify);
  };
}

function readFavorites() {
  try { return localStorage.getItem(savedKey) ?? "[]"; } catch { return "[]"; }
}

function useFavorites() {
  const stored = useSyncExternalStore(watchFavorites, readFavorites, () => "[]");
  const [session, setSession] = useState<string[] | null>(null);
  let ids: unknown;
  try { ids = JSON.parse(stored); } catch { ids = []; }
  const saved = session ?? collection.map(item => item.file).filter(id => Array.isArray(ids) && ids.includes(id));
  const toggle = (id: string) => {
    const next = saved.includes(id) ? saved.filter(file => file !== id) : [...saved, id];
    try {
      localStorage.setItem(savedKey, JSON.stringify(next));
      setSession(null);
      window.dispatchEvent(new Event(savedKey));
    } catch { setSession(next); }
  };
  return { saved, toggle };
}

function Brand() {
  return (
    <a className={s.brand} href="#home" aria-label="Trendy Gift Shop home">
      <Image src={image("emblem.webp")} alt="" width={49} height={51} unoptimized />
      <span>Trendy Gift Shop</span>
    </a>
  );
}

function WhatsApp({ item, compact = false }: { item?: string; compact?: boolean }) {
  const label = item ? "Ask on WhatsApp" : "WhatsApp";
  return (
    <a className={compact ? s.chatIcon : s.chat} href={whatsapp(item)} {...external}
      aria-label={compact ? "Chat on WhatsApp" : undefined} title={compact ? "Chat on WhatsApp" : undefined}>
      <svg viewBox="0 0 24 24" width={compact ? 23 : 20} height={compact ? 23 : 20} aria-hidden="true">
        <path fill="none" stroke="currentColor" strokeLinejoin="round"
          d="M3.9 17.1a9.5 9.5 0 1 1 3.3 3.1L2.4 21.6z" />
        <path fill="currentColor" d="M8.4 6.7c-.6 0-1.8 1.3-1.8 2.8 0 2.4 3.6 7 8.1 7.9 1.3.2 3.2-.8 3.2-2.5 0-.3-.1-.4-.4-.6l-2.4-1.1c-.3-.1-.5-.1-.7.2l-1.1 1.3c-.2.2-.4.1-.7 0a9.8 9.8 0 0 1-3.3-3.1c-.2-.3-.1-.5.1-.7l.9-1.1c.2-.2.1-.5 0-.8l-.9-2c-.2-.4-.5-.3-1-.3Z" />
      </svg>
      {!compact && label}
    </a>
  );
}

function Header({ count, onSaved, browse }: { count: number; onSaved: () => void; browse: () => void }) {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const sections = links.map(([id]) => document.getElementById(id)!);
    const check = () => {
      const reached = sections.filter(section => section.getBoundingClientRect().top <= innerHeight * .32);
      const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
      setActive(bottom ? "visit" : reached.at(-1)?.id ?? "home");
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <header className={s.header} ref={header} onClick={event => {
      if ((event.target as Element).closest("a")) setOpen(false);
    }}>
      <div className={s.headerInner}>
        <Brand />
        <div className={s.tools}>
          <a className={s.heartLink} href="#collection" onClick={onSaved} aria-label={`View favorites (${count})`}>
            <Heart size={23} />
            {count > 0 && <span>{count}</span>}
          </a>
          <WhatsApp compact />
          <a className={s.call} href={phone} aria-label="Call the store">
            <Phone size={17} /><span>Call store</span>
          </a>
          <button type="button" className={s.menu} ref={toggle} onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="shop-navigation">
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav id="shop-navigation" className={s.nav} data-open={open} aria-label="Main">
          {links.map(([id, label]) => (
            <a key={id} href={"#" + id} aria-current={active === id ? "location" : undefined}
              onClick={id === "collection" ? browse : undefined}>
              {label}<ArrowUpRight size={19} />
            </a>
          ))}
          <a className={s.mobileCall} href={phone}>Call the store <Phone size={18} /></a>
          <a className={s.mobileCall} href={mobile}>Call (346) 871-9422 <Phone size={18} /></a>
        </nav>
      </div>
    </header>
  );
}

function useSwipe(change: (by: number) => void) {
  const start = useRef<{x: number; y: number} | null>(null);
  return {
    onTouchStart(event: TouchEvent) {
      const touch = event.touches[0];
      start.current = event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
    },
    onTouchEnd(event: TouchEvent) {
      const end = event.changedTouches[0];
      if (!start.current || !end) return;
      const dx = end.clientX - start.current.x;
      const dy = end.clientY - start.current.y;
      start.current = null;
      if (Math.abs(dx) > Math.max(42, Math.abs(dy) * 1.4)) change(dx < 0 ? 1 : -1);
    },
  };
}

function Arrows({ change, label }: { change: (by: number) => void; label: string }) {
  return (
    <div className={s.arrows}>
      <button type="button" aria-label={"Previous " + label} onClick={() => change(-1)}><ArrowLeft size={21} /></button>
      <button type="button" aria-label={"Next " + label} onClick={() => change(1)}><ArrowRight size={21} /></button>
    </div>
  );
}

function Hero({ showItem, browse }: { showItem: (item: Item) => void; browse: () => void }) {
  const [index, setIndex] = useState(0);
  const change = (step: number) => setIndex(i => (i + step + featured.length) % featured.length);
  const swipe = useSwipe(change);
  const item = featured[index];
  return (
    <section className={s.hero} aria-labelledby="shop-title">
      <div className={s.intro}>
        <div className={s.kicker}>Houston, Texas</div>
        <h1 id="shop-title">Head over{" "}<em>heels.<span aria-hidden="true" className={s.glint}>
          <Sparkle fill="currentColor" strokeWidth={0} /><Sparkle fill="currentColor" strokeWidth={0} />
        </span></em></h1>
        <p>Discover club heels, dress sandals and signature fragrances on Houston’s Harwin Drive.</p>
        <div className={s.actions}>
          <a className={s.primary} href="#collection" onClick={browse}>Explore collection <ArrowRight size={19} /></a>
          <a className={s.under} href="#visit"><MapPin size={17} /> Visit the store</a>
        </div>
      </div>
      <div className={s.feature} role="region" aria-roledescription="carousel" aria-label="Featured heels" {...swipe}>
        {featured.map((slide, n) => (
          <Image key={slide.file} alt={slide.alt} src={image(slide.file)} fill
            aria-hidden={index !== n} data-active={index === n} className={s.slide}
            loading={n ? "lazy" : "eager"} fetchPriority={n ? "low" : "high"}
            sizes="(max-width: 740px) 100vw, 53vw" />
        ))}
        <div className={s.featureBar}>
          <button type="button" className={s.featureName} onClick={() => showItem(item)}>
            <span className={s.plus}><Plus size={19} /></span>
            <span aria-live="polite">{item.name}</span>
          </button>
          <span className={s.counter} aria-hidden="true">0{index + 1}<i />0{featured.length}</span>
          <Arrows change={change} label="featured style" />
        </div>
      </div>
    </section>
  );
}

function Visit() {
  return (
    <section id="visit" className={s.visit}>
      <div className={s.storeImage}>
        <Image src={image("harwin.webp")} alt="Trendy Gift Shop storefront under the red awning on Harwin Drive"
          sizes="(max-width: 740px) 100vw, 50vw" fill />
      </div>
      <div className={s.details}>
        <div className={s.kicker}>Harwin Trade I</div>
        <h2>Visit <em>our store</em></h2>
        <address>
          <a href={maps} {...external}>6701 Harwin Drive, Suite 120-A<br />Houston, TX 77036</a>
        </address>
        <dl className={s.hours}>
          <div><dt>Monday – Friday</dt><dd>9:30 AM – 7 PM</dd></div>
          <div><dt>Saturday – Sunday</dt><dd>11 AM – 5 PM</dd></div>
        </dl>
        <div className={s.numbers}>
          <a href={phone}><Phone size={16} /> (713) 975-7300</a>
          <a href={mobile}><Phone size={16} /> (346) 871-9422</a>
        </div>
        <div className={s.actions}>
          <a href={maps} className={s.primary} {...external}>Get directions <ArrowUpRight size={19} /></a>
          <WhatsApp />
        </div>
      </div>
    </section>
  );
}

type Preview = { item: Item } | { look: number };

export default function Boutique() {
  const [filter, setFilter] = useState<Category | "Favorites">("All");
  const { saved, toggle: toggleFavorite } = useFavorites();
  const [preview, setPreview] = useState<Preview | null>(null);
  const modal = useRef<HTMLDialogElement>(null);
  const all = () => setFilter("All");
  const items = collection.filter(item => filter === "Favorites" ? saved.includes(item.file)
    : filter === "All" || item.category === filter);

  const open = (detail: Preview) => {
    setPreview(detail);
    modal.current?.showModal();
    if (modal.current) modal.current.scrollTop = 0;
  };
  const changeLook = (step: number) => {
    setPreview(current => current && "look" in current
      ? { look: (current.look + step + looks.length) % looks.length } : current);
  };
  const swipe = useSwipe(changeLook);
  const product = preview && "item" in preview ? preview.item : null;
  const look = preview && "look" in preview ? looks[preview.look] : null;
  const selected = product ?? look;

  return (
    <div id="home" className={s.shop}>
      <Header count={saved.length} onSaved={() => setFilter("Favorites")} browse={all} />
      <main>
        <Hero showItem={item => open({ item })} browse={all} />
        <section id="collection" className={s.collection}>
          <div className={s.sectionTop}>
            <h2>{filter === "Favorites" ? <>Your <em>favorites</em></> : <>The <em>collection</em></>}</h2>
            <div role="group" aria-label="Filter the collection" className={s.filters}>
              {categories.map(category => (
                <button key={category} type="button" aria-pressed={category === filter}
                  onClick={() => setFilter(category)}>{category}</button>
              ))}
            </div>
          </div>
          <p className={s.sr} aria-live="polite">{items.length} items in {filter}</p>
          <div className={s.grid}>
            {items.map(item => (
              <article className={s.card} key={item.file}>
                <button className={s.item} type="button" onClick={() => open({ item })} aria-label={"View " + item.name}>
                  <span className={s.productPhoto}>
                    <Image src={image(item.file)} alt={item.alt} fill style={{objectPosition: item.position}}
                      sizes="(max-width: 740px) 46vw, 22vw" />
                  </span>
                  <span className={s.itemText}><span>{item.name}</span><Plus size={20} /></span>
                </button>
                <button type="button" className={s.favorite} aria-label={`Favorite ${item.name}`}
                  onClick={() => toggleFavorite(item.file)} aria-pressed={saved.includes(item.file)}>
                  <Heart size={18} />
                </button>
              </article>
            ))}
          </div>
          {!items.length && <div className={s.empty}>
            <Heart size={30} />
            <p>Tap the heart on a style to save it here for your visit.</p>
            <button type="button" className={s.primary} onClick={all}>Browse all styles <ArrowRight size={18} /></button>
          </div>}
          <p className={s.note}>Looking for a specific style or size? <a href={phone}>Call us</a> or <a href={whatsapp()} {...external}>ask on WhatsApp</a>.</p>
        </section>
        <section id="lookbook" className={s.lookbook}>
          <div className={s.sectionTop}>
            <h2>The <em>lookbook</em></h2>
            <a href={instagram} {...external} className={s.under}>@trendygiftshop.houston <ArrowUpRight size={17} /></a>
          </div>
          <div className={s.looks}>
            {looks.map((entry, look) => (
              <button key={entry.file} type="button" onClick={() => open({ look })} aria-label={"View " + entry.name}>
                <Image src={image(entry.file)} alt={entry.alt} fill style={{objectPosition: entry.position}} unoptimized />
                <span>{entry.name}<Plus size={19} /></span>
              </button>
            ))}
          </div>
        </section>
        <Visit />
      </main>
      <footer className={s.footer}>
        <Brand />
        <span>© 2026 Trendy Gift Shop</span>
        <a href={instagram} {...external}>Instagram <ArrowUpRight size={15} /></a>
        <a href={facebook} {...external}>Facebook <ArrowUpRight size={15} /></a>
        <a className={s.top} href="#home" aria-label="Back to top"><ArrowUp size={18} /></a>
      </footer>

      <dialog ref={modal} className={s.modal} aria-labelledby="product-title" onClose={() => setPreview(null)}
        onClick={event => { if (event.target === modal.current) modal.current?.close(); }}
        onKeyDown={event => {
          if (event.key === "ArrowLeft") changeLook(-1);
          if (event.key === "ArrowRight") changeLook(1);
        }}>
        <div className={s.panel}>
          <button type="button" className={s.close} aria-label="Close details" onClick={() => modal.current?.close()}><X /></button>
          {selected && <>
            <div className={s.largePhoto} {...swipe}>
              <Image alt={selected.alt} src={image(selected.file)} key={selected.file} fill
                sizes="(max-width: 740px) 94vw, 480px" unoptimized={!!look} />
            </div>
            <div className={s.panelContent}>
              <div className={s.kicker}>{product?.category || "Lookbook"}</div>
              <h2 id="product-title">{selected.name}</h2>
              {product ? <>
                <p>{product.detail}</p>
                <button type="button" aria-pressed={saved.includes(product.file)} className={s.save}
                  onClick={() => toggleFavorite(product.file)}>
                  <Heart size={18} />{saved.includes(product.file) ? "Saved to favorites" : "Save to favorites"}
                </button>
                <WhatsApp item={product.name} />
                <div className={s.contactLinks}>
                  <a className={s.under} href={phone}><Phone size={16} />Call store</a>
                  <a className={s.under} href="#visit" onClick={() => modal.current?.close()}>Visit the store <ArrowRight size={17} /></a>
                </div>
              </> : <>
                <Arrows change={changeLook} label="look" />
                <WhatsApp item={look?.name} />
                <a className={s.under} href={instagram} {...external}>View Instagram <ArrowUpRight size={17} /></a>
              </>}
            </div>
          </>}
        </div>
      </dialog>
    </div>
  );
}
