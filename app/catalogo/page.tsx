"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import AnimateIn from "@/components/AnimateIn";
import { products } from "@/lib/products";

type Category = "todos" | "proteina" | "creatina" | "preentrenamiento";

const categories: { key: Category; label: string }[] = [
  { key: "todos", label: "Todos los productos" },
  { key: "proteina", label: "Proteína" },
  { key: "creatina", label: "Creatina" },
  { key: "preentrenamiento", label: "Pre-entrenamiento" },
];

const sortOptions = [
  { value: "popular", label: "Popularidad" },
  { value: "price-asc", label: "Precio: menor a mayor" },
  { value: "price-desc", label: "Precio: mayor a menor" },
  { value: "rating", label: "Mejor valorados" },
];

export default function CatalogoPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("todos");
  const [sortBy, setSortBy] = useState("popular");

  const filtered = products
    .filter((p) => activeCategory === "todos" || p.category === activeCategory)
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return b.reviewCount - a.reviewCount; // popular
    });

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">
        {/* Header */}
        <div className="border-b border-[#222222] bg-[#0d0d0d]">
          <div className="max-w-7xl mx-auto px-6 py-10">
            <p className="text-xs tracking-[0.3em] text-[#c8ff00] uppercase mb-1">
              The Collection
            </p>
            <h1 className="font-[family-name:var(--font-display)] text-6xl md:text-8xl tracking-wide text-white">
              CATÁLOGO.
            </h1>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row gap-10">
          {/* ── Sidebar ── */}
          <aside className="md:w-56 shrink-0">
            <h2 className="text-xs tracking-[0.25em] uppercase text-[#888888] mb-5">
              Filtros
            </h2>
            <nav className="flex flex-col gap-1">
              {categories.map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => setActiveCategory(key)}
                  className={`text-left text-sm px-3 py-2.5 rounded-lg transition-colors ${
                    activeCategory === key
                      ? "bg-[#c8ff00] text-black font-semibold"
                      : "text-[#888888] hover:text-white hover:bg-[#111111]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </nav>

            <div className="mt-8 pt-8 border-t border-[#222222]">
              <h3 className="text-xs tracking-[0.25em] uppercase text-[#888888] mb-4">
                Certificaciones
              </h3>
              <div className="flex flex-col gap-2">
                {["GMP Certified", "Leaflork Vegan", "Sin TACC"].map((cert) => (
                  <label key={cert} className="flex items-center gap-2 text-xs text-[#888888] cursor-pointer group">
                    <span className="w-4 h-4 border border-[#333333] rounded-lg group-hover:border-[#c8ff00] transition-colors flex-shrink-0" />
                    {cert}
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* ── Product Grid ── */}
          <div className="flex-1">
            {/* Sort bar */}
            <div className="flex items-center justify-between mb-8">
              <p className="text-sm text-[#888888]">
                {filtered.length} producto{filtered.length !== 1 ? "s" : ""}
              </p>
              <div className="flex items-center gap-3">
                <span className="text-xs text-[#888888] uppercase tracking-widest hidden sm:block">
                  Ordenar por
                </span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-[#111111] border border-[#222222] text-sm text-white px-4 py-2 outline-none focus:border-[#c8ff00] transition-colors cursor-pointer"
                >
                  {sortOptions.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="text-center py-24 text-[#444444]">
                <p className="text-lg">No hay productos en esta categoría.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {filtered.map((product, i) => (
                  <AnimateIn key={product.id} variant="scale" delay={i * 60}>
                    <ProductCard product={product} />
                  </AnimateIn>
                ))}
              </div>
            )}

            {/* Ver más */}
            <div className="text-center mt-14">
              <button className="text-xs tracking-[0.3em] text-[#c8ff00] uppercase border-b border-[#c8ff00] pb-0.5 hover:text-white hover:border-white transition-colors">
                Ver más productos ↓
              </button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
