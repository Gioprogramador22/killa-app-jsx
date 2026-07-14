import principal from '../../Imagenes/principal.jpeg'

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden bg-black">
      <img
        src={principal}
        alt="Fuego en la parrilla"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/20" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-xl">
          <p className="text-white/60 uppercase tracking-[0.3em] text-xs mb-6">Restaurante Peruano</p>
          <blockquote
            className="text-white text-4xl md:text-5xl lg:text-6xl font-light leading-tight mb-8"
            style={{ fontFamily: 'Georgia, serif', fontStyle: 'italic' }}
          >
            "Un pedacito del Perú en cada platillo"
          </blockquote>
          <a
            href="#carta"
            className="inline-block bg-amber-500 hover:bg-amber-400 text-black text-sm font-bold uppercase tracking-widest px-8 py-4 transition-colors duration-200"
          >
            Ver Carta
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <div className="w-px h-8 bg-white/30 animate-pulse" />
      </div>
    </section>
  )
}
