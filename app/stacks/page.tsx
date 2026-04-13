"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { products } from "@/lib/products";
import { useCart } from "@/lib/cart-context";

// ── Stack data ─────────────────────────────────────────────────────────────────

type Goal = "volumen" | "definicion" | "rendimiento";

const GOALS: { key: Goal; label: string; sublabel: string; icon: React.ReactNode }[] = [
  {
    key: "volumen",
    label: "Ganar Masa",
    sublabel: "Más músculo. Más fuerza.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 4v6a6 6 0 0 0 12 0V4"/><line x1="4" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="20" y2="12"/>
      </svg>
    ),
  },
  {
    key: "definicion",
    label: "Definición",
    sublabel: "Masa magra. Sin grasa.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
      </svg>
    ),
  },
  {
    key: "rendimiento",
    label: "Rendimiento",
    sublabel: "Resistencia. Explosividad.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
      </svg>
    ),
  },
];

const STACKS: Record<Goal, {
  headline: string;
  description: string;
  productIds: string[];
  timing: { id: string; when: string; dose: string }[];
  accentColor: string;
  tag: string;
}> = {
  volumen: {
    headline: "El Stack de Masa Máxima",
    description: "Proteína de alta biodisponibilidad + creatina para saturar las reservas de fosfocreatina. El dúo más respaldado por la ciencia para síntesis proteica e hipertrofia.",
    productIds: ["1", "2"],
    timing: [
      { id: "1", when: "Post-Entreno", dose: "1 scoop (25g proteína)" },
      { id: "2", when: "Diario (mañana)", dose: "5g en agua o jugo" },
    ],
    accentColor: "#c8ff00",
    tag: "Más Popular",
  },
  definicion: {
    headline: "El Stack de Corte Limpio",
    description: "Proteína vegana baja en carbohidratos + pre-entreno para mantener músculo durante el déficit calórico y quema de grasa. Cero lactosa, cero inflación.",
    productIds: ["3", "4"],
    timing: [
      { id: "3", when: "Post-Entreno / Merienda", dose: "1 scoop (22g proteína)" },
      { id: "4", when: "30min antes de entrenar", dose: "1 scoop en 400ml de agua" },
    ],
    accentColor: "#00d4ff",
    tag: "Plant-Based",
  },
  rendimiento: {
    headline: "El Stack Atlético Completo",
    description: "Los tres pilares del atleta de élite: proteína para recuperación, creatina para potencia explosiva y pre-entreno para performance de tope. Sin excusas.",
    productIds: ["1", "2", "4"],
    timing: [
      { id: "4", when: "30min antes de entrenar", dose: "1 scoop en 400ml" },
      { id: "1", when: "Inmediatamente post-entreno", dose: "1 scoop (25g)" },
      { id: "2", when: "Diario (a cualquier hora)", dose: "5g con líquido" },
    ],
    accentColor: "#ff6b35",
    tag: "Stack Completo",
  },
};

// ── Component ──────────────────────────────────────────────────────────────────

