"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import type { Product } from "@/lib/products";
import { useCart } from "@/lib/cart-context";

type Props = {
  product: Product;
};

function StarMini({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      <svg width="11" height="11" viewBox="0 0 24 24" fill="#c8ff00" stroke="#c8ff00" strokeWidth="1">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
      <span className="text-[#c8ff00] text-[10px] font-bold">{rating}</span>
    </div>
  );
}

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
    <div className="group flex flex-col bg-[#111111] border border-[#1e1e1e] rounded-xl overflow-hidden transition-all duration-300 hover:border-[#c8ff00]/25 hover:shadow-[0_8px_40px_rgba(200,255,0,0.07)]">

      {/* Image */}
      <Link href={`/producto/${product.slug}`} className="block relative overflow-hidden bg-[#0a0a0a]" style={{ aspectRatio: "1/1" }}>
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {/* Dark overlay on hover */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />

        {/* Badge */}
        {product.badge && (
          <span className="absolute top-3 left-3 z-10 bg-[#c8ff00] text-black text-[9px] font-black tracking-[0.15em] uppercase px-2.5 py-1">
            {product.badge}
          </span>
        )}

        {/* Quick-add overlay */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button
            onClick={handleAdd}
            className={`w-full py-3 text-[11px] font-bold tracking-[0.2em] uppercase transition-colors duration-200 ${
              added
                ? "bg-white text-black"
                : "bg-[#c8ff00] text-black hover:bg-white"
            }`}
          >
            {added ? "✓ Agregado" : "+ Agregar"}
          </button>
        </div>
      </Link>

      {/* Info */}
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-1">
          <Link href={`/producto/${product.slug}`}>
            <h3 className="text-sm font-semibold text-white leading-tight hover:text-[#c8ff00] transition-colors line-clamp-2">
              {product.shortName}
            </h3>
          </Link>
          <StarMini rating={product.rating} />
        </div>

        <p className="text-[11px] text-[#555555] mb-3 flex-1 line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        <div className="flex items-center justify-between mt-auto pt-3 border-t border-[#1a1a1a]">
          <span className="font-[family-name:var(--font-display)] text-xl text-[#c8ff00] tracking-wide">
            ${product.price.toFixed(2)}
          </span>
          <span className="text-[10px] text-[#333333] uppercase tracking-widest">
            {product.sizes[0]}
          </span>
        </div>
      </div>
    </div>
  );
}
