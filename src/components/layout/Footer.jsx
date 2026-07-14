export default function Footer() {
  return (
    <footer id="contacto" className="bg-stone-950 border-t border-white/5 py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <span
          className="text-white text-2xl font-black tracking-widest uppercase"
          style={{ fontFamily: 'Georgia, serif', letterSpacing: '0.25em' }}
        >
          KILLA
        </span>

        <nav className="flex flex-wrap justify-center gap-6 text-white/40 text-xs uppercase tracking-widest">
          {['Inicio', 'Nosotros', 'Carta', 'Contacto'].map(link => (
            <a key={link} href="#" className="hover:text-white transition-colors">
              {link}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <a href="#" aria-label="Instagram" className="text-white/40 hover:text-amber-400 transition-colors">
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="5" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a href="#" aria-label="Facebook" className="text-white/40 hover:text-amber-400 transition-colors">
            <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
          </a>
          <a href="#" aria-label="TikTok" className="text-white/40 hover:text-amber-400 transition-colors">
            <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.73a8.19 8.19 0 0 0 4.79 1.54V6.82a4.85 4.85 0 0 1-1.02-.13z" />
            </svg>
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-8 pt-8 border-t border-white/5 text-center text-white/20 text-xs">
        © {new Date().getFullYear()} KILLA Restaurante Peruano. Todos los derechos reservados.
      </div>
    </footer>
  )
}
