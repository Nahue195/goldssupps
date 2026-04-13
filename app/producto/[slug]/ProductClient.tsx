"use client";

import { useState } from "react";
import Link from "next/link";
import type { Product } from "@/lib/products";
import { useCart } from "@/lib/cart-context";

type Tab = "descripcion" | "ingredientes" | "nutricional";

function StarRating({ rating, count }: { rating: number; count: number }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <svg
            key={star}
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill={star <= Math.round(rating) ? "#c8ff00" : "none"}
            stroke="#c8ff00"
            strokeWidth="2"
          >
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
          </svg>
        ))}
      </div>
      <span className="text-sm text-[#888888]">
        {rating} ({count} reviews)
      </span>
    </div>
  );
}

export default function ProductClient({ product }: { product: Product }) {
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [selectedFlavor, setSelectedFlavor] = useState(product.flavors[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<Tab>("descripcion");
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  function handleAddToCart() {
    addItem(product, selectedSize, selectedFlavor, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div>
      {/* Breadcrumb */}
      <div className="border-b border-[#222222] bg-[#0d0d0d]">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center gap-2 text-xs text-[#888888]">
          <Link href="/" className="hover:text-white transition-colors">Inicio</Link>
          <span>/</span>
          <Link href="/catalogo" className="hover:text-white transition-colors">Catálogo</Link>
          <span>/</span>
          <span className="text-white">{product.shortName}</span>
        </div>
      </div>

      {/* Product section */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
          {/* ── Image column ── */}
          <div className="flex flex-col gap-4">
            {/* Main image */}
            <div className="bg-[#0d0d0d] border border-[#222222] aspect-square rounded-lg flex items-center justify-center relative overflow-hidden">
              {product.badge && (
                <span className="absolute top-4 left-4 bg-[#c8ff00] text-black text-[9px] font-bold tracking-widest px-2 py-1 uppercase z-10">
                  {product.badge}
                </span>
              )}
              {/* Product image placeholder */}
              <div className="text-[#222222] flex flex-col items-center gap-3">
                <svg width="100" height="100" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2zM4 5h16V4H4v1z"/>
                </svg>
                <span className="text-xs tracking-widest uppercase text-[#333333]">{product.shortName}</span>
              </div>
              {/* Glow effect */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: "radial-gradient(ellipse at center, rgba(200,255,0,0.04) 0%, transparent 70%)",
                }}
              />
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3">
              {[1, 2, 3].map((i) => (
                <button
                  key={i}
                  className={`w-20 h-20 bg-[#0d0d0d] border rounded-lg flex items-center justify-center transition-colors ${
                    i === 1 ? "border-[#c8ff00]" : "border-[#222222] hover:border-[#444444]"
                  }`}
                >
                  <div className="w-6 h-6 bg-[#222222] rounded-lg" />
                </button>
              ))}
            </div>
          </div>

          {/* ── Info column ── */}
          <div className="flex flex-col">
            <StarRating rating={product.rating} count={product.reviewCount} />

            <h1 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl tracking-wide text-white mt-3 mb-1">
              {product.name}
            </h1>
            <p className="text-[#888888] text-sm mb-6">{product.description}</p>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-8">
              <span className="font-[family-name:var(--font-display)] text-5xl text-[#c8ff00] tracking-wide">
                ${product.price.toFixed(2)}
              </span>
              <span className="text-xs text-[#888888] uppercase tracking-widest">ARS</span>
            </div>

            {/* Size selector */}
            {product.sizes.length > 1 && (
              <div className="mb-6">
                <p className="text-xs tracking-[0.2em] uppercase text-[#888888] mb-3">
                  Tamaño: <span className="text-white">{selectedSize}</span>
                </p>
                <div className="flex gap-2 flex-wrap">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 text-sm border rounded-lg transition-colors ${
                        selectedSize === size
                          ? "border-[#c8ff00] text-[#c8ff00] bg-[#c8ff00]/5"
                          : "border-[#333333] text-[#888888] hover:border-[#555555]"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Flavor selector */}
            {product.flavors.length > 1 && (
              <div className="mb-8">
                <p className="text-xs tracking-[0.2em] uppercase text-[#888888] mb-3">
                  Sabor: <span className="text-white">{selectedFlavor}</span>
                </p>
                <div className="flex gap-2 flex-wrap">
                  {product.flavors.map((flavor) => (
                    <button
                      key={flavor}
                      onClick={() => setSelectedFlavor(flavor)}
                      className={`px-4 py-2 text-sm border rounded-lg transition-colors ${
                        selectedFlavor === flavor
                          ? "border-[#c8ff00] text-[#c8ff00] bg-[#c8ff00]/5"
                          : "border-[#333333] text-[#888888] hover:border-[#555555]"
                      }`}
                    >
                      {flavor}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity + Add to cart */}
            <div className="flex gap-3 mb-8">
              <div className="flex items-center border border-[#333333]">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-12 text-[#888888] hover:text-white transition-colors flex items-center justify-center"
                >
                  −
                </button>
                <span className="w-10 text-center text-sm text-white">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-12 text-[#888888] hover:text-white transition-colors flex items-center justify-center"
                >
                  +
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                className={`flex-1 font-bold text-sm tracking-[0.2em] uppercase py-4 rounded-full transition-all duration-200 hover:scale-[1.02] active:scale-[0.97] ${
                  added
                    ? "bg-white text-black shadow-[0_0_25px_rgba(255,255,255,0.3)]"
                    : "bg-[#c8ff00] text-black hover:bg-white hover:shadow-[0_0_25px_rgba(200,255,0,0.4)]"
                }`}
              >
                {added ? "✓ Agregado" : "Agregar al carrito"}
              </button>
            </div>

            {/* Benefits */}
            <div className="border border-[#222222] rounded-lg p-5 bg-[#0d0d0d]">
              <p className="text-xs tracking-[0.2em] uppercase text-[#888888] mb-3">Beneficios clave</p>
              <ul className="space-y-2">
                {product.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2 text-sm text-[#cccccc]">
                    <span className="text-[#c8ff00] mt-0.5 flex-shrink-0">✓</span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* ── Tabs ── */}
      <div className="border-t border-[#222222] bg-[#0d0d0d]">
        <div className="max-w-7xl mx-auto px-6">
          {/* Tab buttons */}
          <div className="flex border-b border-[#222222]">
            {(
              [
                { key: "descripcion", label: "Descripción" },
                { key: "ingredientes", label: "Ingredientes" },
                { key: "nutricional", label: "Información Nutricional" },
              ] as { key: Tab; label: string }[]
            ).map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`px-6 py-4 text-xs tracking-[0.2em] uppercase transition-colors border-b-2 -mb-px ${
                  activeTab === key
                    ? "border-[#c8ff00] text-white"
                    : "border-transparent text-[#888888] hover:text-white"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="py-12">
            {activeTab === "descripcion" && (
              <div className="grid md:grid-cols-2 gap-12">
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl tracking-wide text-white mb-6 leading-tight">
                    {product.description.toUpperCase().replace(".", "")} — EL ESTÁNDAR DE ORO DE LA RECUPERACIÓN
                  </h3>
                  <p className="text-[#888888] leading-relaxed mb-6">{product.descriptionLong}</p>
                  <ul className="space-y-3">
                    {product.benefits.map((benefit) => (
                      <li key={benefit} className="flex items-start gap-3 text-sm text-[#cccccc]">
                        <span className="text-[#c8ff00] font-bold mt-0.5 flex-shrink-0">→</span>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
                {/* Nutritional preview */}
                <div className="bg-[#111111] border border-[#222222] p-6 rounded-lg self-start">
                  <h4 className="text-xs tracking-[0.3em] uppercase text-[#888888] mb-6">
                    Valores Nutricionales{" "}
                    <span className="text-[#555555]">/ Por dosis de porción</span>
                  </h4>
                  <div className="space-y-3">
                    {product.nutrition.map((item) => (
                      <div
                        key={item.label}
                        className={`flex justify-between items-center py-2 border-b border-[#222222] last:border-0 ${
                          item.highlight ? "text-white" : "text-[#888888]"
                        }`}
                      >
                        <span className="text-sm">{item.label}</span>
                        <span
                          className={`font-semibold text-sm ${
                            item.highlight ? "text-[#c8ff00]" : ""
                          }`}
                        >
                          {item.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "ingredientes" && (
              <div className="max-w-2xl">
                <h3 className="font-[family-name:var(--font-display)] text-3xl tracking-wide text-white mb-6">
                  LISTA DE INGREDIENTES
                </h3>
                <div className="bg-[#111111] border border-[#222222] p-6 rounded-lg">
                  <p className="text-[#cccccc] text-sm leading-relaxed">{product.ingredients}</p>
                </div>
                <p className="text-xs text-[#555555] mt-4">
                  * Puede contener trazas de leche, soja, gluten y frutos secos. Fabricado en una planta que procesa estos alérgenos.
                </p>
              </div>
            )}

            {activeTab === "nutricional" && (
              <div className="max-w-xl">
                <h3 className="font-[family-name:var(--font-display)] text-3xl tracking-wide text-white mb-6">
                  INFORMACIÓN NUTRICIONAL
                </h3>
                <div className="bg-[#111111] border border-[#222222] rounded-lg overflow-hidden">
                  <div className="px-6 py-4 border-b border-[#222222] flex justify-between text-xs text-[#888888] uppercase tracking-widest">
                    <span>Nutriente</span>
                    <span>Por porción</span>
                  </div>
                  {product.nutrition.map((item) => (
                    <div
                      key={item.label}
                      className={`px-6 py-4 border-b border-[#222222] last:border-0 flex justify-between items-center ${
                        item.highlight ? "bg-[#c8ff00]/5" : ""
                      }`}
                    >
                      <span className={`text-sm ${item.highlight ? "text-white font-semibold" : "text-[#888888]"}`}>
                        {item.label}
                      </span>
                      <span className={`text-sm font-semibold ${item.highlight ? "text-[#c8ff00]" : "text-white"}`}>
                        {item.value}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-[#555555] mt-4">
                  * Los valores diarios recomendados están basados en una dieta de 2000 kcal. Sus necesidades diarias pueden ser mayores o menores.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
