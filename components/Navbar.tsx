"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import SearchOverlay from "./SearchOverlay";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { totalItems } = useCart();

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-sm border-b border-[#222222]">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="font-[family-name:var(--font-display)] text-xl tracking-widest text-white hover:text-[#c8ff00] transition-colors"
          >
            Gold&apos;s Supps
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-xs tracking-[0.2em] text-[#888888] hover:text-[#c8ff00] transition-colors uppercase"
            >
              Inicio
            </Link>
            <Link
              href="/catalogo"
              className="text-xs tracking-[0.2em] text-[#888888] hover:text-[#c8ff00] transition-colors uppercase"
            >
              Catálogo
            </Link>
            <Link
              href="/stacks"
              className="text-xs tracking-[0.2em] text-[#888888] hover:text-[#c8ff00] transition-colors uppercase"
            >
              Stacks
            </Link>
            <Link
              href="/#about"
              className="text-xs tracking-[0.2em] text-[#888888] hover:text-[#c8ff00] transition-colors uppercase"
            >
              Ciencia &amp; Nutrición
            </Link>
            <Link
              href="/#contact"
              className="text-xs tracking-[0.2em] text-[#888888] hover:text-[#c8ff00] transition-colors uppercase"
            >
              Contacto
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            {/* Search */}
            <button
              aria-label="Buscar"
              onClick={() => setSearchOpen(true)}
              className="text-[#888888] hover:text-white transition-colors hover:scale-110 active:scale-95 duration-150"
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
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
            </button>

            {/* Cart */}
            <Link
              href="/carrito"
              aria-label="Carrito"
              className="text-[#888888] hover:text-white transition-colors relative hover:scale-110 active:scale-95 duration-150"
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
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              {totalItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#c8ff00] text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {totalItems > 9 ? "9+" : totalItems}
                </span>
              )}
            </Link>

            {/* Mobile menu button */}
            <button
              className="md:hidden text-[#888888] hover:text-white transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {menuOpen ? (
                  <>
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </>
                ) : (
                  <>
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden bg-black border-t border-[#222222] px-6 py-4 flex flex-col gap-4">
            <Link
              href="/catalogo"
              onClick={() => setMenuOpen(false)}
              className="text-sm tracking-[0.2em] text-[#888888] hover:text-white transition-colors uppercase"
            >
              Catálogo
            </Link>
            <Link
              href="/stacks"
              onClick={() => setMenuOpen(false)}
              className="text-sm tracking-[0.2em] text-[#888888] hover:text-white transition-colors uppercase"
            >
              Stacks
            </Link>
            <Link
              href="/#about"
              onClick={() => setMenuOpen(false)}
              className="text-sm tracking-[0.2em] text-[#888888] hover:text-white transition-colors uppercase"
            >
              Ciencia &amp; Nutrición
            </Link>
            <Link
              href="/#contact"
              onClick={() => setMenuOpen(false)}
              className="text-sm tracking-[0.2em] text-[#888888] hover:text-white transition-colors uppercase"
            >
              Contacto
            </Link>
          </div>
        )}
      </header>

      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
