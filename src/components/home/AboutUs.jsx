const STATS = [
  { num: '12+', label: 'Años de experiencia' },
  { num: '48', label: 'Platos en carta' },
  { num: '3', label: 'Premios gastronómicos' },
  { num: '98%', label: 'Clientes satisfechos' },
]
import about from '../../Imagenes/about.jpeg'
export default function AboutUs() {
  return (
    <section id="nosotros" className="relative bg-black py-28 px-6 overflow-hidden">
      <img
        src={about}
        alt="Cocina Killa"
        className="absolute inset-0 w-full h-full object-cover opacity-25"
      />
      <div className="relative z-10 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-amber-400 uppercase tracking-[0.4em] text-xs mb-4">Nuestra historia</p>
          <h2 className="text-white text-4xl md:text-5xl font-bold mb-6 leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
            About us
          </h2>
          <p className="text-white/60 text-base leading-relaxed mb-4">
            KILLA nació del amor por la gastronomía peruana — una cocina milenaria que fusiona sabores andinos,
            criollos y nikkei en cada preparación.
          </p>
          <p className="text-white/60 text-base leading-relaxed mb-8">
            Nuestro chef, formado en Lima y con experiencia internacional, trae a tu mesa lo mejor del Perú:
            ingredientes frescos, técnica impecable y pasión sin fronteras.
          </p>
        </div>

        <div className="hidden md:grid grid-cols-2 gap-4">
          {STATS.map(stat => (
            <div key={stat.label} className="border border-white/10 p-6 flex flex-col justify-center">
              <span className="text-amber-400 text-4xl font-bold" style={{ fontFamily: 'Georgia, serif' }}>
                {stat.num}
              </span>
              <span className="text-white/50 text-sm mt-2 uppercase tracking-wide">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