export default function StacksPage() {
  const [activeGoal, setActiveGoal] = useState<Goal>("volumen");
  const [addedAll, setAddedAll] = useState(false);
  const { addItem } = useCart();

  const stack = STACKS[activeGoal];
  const stackProducts = stack.productIds.map((id) => products.find((p) => p.id === id)!).filter(Boolean);
  const stackTotal = stackProducts.reduce((acc, p) => acc + p.price, 0);
  const stackSaving = +(stackTotal * 0.1).toFixed(2);

  function handleAddAll() {
    stackProducts.forEach((p) => addItem(p, p.sizes[0], p.flavors[0], 1));
    setAddedAll(true);
    setTimeout(() => setAddedAll(false), 2500);
  }

  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16 bg-[#0a0a0a]">

        {/* ── PAGE HEADER ── */}
        <div className="relative overflow-hidden border-b border-[#1a1a1a]">
          <div className="absolute inset-0 pointer-events-none" style={{
            backgroundImage: "linear-gradient(rgba(200,255,0,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(200,255,0,0.02) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }} />
          <div className="absolute inset-0 pointer-events-none" style={{
            background: "radial-gradient(ellipse at 20% 50%, rgba(200,255,0,0.06) 0%, transparent 60%)",
          }} />
          <div className="relative max-w-7xl mx-auto px-6 py-16 md:py-20">
            <p className="text-[11px] tracking-[0.45em] text-[#c8ff00] uppercase mb-4 flex items-center gap-3">
              <span className="w-6 h-px bg-[#c8ff00]/50" />
              Suplementación estratégica
            </p>
            <h1 className="font-[family-name:var(--font-display)] font-black text-white leading-[0.9]" style={{ fontSize: "clamp(3.5rem,8vw,7rem)" }}>
              STACKS<br /><span className="text-[#c8ff00]">POR META.</span>
            </h1>
            <p className="text-[#555555] text-sm mt-6 max-w-lg leading-relaxed">
              Cada objetivo necesita una fórmula distinta. Elegí tu meta y armamos el stack exacto que la ciencia respalda.
            </p>
          </div>
        </div>

        {/* ── GOAL SELECTOR ── */}
        <div className="max-w-7xl mx-auto px-6 py-12">
          <p className="text-xs tracking-[0.3em] uppercase text-[#444444] mb-6">¿Cuál es tu objetivo?</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {GOALS.map(({ key, label, sublabel, icon }) => {
              const isActive = activeGoal === key;
              return (
                <button
                  key={key}
                  onClick={() => { setActiveGoal(key); setAddedAll(false); }}
                  className={`relative text-left p-5 rounded-2xl border transition-all duration-300 group ${
                    isActive
                      ? "border-[#c8ff00]/40 bg-[#c8ff00]/5"
                      : "border-[#1e1e1e] bg-[#111111] hover:border-[#2a2a2a]"
                  }`}
                >
                  {isActive && (
                    <div className="absolute inset-0 rounded-2xl pointer-events-none" style={{ background: "radial-gradient(ellipse at top left, rgba(200,255,0,0.06) 0%, transparent 60%)" }} />
                  )}
                  <div className={`mb-4 transition-colors ${isActive ? "text-[#c8ff00]" : "text-[#333333] group-hover:text-[#555555]"}`}>
                    {icon}
                  </div>
                  <p className={`font-[family-name:var(--font-display)] text-xl font-black tracking-wide transition-colors ${isActive ? "text-white" : "text-[#555555] group-hover:text-[#888888]"}`}>
                    {label}
                  </p>
                  <p className={`text-xs mt-1 transition-colors ${isActive ? "text-[#888888]" : "text-[#333333]"}`}>
                    {sublabel}
                  </p>
                  {isActive && (
                    <span className="absolute top-4 right-4 w-2 h-2 rounded-full bg-[#c8ff00] animate-pulse" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── STACK CONTENT ── */}
        <div className="max-w-7xl mx-auto px-6 pb-20">
          <div className="grid lg:grid-cols-3 gap-8 items-start">

            {/* Products — col-span-2 */}
            <div className="lg:col-span-2 space-y-5">
              {/* Stack header */}
              <div className="mb-8">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-[10px] font-bold tracking-[0.2em] uppercase px-3 py-1 rounded-full border"
                    style={{ color: stack.accentColor, borderColor: `${stack.accentColor}33`, background: `${stack.accentColor}0d` }}>
                    {stack.tag}
                  </span>
                  <span className="text-[#333333] text-xs">{stackProducts.length} productos</span>
                </div>
                <h2 className="font-[family-name:var(--font-display)] font-black text-white text-3xl md:text-4xl tracking-wide leading-tight">
                  {stack.headline}
                </h2>
                <p className="text-[#555555] text-sm mt-3 leading-relaxed max-w-xl">
                  {stack.description}
                </p>
              </div>

              {/* Product cards */}
              {stackProducts.map((product, i) => {
                const timing = stack.timing.find((t) => t.id === product.id);
                return (
                  <div
                    key={product.id}
                    className="group flex gap-5 bg-[#111111] border border-[#1a1a1a] rounded-2xl p-5 hover:border-[#222222] transition-colors"
                  >
                    {/* Number */}
                    <div className="flex-shrink-0 w-8 h-8 rounded-full border border-[#2a2a2a] flex items-center justify-center self-center">
                      <span className="font-[family-name:var(--font-display)] font-black text-[#c8ff00] text-sm">{i + 1}</span>
                    </div>

                    {/* Product image */}
                    <Link href={`/producto/${product.slug}`} className="relative w-24 h-24 flex-shrink-0 rounded-xl overflow-hidden bg-[#0a0a0a] border border-[#1a1a1a]">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-400 group-hover:scale-105"
                        sizes="96px"
                      />
                    </Link>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[10px] tracking-[0.2em] uppercase text-[#444444] mb-0.5">
                            {product.category}
                          </p>
                          <Link href={`/producto/${product.slug}`}>
                            <h3 className="font-semibold text-white text-base leading-tight hover:text-[#c8ff00] transition-colors">
                              {product.shortName}
                            </h3>
                          </Link>
                          <p className="text-[#555555] text-xs mt-1 line-clamp-1">{product.description}</p>
                        </div>
                        <span className="font-[family-name:var(--font-display)] font-black text-[#c8ff00] text-xl flex-shrink-0">
                          ${product.price.toFixed(2)}
                        </span>
                      </div>

                      {/* Timing badge */}
                      {timing && (
                        <div className="mt-3 flex items-center gap-3 flex-wrap">
                          <div className="flex items-center gap-1.5 bg-[#0d0d0d] border border-[#1e1e1e] rounded-lg px-3 py-1.5">
                            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#c8ff00" strokeWidth="2">
                              <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                            </svg>
                            <span className="text-[10px] text-[#c8ff00] font-bold uppercase tracking-widest">{timing.when}</span>
                          </div>
                          <span className="text-[10px] text-[#444444]">{timing.dose}</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* ── Right: Order summary ── */}
            <div className="lg:col-span-1 sticky top-24">
              <div className="bg-[#111111] border border-[#1e1e1e] rounded-2xl overflow-hidden">
                {/* Header */}
                <div className="px-6 py-5 border-b border-[#1a1a1a]">
                  <p className="text-xs tracking-[0.25em] uppercase text-[#444444] mb-1">Resumen del stack</p>
                  <h3 className="font-[family-name:var(--font-display)] font-black text-white text-xl tracking-wide">
                    {GOALS.find((g) => g.key === activeGoal)?.label}
                  </h3>
                </div>

                {/* Items */}
                <div className="px-6 py-4 space-y-3">
                  {stackProducts.map((p) => (
                    <div key={p.id} className="flex items-center justify-between">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#c8ff00]/60 flex-shrink-0" />
                        <span className="text-sm text-[#888888] truncate">{p.shortName}</span>
                      </div>
                      <span className="text-sm text-white font-semibold flex-shrink-0 ml-2">${p.price.toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                {/* Totals */}
                <div className="px-6 pb-2 border-t border-[#1a1a1a] pt-4 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-[#666666]">Subtotal</span>
                    <span className="text-white">${stackTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#c8ff00]">Ahorro stack (10%)</span>
                    <span className="text-[#c8ff00] font-semibold">−${stackSaving}</span>
                  </div>
                  <div className="flex justify-between pt-3 border-t border-[#1a1a1a]">
                    <span className="font-bold text-white text-sm">Total</span>
                    <span className="font-[family-name:var(--font-display)] font-black text-[#c8ff00] text-2xl tracking-wide">
                      ${(stackTotal - stackSaving).toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* CTA */}
                <div className="px-6 pb-6 pt-4 space-y-3">
                  <button
                    onClick={handleAddAll}
                    className={`w-full font-bold text-sm tracking-[0.2em] uppercase py-4 rounded-full transition-all duration-200 hover:scale-[1.02] active:scale-[0.97] ${
                      addedAll
                        ? "bg-white text-black"
                        : "bg-[#c8ff00] text-black hover:bg-white hover:shadow-[0_0_28px_rgba(200,255,0,0.4)]"
                    }`}
                  >
                    {addedAll ? "✓ Stack agregado" : "Agregar stack al carrito"}
                  </button>
                  <Link
                    href="/carrito"
                    className="block w-full text-center text-xs text-[#444444] hover:text-white transition-colors py-2"
                  >
                    Ver carrito →
                  </Link>
                </div>

                {/* Trust */}
                <div className="px-6 pb-5 border-t border-[#1a1a1a] pt-4">
                  <div className="flex items-center gap-2 text-[#333333]">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                    </svg>
                    <span className="text-[10px] uppercase tracking-widest">Pago seguro · Envío express</span>
                  </div>
                </div>
              </div>

              {/* Science note */}
              <div className="mt-4 bg-[#0d0d0d] border border-[#1a1a1a] rounded-xl p-4">
                <p className="text-[10px] text-[#333333] uppercase tracking-widest mb-2">Respaldo científico</p>
                <p className="text-xs text-[#555555] leading-relaxed">
                  Cada combinación de este stack está seleccionada en base a protocolos clínicos de rendimiento deportivo y biodisponibilidad comprobada.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ── HOW IT WORKS ── */}
        <section className="border-t border-[#1a1a1a] bg-[#0d0d0d] py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-14">
              <p className="text-[11px] tracking-[0.4em] text-[#c8ff00] uppercase mb-3">Protocolo</p>
              <h2 className="font-[family-name:var(--font-display)] font-black text-white text-4xl md:text-5xl tracking-wide">
                CÓMO USAR TU STACK
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  step: "01",
                  title: "Elegí tu objetivo",
                  desc: "Masa, definición o rendimiento. Cada meta tiene una fórmula distinta con los ingredientes exactos.",
                },
                {
                  step: "02",
                  title: "Seguí el timing",
                  desc: "El cuándo importa tanto como el qué. Cada producto tiene su ventana de absorción óptima.",
                },
                {
                  step: "03",
                  title: "Medí resultados",
                  desc: "Con dosis clínicas y consistencia, los resultados son visibles en 4–6 semanas de uso continuo.",
                },
              ].map((item) => (
                <div key={item.step} className="relative pl-8">
                  <span className="font-[family-name:var(--font-display)] font-black text-[#c8ff00]/15 text-7xl absolute -top-3 left-0 leading-none select-none pointer-events-none">
                    {item.step}
                  </span>
                  <div className="relative z-10">
                    <h3 className="font-[family-name:var(--font-display)] font-black text-white text-xl tracking-wide mb-2">
                      {item.title}
                    </h3>
                    <p className="text-[#555555] text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── BOTTOM CTA ── */}
        <section className="py-16 px-6 text-center bg-[#0a0a0a]">
          <p className="text-[#444444] text-xs tracking-[0.3em] uppercase mb-3">¿Buscás algo específico?</p>
          <h3 className="font-[family-name:var(--font-display)] font-black text-white text-3xl md:text-4xl tracking-wide mb-6">
            Ver el catálogo completo
          </h3>
          <Link
            href="/catalogo"
            className="inline-flex items-center gap-2 border border-[#333333] text-[#888888] font-bold text-xs tracking-[0.2em] uppercase px-10 py-4 rounded-full hover:border-[#c8ff00]/40 hover:text-[#c8ff00] transition-all duration-200"
          >
            Explorar todos los productos
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Link>
        </section>

      </main>
      <Footer />
    </>
  );
}
