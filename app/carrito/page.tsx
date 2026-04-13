"use client";

import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/lib/cart-context";

export default function CarritoPage() {
  const { items, totalItems, subtotal, removeItem, updateQty, clear } = useCart();

  const shipping = subtotal > 0 ? (subtotal >= 100 ? 0 : 8.99) : 0;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <>
        <Navbar />
        <main className="flex-1 pt-16 flex items-center justify-center min-h-[70vh] px-6">
          <div className="text-center">
            <svg className="mx-auto mb-6 text-[#333333]" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <h2 className="font-[family-name:var(--font-display)] font-black text-3xl text-white mb-3">
              Tu carrito está vacío
            </h2>
            <p className="text-[#666666] mb-8">Agregá productos para empezar.</p>
            <Link
              href="/catalogo"
              className="inline-block bg-[#c8ff00] text-black font-bold text-sm tracking-[0.2em] uppercase px-10 py-4 rounded-full hover:bg-white hover:scale-[1.03] active:scale-[0.97] transition-all duration-200"
            >
              Ver catálogo
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">
        <div className="max-w-7xl mx-auto px-6 py-12">
          {/* Header */}
          <div className="flex items-center justify-between mb-10">
            <div>
              <h1 className="font-[family-name:var(--font-display)] font-black text-4xl text-white">
                Tu Carrito
              </h1>
              <p className="text-[#666666] text-sm mt-1">{totalItems} producto{totalItems !== 1 ? "s" : ""}</p>
            </div>
            <button
              onClick={clear}
              className="text-xs text-[#555555] hover:text-red-400 transition-colors uppercase tracking-widest"
            >
              Vaciar carrito
            </button>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Items list */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.size}-${item.flavor}`}
                  className="bg-[#141414] border border-[#1e1e1e] rounded-2xl p-5 flex gap-5 items-center"
                >
                  {/* Image */}
                  <div className="w-20 h-20 rounded-xl bg-[#0d0d0d] flex-shrink-0 flex items-center justify-center overflow-hidden relative border border-[#2a2a2a]">
                    <div className="text-center">
                      <p className="font-[family-name:var(--font-display)] font-black text-[#c8ff00] text-[10px] leading-none">NEON</p>
                      <p className="font-[family-name:var(--font-display)] font-black text-white text-[10px] leading-none">MONO</p>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <Link href={`/producto/${item.product.slug}`} className="font-semibold text-white hover:text-[#c8ff00] transition-colors text-sm leading-tight block truncate">
                      {item.product.name}
                    </Link>
                    <p className="text-[#555555] text-xs mt-1">
                      {item.size} · {item.flavor}
                    </p>
                    <p className="font-[family-name:var(--font-display)] font-black text-[#c8ff00] text-lg mt-1">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </p>
                  </div>

                  {/* Qty controls */}
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <div className="flex items-center border border-[#2a2a2a] rounded-full overflow-hidden">
                      <button
                        onClick={() => updateQty(item.product.id, item.size, item.flavor, item.quantity - 1)}
                        className="w-8 h-8 text-[#888888] hover:text-white transition-colors flex items-center justify-center text-lg"
                      >
                        −
                      </button>
                      <span className="w-7 text-center text-sm text-white font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateQty(item.product.id, item.size, item.flavor, item.quantity + 1)}
                        className="w-8 h-8 text-[#888888] hover:text-white transition-colors flex items-center justify-center text-lg"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.product.id, item.size, item.flavor)}
                      className="w-8 h-8 text-[#444444] hover:text-red-400 transition-colors flex items-center justify-center"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                        <path d="M10 11v6M14 11v6" />
                        <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Order summary */}
            <div className="lg:col-span-1">
              <div className="bg-[#141414] border border-[#1e1e1e] rounded-2xl p-6 sticky top-24">
                <h3 className="font-[family-name:var(--font-display)] font-black text-xl text-white mb-6">
                  Resumen del pedido
                </h3>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-[#666666]">Subtotal</span>
                    <span className="text-white">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#666666]">Envío</span>
                    <span className={shipping === 0 ? "text-[#c8ff00]" : "text-white"}>
                      {shipping === 0 ? "Gratis" : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  {shipping > 0 && (
                    <p className="text-[#555555] text-xs">
                      Envío gratis en pedidos mayores a $100
                    </p>
                  )}
                  <div className="border-t border-[#222222] pt-3 flex justify-between">
                    <span className="font-bold text-white">Total</span>
                    <span className="font-[family-name:var(--font-display)] font-black text-[#c8ff00] text-xl">
                      ${total.toFixed(2)}
                    </span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  className="block w-full bg-[#c8ff00] text-black font-bold text-sm tracking-[0.2em] uppercase py-4 rounded-full text-center hover:bg-white hover:scale-[1.02] active:scale-[0.97] transition-all duration-200 shadow-[0_0_0_rgba(200,255,0,0)] hover:shadow-[0_0_25px_rgba(200,255,0,0.35)]"
                >
                  Proceder al pago
                </Link>

                <Link
                  href="/catalogo"
                  className="block w-full text-center text-[#555555] hover:text-white text-sm mt-4 transition-colors"
                >
                  ← Seguir comprando
                </Link>

                {/* Trust badges */}
                <div className="mt-6 pt-5 border-t border-[#1e1e1e] grid grid-cols-3 gap-3 text-center">
                  {[
                    { icon: "🔒", label: "Pago seguro" },
                    { icon: "📦", label: "Envío rápido" },
                    { icon: "↩️", label: "Devoluciones" },
                  ].map((b) => (
                    <div key={b.label}>
                      <span className="text-lg block mb-1">{b.icon}</span>
                      <span className="text-[#555555] text-[10px] uppercase tracking-wide">{b.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
