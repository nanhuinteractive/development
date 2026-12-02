"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ConceptBanner from "@/components/concepts/ConceptBanner";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, ChevronRight, Eye, Filter, Heart, Minus, Plus, ShoppingBag, Sparkles, Star, Tag, X, Zap } from "lucide-react";

export default function RoveApparelPage() {
  // Cart state
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [receipt, setReceipt] = useState("");
  const [cartItems, setCartItems] = useState<Array<{ id: string; name: string; size: string; color: string; price: number; qty: number }>>([
    {
      id: "R-01",
      name: "Aeris Stormproof Shell Jacket",
      size: "M",
      color: "Obsidian Black",
      price: 340,
      qty: 1,
    },
  ]);

  // Active product variant selection state
  const [sizes, setSizes] = useState<Record<string, string>>({});
  const [selectedColor, setSelectedColor] = useState("Obsidian Black");
  const [selectedCategory, setSelectedCategory] = useState("ALL");

  const products = [
    {
      id: "R-01",
      name: "Aeris Stormproof Shell Jacket",
      category: "OUTERWEAR",
      price: 340,
      rating: "4.9",
      specs: "3-layer waterproof breathable membrane · 28,000mm Hydrostatic Head · 240g Packable",
      badge: "CORE COLLECTION",
    },
    {
      id: "R-02",
      name: "Matrix Merino Longsleeve Baselayer",
      category: "BASELAYER",
      price: 135,
      rating: "5.0",
      specs: "190gsm Australian Merino + Polycore Hybrid · Zero Chafing Seams",
      badge: "BESTSELLER",
    },
    {
      id: "R-03",
      name: "Krypton Lightweight Technical Pant",
      category: "PANTS",
      price: 190,
      rating: "4.8",
      specs: "DWR 4-way high-abrasion stretch · weather-sealed technical zips",
      badge: "NEW RELEASE",
    },
    {
      id: "R-04",
      name: "Pro-Tempo Ultrasonic Running Short",
      category: "RUNNING",
      price: 95,
      rating: "4.9",
      specs: "Built-in Compressive Liner · Integrated Gel Pockets · Laser Perforated",
      badge: "RUN DIVISION",
    },
  ];

  const filteredProducts = products.filter(
    (p) => selectedCategory === "ALL" || p.category === selectedCategory
  );

  const cartSubtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  const handleAddToCart = (product: typeof products[0]) => {
    const selectedSize = sizes[product.id] || "M";
    setReceipt("");
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id && item.size === selectedSize);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id && item.size === selectedSize
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          size: selectedSize,
          color: selectedColor,
          price: product.price,
          qty: 1,
        },
      ];
    });
    setIsCartOpen(true);
  };

  return (
    <div className="n-demo-page min-h-screen bg-[#09090b] text-[#f4f4f5] font-sans antialiased selection:bg-white selection:text-black">
      <ConceptBanner conceptName="RØVE Technical Apparel" industry="Direct-to-Consumer Technical E-Commerce" />

      {/* Header */}
      <header className="sticky top-10 z-40 bg-[#09090b]/90 backdrop-blur-md border-b border-white/10 pt-4 pb-4 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-none bg-white text-black flex items-center justify-center font-mono font-bold text-sm">
              R
            </div>
            <div>
              <span className="font-mono tracking-widest text-base font-bold text-white block leading-none">R Ø V E</span>
              <span className="text-[9px] font-mono tracking-widest text-[#71717a] uppercase block">Technical Apparel Lab</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs font-mono tracking-wider text-[#a1a1aa]">
            <a href="#products" className="hover:text-white transition-colors">COLLECTION</a>
            
            
          </nav>

          <button
            onClick={() => setIsCartOpen(true)}
            className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-mono transition-all flex items-center gap-2"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Bag ({cartItems.reduce((sum, i) => sum + i.qty, 0)})</span>
          </button>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="pt-28 pb-24 px-6 md:px-12 border-b border-white/10 bg-[#0c0c0e]">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#a1a1aa]">
              <Sparkles className="w-3.5 h-3.5 text-white" />
              <span>SELF-INITIATED CONCEPT · TECHNICAL E-COMMERCE</span>
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.04] text-white uppercase font-mono">
              Engineered for the <br />
              <span className="bg-gradient-to-r from-white via-[#a1a1aa] to-[#71717a] bg-clip-text text-transparent">
                Elements.
              </span>
            </h1>

            <p className="text-sm md:text-base text-[#a1a1aa] max-w-xl mx-auto leading-relaxed font-sans">
              Ultralight alpine protection, temperature-regulating Merino hybrids, and laser-bonded technical wear built for high-output mountain endurance.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 text-xs font-mono">
              <a
                href="#products"
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white text-black font-bold hover:bg-[#e4e4e7] transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                <span>Shop Fall/Winter System</span>
                <ChevronRight className="w-4 h-4" />
              </a>
              <button
                onClick={() => setIsCartOpen(true)}
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white/5 border border-white/15 text-white hover:bg-white/10 transition-all flex items-center justify-center gap-2"
              >
                <span>View Quick Cart Drawer</span>
              </button>
            </div>

            {/* Credibility Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-12 mt-12 border-t border-white/10 text-left text-xs font-mono">
              <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                <span className="text-[10px] text-[#71717a] block uppercase">MEMBRANE RATING</span>
                <strong className="text-lg text-white block font-bold">28,000mm</strong>
                <span className="text-[10px] text-[#22c55e] block mt-0.5">● 100% Waterproof</span>
              </div>
              <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                <span className="text-[10px] text-[#71717a] block uppercase">DISPATCH SPEED</span>
                <strong className="text-lg text-white block font-bold">Same-Day</strong>
                <span className="text-[10px] text-[#71717a] block mt-0.5">Order by 3pm GMT</span>
              </div>
              <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                <span className="text-[10px] text-[#71717a] block uppercase">RETURNS POLICY</span>
                <strong className="text-lg text-white block font-bold">30 Days</strong>
                <span className="text-[10px] text-[#71717a] block mt-0.5">Free Carbon-Neutral</span>
              </div>
              <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                <span className="text-[10px] text-[#71717a] block uppercase">WARRANTY</span>
                <strong className="text-lg text-white block font-bold">Lifetime</strong>
                <span className="text-[10px] text-[#22c55e] block mt-0.5">Repair & Care Program</span>
              </div>
            </div>

            <p className="text-[10px] font-mono text-[#71717a] pt-1">
              *Fictional direct-to-consumer apparel store interface created for design demonstration.
            </p>
          </div>
        </section>

        {/* Product Catalog & Variant Explorer */}
        <section id="products" className="py-24 px-6 md:px-12 bg-[#09090b] border-b border-white/10">
          <div className="max-w-5xl mx-auto space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-2">
                <span className="text-xs font-mono text-[#a1a1aa] tracking-widest uppercase block font-bold">01 / APPAREL SYSTEM</span>
                <h2 className="text-3xl md:text-5xl font-mono font-bold uppercase text-white">Technical Core</h2>
              </div>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap gap-2 text-xs font-mono">
                {(["ALL", "OUTERWEAR", "BASELAYER", "PANTS", "RUNNING"] as const).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-full border transition-all ${
                      selectedCategory === cat
                        ? "bg-white text-black border-white font-bold"
                        : "bg-white/5 text-[#a1a1aa] border-white/10 hover:border-white/30"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredProducts.map((p) => (
                <div
                  key={p.id}
                  className="p-8 bg-[#121214] rounded-2xl border border-white/10 space-y-6 flex flex-col justify-between hover:border-white/30 transition-all shadow-xl"
                >
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-[10px] font-mono">
                      <span className="px-2.5 py-0.5 bg-white/10 text-white rounded font-bold">{p.badge}</span>
                      <span className="text-[#a1a1aa]">★ {p.rating}/5 (Illustrative Customer Rating)</span>
                    </div>

                    <div>
                      <h3 className="text-2xl font-bold font-mono text-white">{p.name}</h3>
                      <div className="text-xl font-mono font-bold text-white mt-1">£{p.price}</div>
                    </div>

                    <p className="text-xs text-[#a1a1aa] leading-relaxed font-mono">
                      {p.specs}
                    </p>

                    {p.id === "R-01" && <figure id="fit-study">
                      <Image src="/work/rove/comparison.webp" width={1200} height={800} sizes="(max-width:750px) 90vw, 40vw" alt="Same model in the medium shell on the left and roomier large shell on the right" />
                      <figcaption className="mt-2 text-sm text-zinc-300">Illustrated fit comparison · M sits close over a tee. L gives a midlayer more room through the shoulder and hem.</figcaption>
                    </figure>}
                    <div className="space-y-1.5 pt-2 border-t border-white/10">
                      <span className="text-[10px] font-mono text-[#71717a] uppercase block font-bold">SELECT SIZE:</span>
                      <div className="flex gap-2 text-xs font-mono">
                        {(["S", "M", "L", "XL"] as const).map((sz) => (
                          <button
                            key={sz}
                            aria-pressed={(sizes[p.id] || "M") === sz}
                            onClick={() => setSizes(current => ({ ...current, [p.id]: sz }))}
                            className={`w-9 h-9 rounded-lg border flex items-center justify-center transition-all ${
                              (sizes[p.id] || "M") === sz ? "bg-white text-black font-bold border-white" : "border-white/15 text-white"
                            }`}
                          >
                            {sz}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleAddToCart(p)}
                    className="w-full py-3.5 rounded-xl bg-white text-black font-mono font-bold text-xs hover:bg-[#e4e4e7] transition-all flex items-center justify-center gap-2 shadow-md"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Bag · £{p.price}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Conversion Bridge to Studio */}
        <section className="py-20 px-6 md:px-12 bg-[#0c0c0e] text-white border-b border-white/5 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#a1a1aa]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Studio Commission Bridge</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-mono uppercase text-white">
              Building a commerce brand beyond the template?
            </h2>
            <p className="text-xs md:text-sm text-[#a1a1aa] leading-relaxed max-w-xl mx-auto">
              We design product discovery, storytelling, and transaction flows around your customers and catalogue—with sub-second product loads and bespoke cart drawers.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2 font-mono text-xs">
              <Link
                href="/#contact"
                className="px-8 py-3.5 rounded-full bg-white text-black font-bold hover:bg-[#e4e4e7] transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                <span>Discuss an E-Commerce Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/case-studies/rove"
                className="px-8 py-3.5 rounded-full border border-white/20 text-white hover:bg-white/10 transition-all flex items-center justify-center gap-2"
              >
                <span>Read RØVE Case Study</span>
              </Link>
            </div>

            {/* Cross-Navigation */}
            <div className="pt-12 border-t border-white/10 flex flex-wrap items-center justify-between text-xs font-mono text-[#71717a]">
              <Link href="/concepts/veyra" className="hover:text-white flex items-center gap-1">
                <ArrowLeft className="w-3.5 h-3.5" /> Previous: Veyra Residences
              </Link>
              <Link href="/concepts/casa-aurea" className="text-white hover:underline flex items-center gap-1">
                Next: Casa Aurea (Resort) <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Slide-out Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex justify-end">
          <div className="bg-[#121214] border-l border-white/10 w-full max-w-md h-full p-6 flex flex-col justify-between font-mono text-xs text-white">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4" />
                  <strong className="text-sm uppercase">Your Shopping Bag ({cartItems.length})</strong>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="text-[#a1a1aa] hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Items List */}
              <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
                {cartItems.map((item) => (
                  <div key={item.id + item.size} className="p-4 bg-white/5 rounded-xl border border-white/5 space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <strong className="block text-white text-xs">{item.name}</strong>
                        <span className="text-[10px] text-[#a1a1aa]">Size: {item.size} · {item.color}</span>
                      </div>
                      <span className="font-bold text-white">£{item.price * item.qty}</span>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-white/5 text-[10px]">
                      <div className="flex items-center gap-2 bg-white/10 px-2 py-1 rounded">
                        <button
                          onClick={() => {
                            if (item.qty > 1) {
                              setCartItems((prev) =>
                                prev.map((i) =>
                                  i.id === item.id && i.size === item.size ? { ...i, qty: i.qty - 1 } : i
                                )
                              );
                            }
                          }}
                          className="hover:text-white"
                        >
                          -
                        </button>
                        <span>Qty: {item.qty}</span>
                        <button
                          onClick={() => {
                            setCartItems((prev) =>
                              prev.map((i) =>
                                i.id === item.id && i.size === item.size ? { ...i, qty: i.qty + 1 } : i
                              )
                            );
                          }}
                          className="hover:text-white"
                        >
                          +
                        </button>
                      </div>

                      <button
                        onClick={() => {
                          setCartItems((prev) =>
                            prev.filter((i) => !(i.id === item.id && i.size === item.size))
                          );
                        }}
                        className="text-[#ef4444] hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {receipt && <div role="status" className="p-4 text-sm text-white"><strong>Demo order confirmed</strong><p>{receipt}</p></div>}
            {/* Cart Footer */}
            <div className="border-t border-white/10 pt-4 space-y-3">
              <div className="flex justify-between items-center text-sm">
                <span className="text-[#a1a1aa]">Subtotal</span>
                <strong className="text-white text-base">£{cartSubtotal}</strong>
              </div>
              <p className="text-[10px] text-[#71717a]">
                Complimentary shipping & 30-day carbon-neutral return policy applied.
              </p>
              <button
                disabled={!cartItems.length}
                onClick={() => {setReceipt(cartItems.map(item => item.qty + " × " + item.name + " · " + item.size).join(", ") + " · £" + cartSubtotal);setCartItems([]);}}
                className="w-full py-3.5 rounded-xl bg-white text-black font-bold hover:bg-[#e4e4e7] transition-all shadow-lg"
              >
                Confirm demo order
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer with Mandatory Concept Disclaimer */}
      <footer className="py-12 px-6 md:px-12 bg-[#050507] text-[#71717a] text-[11px] font-mono border-t border-white/5">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="text-white tracking-widest block font-bold">RØVE TECHNICAL LABS LTD</span>
              <span>Fictional Performance Apparel DTC · Conceptual Design Demonstration</span>
            </div>
            <div className="text-center md:text-right">
              <span>Concept Showcase engineered by </span>
              <Link href="/" className="text-white hover:underline">Nanhu Interactive</Link>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 text-[10px] text-[#52525b] leading-relaxed">
            <strong className="text-[#71717a]">Concept Disclaimer:</strong> RØVE is a fictional technical apparel brand created as a self-initiated design and engineering concept by Nanhu Interactive. All apparel items, material ratings, prices, and checkout flows are illustrative and for demonstration purposes only.
          </div>
        </div>
      </footer>
    </div>
  );
}
