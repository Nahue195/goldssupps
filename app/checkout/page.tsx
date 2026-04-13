"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/lib/cart-context";

type FormData = {
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
  direccion: string;
  ciudad: string;
  provincia: string;
  codigoPostal: string;
  metodoPago: "tarjeta" | "transferencia" | "efectivo";
};

type FieldErrors = Partial<Record<keyof FormData, string>>;

const PROVINCIAS = [
  "Buenos Aires","CABA","Catamarca","Chaco","Chubut","Córdoba",
  "Corrientes","Entre Ríos","Formosa","Jujuy","La Pampa","La Rioja",
  "Mendoza","Misiones","Neuquén","Río Negro","Salta","San Juan",
  "San Luis","Santa Cruz","Santa Fe","Santiago del Estero",
  "Tierra del Fuego","Tucumán",
];

function generateOrderNumber() {
  return `NM-${Date.now().toString(36).toUpperCase().slice(-6)}-${Math.floor(Math.random() * 900 + 100)}`;
}

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clear } = useCart();
  const [step, setStep] = useState<"form" | "processing">("form");
  const [processingMsg, setProcessingMsg] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});

  const [form, setForm] = useState<FormData>({
    nombre: "", apellido: "", email: "", telefono: "",
    direccion: "", ciudad: "", provincia: "", codigoPostal: "",
    metodoPago: "tarjeta",
  });

  const shipping = subtotal > 0 ? (subtotal >= 100 ? 0 : 8.99) : 0;
  const total = subtotal + shipping;

  function update(field: keyof FormData, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined }));
  }

  function validate(): boolean {
    const required: (keyof Omit<FormData, "metodoPago">)[] = [
      "nombre","apellido","email","telefono",
      "direccion","ciudad","provincia","codigoPostal",
    ];
    const newErrors: FieldErrors = {};
    for (const field of required) {
      if (!form[field].trim()) newErrors[field] = "Requerido";
    }
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Email inválido";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    const orderNumber = generateOrderNumber();
    setStep("processing");

    // Simulated processing steps
    const steps = [
      { msg: "Verificando datos...", ms: 900 },
      { msg: "Procesando pago...", ms: 1200 },
      { msg: "Confirmando pedido...", ms: 900 },
    ];

    for (const s of steps) {
      setProcessingMsg(s.msg);
      await new Promise((r) => setTimeout(r, s.ms));
    }

    clear();
    router.push(
      `/checkout/confirmacion?order=${orderNumber}&nombre=${encodeURIComponent(form.nombre)}&email=${encodeURIComponent(form.email)}&metodo=${form.metodoPago}`
    );
  }

  // ── Processing overlay ──────────────────────────────────────────────────────
  if (step === "processing") {
    return (
      <div className="fixed inset-0 bg-[#0a0a0a] flex items-center justify-center z-50">
        <div className="text-center">
          {/* Animated ring */}
          <div className="relative mx-auto w-20 h-20 mb-8">
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background: "radial-gradient(ellipse at center, rgba(200,255,0,0.25) 0%, transparent 70%)",
                filter: "blur(12px)",
              }}
            />
            <svg
              className="absolute inset-0 animate-spin"
              width="80" height="80" viewBox="0 0 80 80"
              fill="none"
            >
              <circle cx="40" cy="40" r="36" stroke="#1e1e1e" strokeWidth="3" />
              <path
                d="M40 4 A36 36 0 0 1 76 40"
                stroke="#c8ff00" strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c8ff00" strokeWidth="1.5">
                <rect x="1" y="4" width="22" height="16" rx="2" />
                <line x1="1" y1="10" x2="23" y2="10" />
              </svg>
            </div>
          </div>

          <p className="font-[family-name:var(--font-display)] font-black text-2xl text-white mb-2">
            Procesando tu pago
          </p>
          <p className="text-[#555555] text-sm min-h-[20px] transition-all duration-300">
            {processingMsg}
          </p>

          {/* Progress dots */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-[#c8ff00] animate-pulse"
                style={{ animationDelay: `${i * 200}ms` }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ── Empty cart ──────────────────────────────────────────────────────────────
  if (items.length === 0) {
    return (
      <>
        <Navbar />
        <main className="flex-1 pt-16 flex items-center justify-center min-h-[70vh]">
          <div className="text-center">
            <p className="text-[#666666] mb-6">Tu carrito está vacío.</p>
            <Link href="/catalogo" className="inline-block bg-[#c8ff00] text-black font-bold text-sm tracking-[0.2em] uppercase px-10 py-4 rounded-full hover:bg-white hover:scale-[1.03] active:scale-[0.97] transition-all duration-200">
              Ver catálogo
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  // ── Form ────────────────────────────────────────────────────────────────────
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-16">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="mb-10">
            <Link href="/carrito" className="text-xs text-[#555555] hover:text-white transition-colors uppercase tracking-widest inline-flex items-center gap-2 mb-4">
              ← Volver al carrito
            </Link>
            <h1 className="font-[family-name:var(--font-display)] font-black text-4xl text-white">
              Checkout
            </h1>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="grid lg:grid-cols-3 gap-8">
              {/* ── Left: form ── */}
              <div className="lg:col-span-2 space-y-6">

                {/* Shipping */}
                <section className="bg-[#141414] border border-[#1e1e1e] rounded-2xl p-6">
                  <h2 className="font-[family-name:var(--font-display)] font-black text-xl text-white mb-6">
                    Datos de envío
                  </h2>
                  <div className="grid grid-cols-2 gap-4">
                    <Field label="Nombre" error={errors.nombre}>
                      <input type="text" value={form.nombre} onChange={(e) => update("nombre", e.target.value)} placeholder="Juan" className={ic(!!errors.nombre)} />
                    </Field>
                    <Field label="Apellido" error={errors.apellido}>
                      <input type="text" value={form.apellido} onChange={(e) => update("apellido", e.target.value)} placeholder="Pérez" className={ic(!!errors.apellido)} />
                    </Field>
                    <Field label="Email" error={errors.email}>
                      <input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="juan@email.com" className={ic(!!errors.email)} />
                    </Field>
                    <Field label="Teléfono" error={errors.telefono}>
                      <input type="tel" value={form.telefono} onChange={(e) => update("telefono", e.target.value)} placeholder="+54 11 1234-5678" className={ic(!!errors.telefono)} />
                    </Field>
                    <div className="col-span-2">
                      <Field label="Dirección" error={errors.direccion}>
                        <input type="text" value={form.direccion} onChange={(e) => update("direccion", e.target.value)} placeholder="Av. Corrientes 1234, Piso 3, Dpto B" className={ic(!!errors.direccion)} />
                      </Field>
                    </div>
                    <Field label="Ciudad" error={errors.ciudad}>
                      <input type="text" value={form.ciudad} onChange={(e) => update("ciudad", e.target.value)} placeholder="Buenos Aires" className={ic(!!errors.ciudad)} />
                    </Field>
                    <Field label="Código Postal" error={errors.codigoPostal}>
                      <input type="text" value={form.codigoPostal} onChange={(e) => update("codigoPostal", e.target.value)} placeholder="1414" className={ic(!!errors.codigoPostal)} />
                    </Field>
                    <div className="col-span-2">
                      <Field label="Provincia" error={errors.provincia}>
                        <select value={form.provincia} onChange={(e) => update("provincia", e.target.value)} className={`${ic(!!errors.provincia)} appearance-none cursor-pointer ${form.provincia ? "text-white" : "text-[#333333]"}`}>
                          <option value="" disabled>Seleccioná tu provincia</option>
                          {PROVINCIAS.map((p) => (
                            <option key={p} value={p} className="bg-[#0d0d0d] text-white">{p}</option>
                          ))}
                        </select>
                      </Field>
                    </div>
                  </div>
                </section>

                {/* Payment method */}
                <section className="bg-[#141414] border border-[#1e1e1e] rounded-2xl p-6">
                  <h2 className="font-[family-name:var(--font-display)] font-black text-xl text-white mb-6">
                    Método de pago
                  </h2>
                  <div className="space-y-3">
                    {PAYMENT_METHODS.map(({ id, label, desc, icon }) => (
                      <label
                        key={id}
                        className={`flex items-center gap-4 p-4 border rounded-xl cursor-pointer transition-all ${
                          form.metodoPago === id
                            ? "border-[#c8ff00]/40 bg-[#c8ff00]/5"
                            : "border-[#2a2a2a] hover:border-[#333333]"
                        }`}
                      >
                        <input type="radio" name="metodoPago" value={id} checked={form.metodoPago === id} onChange={() => update("metodoPago", id)} className="sr-only" />
                        <span className={`flex-shrink-0 ${form.metodoPago === id ? "text-[#c8ff00]" : "text-[#555555]"}`}>{icon}</span>
                        <div className="flex-1">
                          <p className={`text-sm font-semibold ${form.metodoPago === id ? "text-white" : "text-[#888888]"}`}>{label}</p>
                          <p className="text-xs text-[#555555] mt-0.5">{desc}</p>
                        </div>
                        <div className={`w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-colors ${form.metodoPago === id ? "border-[#c8ff00]" : "border-[#333333]"}`}>
                          {form.metodoPago === id && <div className="w-2 h-2 rounded-full bg-[#c8ff00]" />}
                        </div>
                      </label>
                    ))}
                  </div>
                </section>
              </div>

              {/* ── Right: order summary ── */}
              <div className="lg:col-span-1">
                <div className="bg-[#141414] border border-[#1e1e1e] rounded-2xl p-6 sticky top-24">
                  <h3 className="font-[family-name:var(--font-display)] font-black text-xl text-white mb-5">
                    Tu pedido
                  </h3>

                  <div className="space-y-3 mb-5 max-h-52 overflow-y-auto pr-1">
                    {items.map((item) => (
                      <div key={`${item.product.id}-${item.size}-${item.flavor}`} className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-[#0d0d0d] rounded-lg border border-[#2a2a2a] flex-shrink-0 flex items-center justify-center">
                          <span className="font-[family-name:var(--font-display)] font-black text-[#c8ff00] text-[6px] leading-none text-center">NM</span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-white text-xs font-semibold leading-tight truncate">{item.product.name}</p>
                          <p className="text-[#555555] text-[10px]">{item.size} · {item.flavor} · x{item.quantity}</p>
                        </div>
                        <span className="text-white text-sm font-semibold flex-shrink-0">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-[#222222] pt-4 space-y-2 mb-5">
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
                      <p className="text-[#444444] text-xs">Envío gratis en pedidos mayores a $100</p>
                    )}
                    <div className="border-t border-[#222222] pt-3 flex justify-between">
                      <span className="font-bold text-white">Total</span>
                      <span className="font-[family-name:var(--font-display)] font-black text-[#c8ff00] text-xl">
                        ${total.toFixed(2)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#c8ff00] text-black font-bold text-sm tracking-[0.2em] uppercase py-4 rounded-full transition-all duration-200 hover:bg-white hover:scale-[1.02] active:scale-[0.97] hover:shadow-[0_0_25px_rgba(200,255,0,0.35)]"
                  >
                    Confirmar pedido · ${total.toFixed(2)}
                  </button>

                  <p className="text-center text-[#444444] text-xs mt-3 flex items-center justify-center gap-1.5">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="11" width="18" height="11" rx="2" />
                      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                    Pago 100% seguro y encriptado
                  </p>
                </div>
              </div>
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}

// ── Helpers ────────────────────────────────────────────────────────────────────

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs text-[#666666] uppercase tracking-widest mb-2">{label}</label>
      {children}
      {error && <p className="text-red-400 text-xs mt-1">{error}</p>}
    </div>
  );
}

function ic(hasError: boolean) {
  return `w-full bg-[#0d0d0d] border rounded-lg px-4 py-3 text-sm text-white placeholder-[#333333] outline-none transition-colors focus:border-[#c8ff00]/50 ${hasError ? "border-red-500/60" : "border-[#2a2a2a]"}`;
}

const PAYMENT_METHODS = [
  {
    id: "tarjeta" as const,
    label: "Tarjeta de crédito / débito",
    desc: "Visa, Mastercard, Amex — hasta 12 cuotas",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="1" y="4" width="22" height="16" rx="2" /><line x1="1" y1="10" x2="23" y2="10" />
      </svg>
    ),
  },
  {
    id: "transferencia" as const,
    label: "Transferencia / Cuenta bancaria",
    desc: "CBU, CVU o Alias — procesado en 24hs",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20M6 15h.01M10 15h4" />
      </svg>
    ),
  },
  {
    id: "efectivo" as const,
    label: "Efectivo (Rapipago / Pago Fácil)",
    desc: "Recibís el código al confirmar",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
  },
] as const;
