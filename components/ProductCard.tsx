"use client";

import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/lib/products";
import { useCart } from "@/lib/cart-context";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  function handleAdd(e: React.MouseEvent) {
    e.preventDefault();
    addItem(product, product.sizes[0], product.flavors[0], 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  return (
    <div className="bg-[#181818] border border-[#242424] rounded-2xl overflow-hidden group flex flex-col transition-all duration-300 hover:border-[#333333] hover:shadow-[0_0_30px_rgba(200,255,0,0.07)]">
      {/* Image */}
      <Link
        href={`/producto/${product.slug}`}
        className="block relative bg-[#0d0d0d] aspect-square overflow-hidden"
      >
        {product.badge && (
          <span className="absolute top-3 left-3 z-10 bg-[#c8ff00] text-black text-[9px] font-bold tracking-widest px-2 py-1 uppercase">
            {product.badge}
          </span>
        )}
        {/* Placeholder image */}
        <div className="w-full h-full flex items-center justify-center text-[#333333] group-hover:text-[#3a3a3a] transition-colors">
          <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z" />
          </svg>
        </div>
        <div className="absolute inset-0 bg-white/0 group-hover:bg-white/[0.03] transition-colors" />
      </Link>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1">
        <Link href={`/producto/${product.slug}`}>
          <h3 className="text-sm font-semibold text-white leading-tight mb-1 hover:text-[#c8ff00] transition-colors">
            {product.shortName}
          </h3>
        </Link>
        <p className="text-xs text-[#888888] mb-4 flex-1">{product.description}</p>
        <div className="flex items-center justify-between mt-auto">
          <span className="font-[family-name:var(--font-display)] text-2xl text-[#c8ff00] tracking-wide">
            ${product.price.toFixed(2)}
          </span>
          <button
            onClick={handleAdd}
            className={`text-xs tracking-[0.15em] uppercase px-4 py-2 rounded-full transition-all duration-200 hover:scale-[1.05] active:scale-[0.96] ${
              added
                ? "bg-[#c8ff00] text-black border border-[#c8ff00]"
                : "border border-[#333333] text-[#888888] hover:border-[#c8ff00] hover:text-[#c8ff00] hover:shadow-[0_0_12px_rgba(200,255,0,0.2)]"
            }`}
          >
            {added ? "✓ Agregado" : "Agregar"}
          </button>
        </div>
      </div>
    </div>
  );
}
