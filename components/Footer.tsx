import Link from "next/link";

export default function Footer() {
  return (
    <footer id="contact" className="bg-black border-t border-[#222222] py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <span className="font-[family-name:var(--font-display)] text-xl tracking-widest text-white block mb-3">
              Gold´s Supps
            </span>
            <p className="text-[#888888] text-sm leading-relaxed max-w-xs">
              Suplementos de élite formulados para atletas que no negocian con sus resultados.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-[#888888] mb-4">Navegación</h4>
            <ul className="space-y-2">
              {["Shop", "About", "Blog", "Contacto"].map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="text-sm text-[#888888] hover:text-white transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-xs tracking-[0.2em] uppercase text-[#888888] mb-4">Legal</h4>
            <ul className="space-y-2">
              {["Política de privacidad", "Términos de servicio", "Política de devoluciones", "Envíos"].map((item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="text-sm text-[#888888] hover:text-white transition-colors"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-[#222222] pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#444444] text-xs">
            © {new Date().getFullYear()} NEON MONOLITH. Todos los derechos reservados.
          </p>
          <p className="text-[#444444] text-xs">
            Hecho en Argentina 🇦🇷
          </p>
        </div>
      </div>
    </footer>
  );
}
