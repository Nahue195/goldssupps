"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const METODO_LABEL: Record<string, string> = {
  tarjeta: "Tarjeta de crédito / débito",
  transferencia: "Transferencia bancaria",
  efectivo: "Efectivo",
};

// ── Inner component that reads search params ───────────────────────────────────
function ConfirmacionContent() {
  const params = useSearchParams();
  const orderNumber = params.get("order") ?? "NM-DEMO-001";
  const nombre = params.get("nombre") ?? "";
  const email = params.get("email") ?? "";
  const metodo = params.get("metodo") ?? "tarjeta";

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className={`max-w-lg w-full text-center transition-all duration-700 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
    >
      {/* Success icon */}
      <div className="relative mx-auto w-24 h-24 mb-8">
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: "radial-gradient(ellipse at center, rgba(200,255,0,0.3) 0%, transparent 70%)",
            filter: "blur(16px)",
          }}
        />
        <div className="relative w-24 h-24 rounded-full border border-[#c8ff00]/30 bg-[#c8ff00]/5 flex items-center justify-center">
          <svg
            width="42"
            height="42"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#c8ff00"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`transition-all duration-500 delay-300 ${
              visible ? "opacity-100 scale-100" : "opacity-0 scale-50"
            }`}
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
      </div>

      <h1 className="font-[family-name:var(--font-display)] font-black text-4xl md:text-5xl text-white mb-3">
        ¡Pedido confirmado!
      </h1>
      {nombre && (
        <p className="text-[#666666] mb-8 leading-relaxed">
          Gracias, <span className="text-white">{nombre}</span>. Te enviamos la
          confirmación a <span className="text-[#c8ff00]">{email}</span>.
        </p>
      )}

      {/* Order card */}
      <div className="bg-[#141414] border border-[#1e1e1e] rounded-2xl p-6 mb-8 text-left">
        <div className="flex items-center justify-between mb-5">
          <div>
            <p className="text-xs text-[#555555] uppercase tracking-widest mb-1">
              Número de pedido
            </p>
            <p className="font-[family-name:var(--font-display)] font-black text-2xl text-[#c8ff00]">
              {orderNumber}
            </p>
          </div>
          <span className="text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full border text-[#c8ff00] bg-[#c8ff00]/10 border-[#c8ff00]/20">
            Pagado
          </span>
        </div>

        <div className="border-t border-[#1e1e1e] pt-4 space-y-3">
          <div className="flex items-center gap-3 text-sm">
            <svg className="text-[#c8ff00] flex-shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="1" y="4" width="22" height="16" rx="2" />
              <line x1="1" y1="10" x2="23" y2="10" />
            </svg>
            <span className="text-[#888888]">{METODO_LABEL[metodo] ?? metodo}</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <svg className="text-[#c8ff00] flex-shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
            <span className="text-[#888888]">
              Confirmación enviada a <span className="text-white">{email}</span>
            </span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <svg className="text-[#c8ff00] flex-shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="1" y="3" width="15" height="13" rx="2" />
              <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
              <circle cx="5.5" cy="18.5" r="2.5" />
              <circle cx="18.5" cy="18.5" r="2.5" />
            </svg>
            <span className="text-[#888888]">
              Despacho estimado:{" "}
              <span className="text-white">2–4 días hábiles</span>
            </span>
          </div>
        </div>
      </div>

      {/* Next steps */}
      <div className="grid grid-cols-3 gap-3 mb-10">
        {[
          {
            icon: (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            ),
            label: "Email de confirmación",
          },
          {
            icon: (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="1" y="3" width="15" height="13" rx="2" />
                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                <circle cx="5.5" cy="18.5" r="2.5" />
                <circle cx="18.5" cy="18.5" r="2.5" />
              </svg>
            ),
            label: "Preparando envío",
          },
          {
            icon: (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
            ),
            label: "Te notificamos",
          },
        ].map((s) => (
          <div
            key={s.label}
            className="bg-[#141414] border border-[#1e1e1e] rounded-xl p-4 text-center"
          >
            <span className="text-[#c8ff00] flex justify-center mb-2">{s.icon}</span>
            <p className="text-[#555555] text-[10px] uppercase tracking-wide leading-tight">
              {s.label}
            </p>
          </div>
        ))}
      </div>

      {/* CTAs */}
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Link
          href="/catalogo"
          className="inline-block bg-[#c8ff00] text-black font-bold text-sm tracking-[0.2em] uppercase px-10 py-4 rounded-full hover:bg-white hover:scale-[1.03] active:scale-[0.97] transition-all duration-200 hover:shadow-[0_0_25px_rgba(200,255,0,0.35)]"
        >
          Seguir comprando
        </Link>
        <Link
          href="/"
          className="inline-block border border-[#333333] text-[#888888] font-bold text-sm tracking-[0.2em] uppercase px-10 py-4 rounded-full hover:border-[#555555] hover:text-white hover:scale-[1.02] active:scale-[0.97] transition-all duration-200"
        >
          Ir al inicio
        </Link>
      </div>
    </div>
  );
}

// ── Page wrapper with Suspense ────────────────────────────────────────────────
export default function ConfirmacionPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16 min-h-[90vh] flex items-center justify-center px-6 py-16">
        <Suspense
          fallback={
            <div className="text-center">
              <div className="w-8 h-8 border-2 border-[#c8ff00]/20 border-t-[#c8ff00] rounded-full animate-spin mx-auto" />
            </div>
          }
        >
          <ConfirmacionContent />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
