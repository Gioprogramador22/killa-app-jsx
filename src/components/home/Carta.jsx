export default function Carta({ platos }) {
  return (
    <section id="carta" className="bg-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900" style={{ fontFamily: 'Georgia, serif' }}>
            Carta
          </h2>
          <div className="w-16 h-1 bg-amber-500 mt-4" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {platos.slice(0, 6).map(plato => (
            <div key={plato.id} className="group relative overflow-hidden bg-gray-100 cursor-pointer" style={{ aspectRatio: '4/3' }}>
              <img
                src={plato.img}
                alt={plato.nombre}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <h3 className="text-white font-bold text-sm md:text-base">{plato.nombre}</h3>
                <p className="text-white/70 text-xs mt-1 hidden md:block">{plato.descripcion}</p>
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-3 md:p-4 group-hover:opacity-0 transition-opacity duration-300">
                <h3 className="text-white font-semibold text-xs md:text-sm uppercase tracking-wide">{plato.nombre}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
