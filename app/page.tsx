import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnimateIn from "@/components/AnimateIn";
import { testimonials } from "@/lib/products";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg key={star} width="14" height="14" viewBox="0 0 24 24"
          fill={star <= Math.round(rating) ? "#c8ff00" : "none"}
          stroke="#c8ff00" strokeWidth="2">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="flex-1">

        {/* ── HERO ── */}
        <section className="relative overflow-hidden min-h-[92vh] flex items-center">
          {/* Background grid */}
          <div className="absolute inset-0 pointer-events-none" style={{
            backgroundImage: "linear-gradient(rgba(200,255,0,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(200,255,0,0.025) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }} />
          {/* Left glow */}
          <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(200,255,0,0.07) 0%, transparent 60%)", filter: "blur(60px)" }} />
          {/* Right glow (behind product) */}
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(200,255,0,0.12) 0%, transparent 55%)", filter: "blur(50px)" }} />

          <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-8 items-center pt-24 pb-16">

            {/* ── Left: copy ── */}
            <div>
              <p className="hero-label text-[11px] tracking-[0.45em] text-[#c8ff00] uppercase mb-6 flex items-center gap-3">
                <span className="w-8 h-px bg-[#c8ff00]/50" />
                Performance · Precision · Power
              </p>
              <h1
                className="hero-title font-[family-name:var(--font-display)] font-black leading-[0.95] text-white mb-7"
                style={{ fontSize: "clamp(3rem,6vw,5.8rem)", textShadow: "0 0 100px rgba(200,255,0,0.12)" }}
              >
                COMBUSTIBLE<br />
                PURO.<br />
                <span className="text-[#c8ff00]">RESULTADOS<br />REALES.</span>
              </h1>
              <p className="hero-subtitle text-[#666666] text-sm max-w-md mb-10 leading-relaxed">
                Suplementos de élite formulados con ingredientes clínicamente dosificados para atletas que no negocian con sus resultados.
              </p>

              {/* CTAs */}
              <div className="hero-cta flex flex-wrap items-center gap-4">
                <Link
                  href="/catalogo"
                  className="inline-flex items-center gap-2 bg-[#c8ff00] text-black font-bold text-xs tracking-[0.25em] uppercase px-10 py-4 rounded-full hover:bg-white hover:scale-[1.04] active:scale-[0.97] transition-all duration-200 hover:shadow-[0_0_32px_rgba(200,255,0,0.45)]"
                >
                  Comprar Ahora
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                </Link>
                <Link href="/stacks" className="text-xs tracking-[0.2em] text-[#888888] uppercase hover:text-white transition-colors border-b border-[#333333] hover:border-white pb-0.5">
                  Ver Stacks →
                </Link>
              </div>

              {/* Social proof strip */}
              <div className="hero-subtitle mt-12 flex items-center gap-6 text-[#333333]">
                <div>
                  <p className="font-[family-name:var(--font-display)] text-2xl text-white font-black tracking-wide">5K+</p>
                  <p className="text-[10px] uppercase tracking-widest text-[#444444] mt-0.5">Atletas</p>
                </div>
                <div className="w-px h-8 bg-[#222222]" />
                <div>
                  <p className="font-[family-name:var(--font-display)] text-2xl text-white font-black tracking-wide">4.9★</p>
                  <p className="text-[10px] uppercase tracking-widest text-[#444444] mt-0.5">Rating</p>
                </div>
                <div className="w-px h-8 bg-[#222222]" />
                <div>
                  <p className="font-[family-name:var(--font-display)] text-2xl text-white font-black tracking-wide">100%</p>
                  <p className="text-[10px] uppercase tracking-widest text-[#444444] mt-0.5">Natural</p>
                </div>
              </div>
            </div>

            {/* ── Right: product visual ── */}
            <div className="hero-cta relative flex items-center justify-center h-[480px] md:h-[580px]">
              {/* Spinning ring */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-[380px] h-[380px] rounded-full border border-[#c8ff00]/8 animate-[spin_30s_linear_infinite]"
                  style={{ borderStyle: "dashed" }} />
                <div className="absolute w-[300px] h-[300px] rounded-full border border-[#c8ff00]/5" />
              </div>

              {/* Product image */}
              <div className="relative z-10 w-72 h-72 md:w-96 md:h-96" style={{ animation: "heroFloat 6s ease-in-out infinite" }}>
                <Image
                  src="https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=900&q=90&fit=crop"
                  alt="Aislado de Suero — Gold's Supps"
                  fill
                  priority
                  className="object-contain drop-shadow-2xl"
                  sizes="(max-width: 768px) 288px, 384px"
                />
                {/* Glow under product */}
                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-48 h-12 pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(200,255,0,0.35) 0%, transparent 70%)", filter: "blur(16px)" }} />
              </div>

              {/* Floating pill: bestseller */}
              <div className="hero-label absolute top-8 right-4 md:right-0 bg-[#0d0d0d] border border-[#c8ff00]/20 rounded-full px-4 py-2 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#c8ff00] animate-pulse" />
                <span className="text-[10px] text-[#c8ff00] font-bold tracking-[0.2em] uppercase">#1 Vendido</span>
              </div>

              {/* Floating pill: protein stat */}
              <div className="hero-label absolute bottom-16 left-0 md:-left-4 bg-[#0d0d0d] border border-[#1e1e1e] rounded-2xl p-3 min-w-[120px]">
                <p className="font-[family-name:var(--font-display)] text-2xl text-[#c8ff00] font-black leading-none">25g</p>
                <p className="text-[10px] text-[#555555] uppercase tracking-widest mt-1">Proteína pura</p>
              </div>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="hero-scroll absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#333333]">
            <span className="text-[9px] tracking-[0.4em] uppercase">Scroll</span>
            <div className="hero-scroll-dot w-px h-7 bg-gradient-to-b from-[#444444] to-transparent" />
          </div>
        </section>

        {/* ── LA SERIE WHEY ── */}
        <section className="py-20 px-6 bg-[#0d0d0d] relative overflow-hidden">
          <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(200,255,0,0.18) 0%, transparent 60%)", filter: "blur(80px)", transform: "translate(-50%, -50%)" }} />
          <div className="absolute top-1/2 right-0 w-96 h-96 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(200,255,0,0.12) 0%, transparent 60%)", filter: "blur(70px)" }} />
          <div className="absolute bottom-10 left-0 w-80 h-80 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(200,255,0,0.10) 0%, transparent 60%)", filter: "blur(65px)" }} />

          <div className="max-w-7xl mx-auto relative z-10">
            {/* Stats row */}
            <div className="grid grid-cols-3 gap-6 mb-16 border-b border-[#1e1e1e] pb-16">
              {[
                { label: "Sin Químicos", desc: "Compuestos obtenidos sin interferencias sintéticas.", icon: (<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#c8ff00" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 3h6M9 3v6l-4 9h14l-4-9V3" /><path d="M6 15h12" /></svg>) },
                { label: "Probado en Laboratorio", desc: "Cada lote verificado clínicamente para asegurar potencia y pureza.", icon: (<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#c8ff00" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2v17.5c0 1.4-1.1 2.5-2.5 2.5s-2.5-1.1-2.5-2.5V2" /><path d="M8.5 2h7" /><path d="M14.5 16h-5" /></svg>) },
                { label: "100% Natural", desc: "Elaborado de las fuentes botánicas de más alta calidad.", icon: (<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#c8ff00" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z" /><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" /></svg>) },
              ].map((item, i) => (
                <AnimateIn key={item.label} delay={i * 100} variant="up">
                  <div className="flex flex-col items-center text-center gap-3">
                    <div className="mb-1">{item.icon}</div>
                    <h4 className="text-white font-semibold text-sm tracking-wide uppercase">{item.label}</h4>
                    <p className="text-[#555555] text-xs leading-relaxed max-w-[180px]">{item.desc}</p>
                  </div>
                </AnimateIn>
              ))}
            </div>

            {/* Heading */}
            <AnimateIn variant="up">
              <div className="mb-10">
                <p className="text-xs tracking-[0.35em] text-[#c8ff00] uppercase mb-2">Línea Signature</p>
                <h2 className="font-[family-name:var(--font-display)] text-6xl md:text-8xl tracking-wide text-white">
                  LA SERIE WHEY
                </h2>
              </div>
            </AnimateIn>

            {/* Product blocks */}
            <div className="grid grid-cols-3 gap-4">
              {/* Bloque 1 */}
              <AnimateIn className="col-span-3 md:col-span-2" variant="up" delay={0}>
                <div className="bg-[#181818] rounded-2xl flex flex-col md:flex-row min-h-[420px] p-5 gap-4">
                  <div className="md:w-[44%] flex flex-col justify-between shrink-0 py-3 px-2">
                    <div>
                      <Link href="/producto/aislado-de-suero">
                        <h3 className="font-[family-name:var(--font-display)] text-3xl text-white tracking-wide hover:text-[#c8ff00] transition-colors leading-tight mb-3">
                          AISLADO DE<br />SUERO
                        </h3>
                      </Link>
                      <p className="text-[#555555] text-xs leading-relaxed">
                        Suero microfiltrado procesado en frío que preserva las fracciones bioactivas musculares y maximiza la absorción instantánea.
                      </p>
                    </div>
                    <div>
                      <p className="font-[family-name:var(--font-display)] text-4xl text-[#c8ff00] tracking-wide mb-4">$54.00</p>
                      <button className="w-full bg-[#c8ff00] text-black font-bold text-xs tracking-[0.2em] uppercase py-3 rounded-full hover:bg-white hover:scale-[1.02] active:scale-[0.97] transition-all duration-200">
                        Agregar al carrito
                      </button>
                    </div>
                  </div>
                  <div className="flex-1 rounded-xl overflow-hidden relative min-h-[260px]">
                    <Image src="https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=700&q=80&fit=crop" alt="Whey Isolate" fill className="object-cover" sizes="(max-width: 768px) 100vw, 40vw" />
                    <div className="absolute inset-0 bg-black/20" />
                  </div>
                </div>
              </AnimateIn>

              {/* Bloque 2 */}
              <AnimateIn className="col-span-3 md:col-span-1" variant="up" delay={120}>
                <div className="bg-[#181818] rounded-2xl flex flex-col min-h-[420px] p-5 gap-4">
                  <div className="flex-1 rounded-xl relative flex items-center justify-center overflow-hidden" style={{ background: "linear-gradient(135deg, #141414 0%, #0c0c0c 100%)" }}>
                    <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center, rgba(200,255,0,0.09) 0%, transparent 60%)" }} />
                    <div className="text-center z-10 py-6">
                      <p className="font-[family-name:var(--font-display)] text-[#c8ff00] text-2xl tracking-widest leading-none">CREATINE</p>
                      <p className="font-[family-name:var(--font-display)] text-white text-2xl tracking-widest leading-none">MONO</p>
                      <div className="w-8 h-px bg-[#c8ff00]/40 mx-auto mt-3" />
                    </div>
                  </div>
                  <div className="px-2 pb-2">
                    <Link href="/producto/creatina-monohidratada">
                      <h3 className="font-[family-name:var(--font-display)] text-xl text-white tracking-wide hover:text-[#c8ff00] transition-colors leading-tight mb-1">
                        CREATINA<br />MONOHIDRATADA
                      </h3>
                    </Link>
                    <p className="text-[#555555] text-xs mb-4">Grado de pureza: 99.9%</p>
                    <div className="flex items-center justify-between">
                      <p className="font-[family-name:var(--font-display)] text-2xl text-[#c8ff00] tracking-wide">$35.00</p>
                      <button className="border border-[#333333] text-[#888888] hover:border-[#c8ff00] hover:text-[#c8ff00] p-2 transition-all hover:scale-110 rounded-lg">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </AnimateIn>

              {/* Bloque 3 */}
              <AnimateIn className="col-span-3" variant="up" delay={80}>
                <div className="bg-[#181818] rounded-2xl flex flex-col md:flex-row p-5 gap-4 min-h-[200px]">
                  <div className="md:w-52 shrink-0 rounded-xl overflow-hidden relative min-h-[200px]">
                    <Image src="https://images.unsplash.com/photo-1622484211366-c0da1c9de6b1?w=500&q=80&fit=crop" alt="Proteína Vegana" fill className="object-cover" sizes="(max-width: 768px) 100vw, 200px" />
                    <div className="absolute inset-0 bg-black/10" />
                    <span className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-[#c8ff00] text-black text-[9px] font-bold tracking-widest px-2 py-0.5 uppercase rounded-lg whitespace-nowrap z-10">
                      Raw Vegetal
                    </span>
                  </div>
                  <div className="flex-1 py-4 px-2 md:px-4 flex flex-col justify-center">
                    <p className="text-xs tracking-[0.3em] text-[#c8ff00] uppercase mb-2">Raw Vegetal</p>
                    <Link href="/producto/proteina-vegana-cruda">
                      <h3 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl text-white tracking-wide hover:text-[#c8ff00] transition-colors leading-tight mb-3">
                        PROTEÍNA VEGANA CRUDA
                      </h3>
                    </Link>
                    <p className="text-[#555555] text-sm leading-relaxed mb-6 max-w-xl">
                      Un perfil completo de aminoácidos derivado de guisantes fermentados y arroz integral germinado. Cero levaduras, máxima absorción.
                    </p>
                    <div className="flex items-center gap-6">
                      <p className="font-[family-name:var(--font-display)] text-4xl text-[#c8ff00] tracking-wide">$48.00</p>
                      <button className="bg-[#c8ff00] text-black font-bold text-xs tracking-[0.2em] uppercase px-8 py-3 rounded-full hover:bg-white hover:scale-[1.03] active:scale-[0.97] transition-all duration-200">
                        Agregar al carrito
                      </button>
                    </div>
                  </div>
                </div>
              </AnimateIn>
            </div>
          </div>
        </section>

        {/* ── REVIEWS ── */}
        <section className="py-24 px-6 bg-[#0d0d0d] border-y border-[#222222]">
          <div className="max-w-7xl mx-auto">
            <AnimateIn variant="up">
              <div className="text-center mb-16">
                <p className="text-xs tracking-[0.3em] text-[#c8ff00] uppercase mb-2">Reviews</p>
                <h2 className="font-[family-name:var(--font-display)] text-5xl md:text-7xl tracking-wide text-white">
                  PROBADO EN COMBATE
                </h2>
              </div>
            </AnimateIn>

            <div className="flex flex-col md:flex-row gap-4 justify-center items-start">
              {testimonials.slice(0, 3).map((t, i) => (
                <AnimateIn key={t.id} variant="scale" delay={i * 110} className={`w-full md:w-72 shrink-0 ${i === 1 ? "md:-mt-6" : "md:mt-6"}`}>
                  <div className="bg-[#141414] rounded-xl p-6 flex flex-col h-full">
                    <StarRating rating={t.rating} />
                    <p className="text-[#cccccc] text-sm leading-relaxed mt-4 mb-6 flex-1">
                      &ldquo;{t.text}&rdquo;
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#222222] border border-[#2e2e2e] flex items-center justify-center flex-shrink-0">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="#444444">
                          <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/>
                        </svg>
                      </div>
                      <div>
                        <p className="text-white font-bold text-xs tracking-wider uppercase leading-tight">{t.name}</p>
                        <p className="text-[#555555] text-[10px] uppercase tracking-widest mt-0.5">{t.role}</p>
                      </div>
                    </div>
                  </div>
                </AnimateIn>
              ))}
            </div>
          </div>
        </section>

        {/* ── NEWSLETTER ── */}
        <section className="bg-[#c8ff00] py-20 px-6">
          <AnimateIn variant="up">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-[family-name:var(--font-display)] text-5xl md:text-7xl tracking-wide text-black mb-4">
                ÚNETE AL COLECTIVO DE ÉLITE
              </h2>
              <p className="text-black/70 text-base mb-10">
                Accedé primero a nuevos lanzamientos, descuentos exclusivos y contenido de entrenamiento avanzado.
              </p>
              <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="tu@email.com"
                  className="flex-1 bg-black text-white placeholder:text-[#555555] text-sm px-6 py-4 rounded-full outline-none focus:ring-2 focus:ring-black"
                />
                <button
                  type="submit"
                  className="bg-black text-[#c8ff00] font-bold text-sm tracking-[0.2em] uppercase px-8 py-4 rounded-full hover:bg-[#111111] hover:scale-[1.03] active:scale-[0.97] transition-all duration-200 whitespace-nowrap"
                >
                  Suscribirme
                </button>
              </form>
            </div>
          </AnimateIn>
        </section>

        {/* ── REFERENCIAS CIENTÍFICAS ── */}
        <section id="about" className="py-24 px-6 bg-[#0a0a0a]">
          <div className="max-w-5xl mx-auto">
            <AnimateIn variant="up">
              <div className="text-center mb-14">
                <span className="inline-block border border-[#c8ff00]/40 text-[#c8ff00] text-[10px] tracking-[0.3em] uppercase px-4 py-1.5 rounded-full mb-5">
                  Nuestras Referencias
                </span>
                <h2 className="font-[family-name:var(--font-display)] font-black text-4xl md:text-5xl text-white mb-4">
                  Ciencia &amp; Nutrición
                </h2>
                <p className="text-[#666666] text-base max-w-xl mx-auto">
                  Profesionales y divulgadores que respaldan una suplementación basada en evidencia.
                </p>
              </div>
            </AnimateIn>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { category: "Nutricionista", name: "Dr. La Rosa", specialty: "Medicina deportiva & Nutrición clínica", desc: "Referente en nutrición basada en evidencia. Sus protocolos combinan ciencia clínica con rendimiento deportivo real.", avatar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=100&h=100&fit=crop&crop=face", link: "#" },
                { category: "Youtuber / Coach", name: "Jeff Cavaliere", specialty: "ATHLEAN-X · Fisioterapia & Strength", desc: "Fisioterapeuta y entrenador de atletas profesionales. Su enfoque en biomecánica y suplementación inteligente lo convierte en una referencia mundial.", avatar: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?w=100&h=100&fit=crop&crop=face", link: "#" },
                { category: "Científico", name: "Dr. Andrew Huberman", specialty: "Neurociencia · Stanford University", desc: "Investigador en neurociencia aplicada a la salud, el sueño, la nutrición y la longevidad. Divulga protocolos respaldados por papers.", avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face", link: "#" },
                { category: "Longevidad", name: "Dr. Peter Attia", specialty: "Medicina de longevidad", desc: "Médico especializado en la ciencia de la longevidad, nutrición avanzada y optimización metabólica.", avatar: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=100&h=100&fit=crop&crop=face", link: "#" },
              ].map((ref, i) => (
                <AnimateIn key={ref.name} variant="scale" delay={i * 90}>
                  <div className="bg-[#141414] border border-[#1e1e1e] rounded-2xl p-6 relative group hover:border-[#2a2a2a] transition-colors">
                    <div className="flex items-center justify-between mb-5">
                      <span className="bg-[#c8ff00]/10 text-[#c8ff00] text-[10px] font-bold tracking-[0.2em] uppercase px-3 py-1 rounded-full">
                        {ref.category}
                      </span>
                      <a href={ref.link} className="text-[#444444] hover:text-[#c8ff00] transition-colors">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                          <polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" />
                        </svg>
                      </a>
                    </div>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-14 h-14 rounded-full overflow-hidden flex-shrink-0 border-2 border-[#2a2a2a]">
                        <img src={ref.avatar} alt={ref.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p className="text-white font-bold text-base leading-tight">{ref.name}</p>
                        <p className="text-[#c8ff00]/70 text-xs mt-0.5">{ref.specialty}</p>
                      </div>
                    </div>
                    <p className="text-[#666666] text-sm leading-relaxed">{ref.desc}</p>
                  </div>
                </AnimateIn>
              ))}
            </div>
          </div>
        </section>

        {/* ── CONTACTO ── */}
        <section id="contact" className="py-24 px-6 bg-[#0d0d0d] border-t border-[#1e1e1e]">
          <div className="max-w-5xl mx-auto">
            <AnimateIn variant="up">
              <div className="text-center mb-14">
                <span className="inline-block border border-[#c8ff00]/40 text-[#c8ff00] text-[10px] tracking-[0.3em] uppercase px-4 py-1.5 rounded-full mb-5">
                  Contacto
                </span>
                <h2 className="font-[family-name:var(--font-display)] font-black text-4xl md:text-5xl text-white mb-4">
                  ¿Hablamos?
                </h2>
                <p className="text-[#666666] text-base max-w-md mx-auto">
                  Consultas sobre productos, envíos o revendedores. Te respondemos en menos de 24hs.
                </p>
              </div>
            </AnimateIn>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Form */}
              <AnimateIn variant="up" delay={0}>
                <form className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-[#555555] uppercase tracking-widest mb-2">Nombre</label>
                      <input
                        type="text"
                        placeholder="Juan"
                        className="w-full bg-[#111111] border border-[#222222] rounded-lg px-4 py-3 text-sm text-white placeholder-[#333333] outline-none transition-colors focus:border-[#c8ff00]/50"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-[#555555] uppercase tracking-widest mb-2">Email</label>
                      <input
                        type="email"
                        placeholder="juan@email.com"
                        className="w-full bg-[#111111] border border-[#222222] rounded-lg px-4 py-3 text-sm text-white placeholder-[#333333] outline-none transition-colors focus:border-[#c8ff00]/50"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-[#555555] uppercase tracking-widest mb-2">Asunto</label>
                    <select className="w-full bg-[#111111] border border-[#222222] rounded-lg px-4 py-3 text-sm text-[#888888] outline-none transition-colors focus:border-[#c8ff00]/50 appearance-none cursor-pointer">
                      <option value="">Seleccioná un tema</option>
                      <option>Consulta sobre productos</option>
                      <option>Estado de mi pedido</option>
                      <option>Quiero ser revendedor</option>
                      <option>Otro</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs text-[#555555] uppercase tracking-widest mb-2">Mensaje</label>
                    <textarea
                      rows={4}
                      placeholder="Contanos en qué podemos ayudarte..."
                      className="w-full bg-[#111111] border border-[#222222] rounded-lg px-4 py-3 text-sm text-white placeholder-[#333333] outline-none transition-colors focus:border-[#c8ff00]/50 resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-[#c8ff00] text-black font-bold text-sm tracking-[0.2em] uppercase py-4 rounded-full hover:bg-white hover:scale-[1.02] active:scale-[0.97] transition-all duration-200 hover:shadow-[0_0_25px_rgba(200,255,0,0.35)]"
                  >
                    Enviar mensaje
                  </button>
                </form>
              </AnimateIn>

              {/* Info cards */}
              <AnimateIn variant="up" delay={120}>
                <div className="flex flex-col gap-4">
                  {[
                    {
                      icon: (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                          <polyline points="22,6 12,13 2,6"/>
                        </svg>
                      ),
                      label: "Email",
                      value: "hola@goldssupps.com.ar",
                      sub: "Respuesta en menos de 24hs",
                    },
                    {
                      icon: (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.72 12 19.79 19.79 0 0 1 1.65 3.37 2 2 0 0 1 3.63 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6 6l.96-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16"/>
                        </svg>
                      ),
                      label: "WhatsApp",
                      value: "+54 11 1234-5678",
                      sub: "Lun–Vie de 9 a 18hs",
                    },
                    {
                      icon: (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                        </svg>
                      ),
                      label: "Instagram",
                      value: "@goldssupps",
                      sub: "Seguinos para lanzamientos y descuentos",
                    },
                    {
                      icon: (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                          <circle cx="12" cy="10" r="3"/>
                        </svg>
                      ),
                      label: "Ubicación",
                      value: "Buenos Aires, Argentina",
                      sub: "Envíos a todo el país",
                    },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-4 bg-[#111111] border border-[#1e1e1e] rounded-xl p-4 hover:border-[#2a2a2a] transition-colors">
                      <div className="w-9 h-9 rounded-lg bg-[#c8ff00]/10 border border-[#c8ff00]/20 flex items-center justify-center flex-shrink-0 text-[#c8ff00]">
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-xs text-[#555555] uppercase tracking-widest mb-0.5">{item.label}</p>
                        <p className="text-white text-sm font-semibold">{item.value}</p>
                        <p className="text-[#555555] text-xs mt-0.5">{item.sub}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </AnimateIn>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
