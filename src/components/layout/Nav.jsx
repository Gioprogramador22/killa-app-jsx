import { useState } from 'react'
import footer from '../../Imagenes/footer.jpeg'
const LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Carta', href: '#carta' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Nav({ session, onIrALogin, onIrAlPanel }) {
  const [open, setOpen] = useState(false)

  return (
   <header
  className="absolute top-0 left-0 right-0 z-50 bg-cover bg-center"
  style={{
    backgroundImage: `url(${footer})`,
  }}
>
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <span
          className="text-white text-2xl font-black tracking-widest uppercase"
          style={{ fontFamily: 'Georgia, serif', letterSpacing: '0.25em' }}
        >
          KILLA
        </span>

        {/* Nav desktop */}
        <nav className="hidden md:flex items-center gap-8">
          {LINKS.map(link => (
            <a
              key={link.label}
              href={link.href}
              className="text-white/80 hover:text-white text-sm uppercase tracking-wider transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={session ? onIrAlPanel : onIrALogin}
            className="bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold uppercase tracking-widest px-5 py-2.5 transition-colors duration-200"
          >
            {session ? 'Mi cuenta' : 'Iniciar sesión'}
          </button>
        </nav>

        {/* Hamburguesa móvil */}
        <button className="md:hidden text-white p-2" onClick={() => setOpen(!open)} aria-label="Menú">
          <div className="flex flex-col gap-1.5">
            <span className={`block w-6 h-0.5 bg-white transition-all ${open ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-6 h-0.5 bg-white transition-all ${open ? 'opacity-0' : ''}`} />
            <span className={`block w-6 h-0.5 bg-white transition-all ${open ? '-rotate-45 -translate-y-2' : ''}`} />
          </div>
        </button>
      </div>

      {/* Menú móvil */}
      {open && (
        <div className="md:hidden bg-black/95 px-6 py-4 flex flex-col gap-4">
          {LINKS.map(link => (
            <a
              key={link.label}
              href={link.href}
              className="text-white/80 hover:text-white text-sm uppercase tracking-wider"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={() => {
              setOpen(false)
              session ? onIrAlPanel() : onIrALogin()
            }}
            className="bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold uppercase tracking-widest px-5 py-3 text-center"
          >
            {session ? 'Mi cuenta' : 'Iniciar sesión'}
          </button>
        </div>
      )}
    </header>
  )
}
