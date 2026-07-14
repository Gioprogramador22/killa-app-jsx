export default function Especiales({ especiales }) {
  return (
    <section className="bg-stone-50 py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900" style={{ fontFamily: 'Georgia, serif' }}>
            Los Especiales
          </h2>
          <div className="w-16 h-1 bg-amber-500 mt-4" />
          <p className="text-gray-500 mt-4 max-w-md">
            Creaciones únicas de nuestra cocina — platos que definen la identidad de Killa.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-5">
          {especiales.map(item => (
            <div key={item.nombre} className="group relative overflow-hidden bg-gray-200 cursor-pointer" style={{ aspectRatio: '1/1' }}>
              <img
                src={item.img}
                alt={item.nombre}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4">
                <span className="text-amber-400 text-[10px] uppercase tracking-widest font-semibold">{item.tag}</span>
                <h3 className="text-white font-bold text-xs md:text-sm mt-0.5">{item.nombre}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
