"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { products } from "@/lib/products";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

export default function SearchOverlay({ isOpen, onClose }: Props) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered =
    query.trim().length > 0
      ? products.filter(
          (p) =>
            p.name.toLowerCase().includes(query.toLowerCase()) ||
            p.description.toLowerCase().includes(query.toLowerCase()) ||
            p.category.toLowerCase().includes(query.toLowerCase())
        )
      : [];

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = "hidden";
    } else {
      setQuery("");
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [handleKey]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm flex flex-col"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Search bar */}
      <div className="bg-[#111111] border-b border-[#1e1e1e] px-6 py-4">
        <div className="max-w-2xl mx-auto flex items-center gap-4">
          <svg
            className="text-[#555555] flex-shrink-0"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar productos..."
            className="flex-1 bg-transparent text-white text-lg outline-none placeholder-[#333333]"
          />
          <button
            onClick={onClose}
            className="text-[#555555] hover:text-white transition-colors p-1"
            aria-label="Cerrar búsqueda"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      {/* Results */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-2xl mx-auto px-6 py-8">
          {query.trim().length === 0 && (
            <div className="text-center mt-12">
              <p className="text-[#333333] text-sm">Escribí el nombre de un producto para buscarlo</p>
              <div className="mt-8 flex flex-wrap gap-2 justify-center">
                {["Proteína", "Creatina", "Pre-entreno", "Vegano"].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setQuery(tag)}
                    className="text-xs text-[#555555] border border-[#222222] px-3 py-1.5 rounded-full hover:border-[#c8ff00]/40 hover:text-[#c8ff00] transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          )}

          {query.trim().length > 0 && filtered.length === 0 && (
            <div className="text-center mt-12">
              <p className="text-[#444444] text-sm">
                No se encontraron resultados para{" "}
                <span className="text-white">&ldquo;{query}&rdquo;</span>
              </p>
              <Link
                href="/catalogo"
                onClick={onClose}
                className="inline-block mt-6 text-xs text-[#c8ff00] border border-[#c8ff00]/30 px-5 py-2 rounded-full hover:bg-[#c8ff00]/10 transition-colors"
              >
                Ver todo el catálogo
              </Link>
            </div>
          )}

          {filtered.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs text-[#444444] uppercase tracking-widest mb-4">
                {filtered.length} resultado{filtered.length !== 1 ? "s" : ""}
              </p>
              {filtered.map((product) => (
                <Link
                  key={product.id}
                  href={`/producto/${product.slug}`}
                  onClick={onClose}
                  className="flex items-center gap-4 bg-[#141414] border border-[#1e1e1e] rounded-xl p-4 hover:border-[#c8ff00]/30 hover:bg-[#181818] transition-all group"
                >
                  {/* Thumbnail */}
                  <div className="w-14 h-14 bg-[#0d0d0d] rounded-lg flex items-center justify-center flex-shrink-0 border border-[#2a2a2a]">
                    <div className="text-center">
                      <p className="font-[family-name:var(--font-display)] font-black text-[#c8ff00] text-[7px] leading-none">
                        NEON
                      </p>
                      <p className="font-[family-name:var(--font-display)] font-black text-white text-[7px] leading-none">
                        MONO
                      </p>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-semibold text-sm group-hover:text-[#c8ff00] transition-colors leading-tight">
                      {product.name}
                    </p>
                    <p className="text-[#555555] text-xs mt-0.5 truncate">{product.description}</p>
                    <span className="text-[#444444] text-[10px] uppercase tracking-widest mt-1 block">
                      {product.category}
                    </span>
                  </div>

                  {/* Price */}
                  <span className="font-[family-name:var(--font-display)] font-black text-[#c8ff00] text-xl flex-shrink-0">
                    ${product.price.toFixed(2)}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
