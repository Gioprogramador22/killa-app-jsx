import reservas from '../../Imagenes/reservas.jpeg'

export default function ReservaBanner({ onReservar }) {
  return (
    <section
      className="relative py-32 px-6 overflow-hidden bg-center bg-cover"
      style={{
        backgroundImage: `url(${reservas})`,
      }}
    >

      <div className="absolute inset-0 bg-black/65"></div>

  
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'radial-gradient(circle at center, #f5c842 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />


      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <p className="text-amber-400 uppercase tracking-[0.4em] text-xs mb-4">
          Mesa para dos o para todos
        </p>

        <h2
          className="text-white text-4xl md:text-6xl font-bold mb-6"
          style={{ fontFamily: 'Georgia, serif' }}
        >
          Reserva hoy
        </h2>

        <p className="text-white/80 text-lg mb-10 max-w-xl mx-auto">
          Una experiencia inigualable en tu ciudad. Sabores del Perú que
          despiertan los sentidos.
        </p>

        <button
          onClick={onReservar}
          className="bg-amber-500 hover:bg-amber-400 text-black font-bold uppercase tracking-widest px-10 py-4 transition duration-300"
        >
          Reservar Mesa
        </button>
      </div>
    </section>
  )
}