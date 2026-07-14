import { useEffect, useState } from 'react'
import { CAPACIDAD_MAX, HORAS } from '../data/reservas'
import { CATEGORIAS } from '../data/menu'
import { ocupacionEnHorario, verificarConflicto, nuevoIdReserva } from '../lib/reservas'
import Sidebar from '../components/dashboard/Sidebar'
import CalendarioReservas from '../components/dashboard/CalendarioReservas'
import Badge from '../components/dashboard/Badge'

const ITEMS = [
  { key: 'reservas', icon: '📅', label: 'Nueva Reserva' },
  { key: 'calendario', icon: '🗓️', label: 'Disponibilidad' },
  { key: 'pedidos', icon: '🍽️', label: 'Hacer Pedido' },
  { key: 'historial', icon: '📋', label: 'Mis Reservas' },
]

function estadoTono(estado) {
  if (estado === 'Confirmada') return 'ok'
  if (estado === 'Cancelada') return 'cancel'
  return 'pending'
}

export default function UserDashboard({ user, reservas, menu, onAgregarReserva, onLogout }) {
  const [tab, setTab] = useState('reservas')

  // ── Formulario de reserva ──
  const [fecha, setFecha] = useState('')
  const [hora, setHora] = useState('')
  const [personas, setPersonas] = useState(2)
  const [nota, setNota] = useState('')
  const [reservaOk, setReservaOk] = useState(false)

  const [conflicto, setConflicto] = useState(null)
  const [horasDisponibles, setHorasDisponibles] = useState(HORAS)

  useEffect(() => {
    if (!fecha) { setConflicto(null); setHorasDisponibles(HORAS); return }
    const disponibles = HORAS.filter(h => CAPACIDAD_MAX - ocupacionEnHorario(reservas, fecha, h) > 0)
    setHorasDisponibles(disponibles)
    if (!hora) { setConflicto(null); return }
    setConflicto(verificarConflicto(reservas, fecha, hora, personas))
  }, [fecha, hora, personas, reservas])

  // ── Pedidos ──
  const [catFiltro, setCatFiltro] = useState('Todos')
  const [carrito, setCarrito] = useState([])
  const [pedidoEnviado, setPedidoEnviado] = useState(false)

  const [diaCalendario, setDiaCalendario] = useState('')
  const misReservas = reservas.filter(r => r.email === user.email)
  const platosActivos = menu.filter(p => p.activo)
  const menuFiltrado = catFiltro === 'Todos' ? platosActivos : platosActivos.filter(p => p.categoria === catFiltro)

  function agregarCarrito(plato) {
    setCarrito(prev => {
      const existe = prev.find(i => i.id === plato.id)
      if (existe) return prev.map(i => (i.id === plato.id ? { ...i, cantidad: i.cantidad + 1 } : i))
      return [...prev, { id: plato.id, nombre: plato.nombre, precio: plato.precio, img: plato.img, cantidad: 1 }]
    })
  }
  function quitarCarrito(id) {
    setCarrito(prev => {
      const item = prev.find(i => i.id === id)
      if (!item) return prev
      if (item.cantidad === 1) return prev.filter(i => i.id !== id)
      return prev.map(i => (i.id === id ? { ...i, cantidad: i.cantidad - 1 } : i))
    })
  }
  const totalCarrito = carrito.reduce((s, i) => s + i.precio * i.cantidad, 0)

  function enviarPedido() {
    setPedidoEnviado(true)
    setCarrito([])
    setTimeout(() => setPedidoEnviado(false), 4000)
  }

  function enviarReserva(e) {
    e.preventDefault()
    if (conflicto?.conflicto) return
    const nueva = {
      id: nuevoIdReserva(reservas),
      cliente: user.nombre,
      email: user.email,
      fecha, hora, personas, nota,
      estado: 'Pendiente',
    }
    onAgregarReserva(nueva)
    setReservaOk(true)
    setFecha(''); setHora(''); setPersonas(2); setNota('')
    setTimeout(() => setReservaOk(false), 4000)
  }

  const inputClass = 'border border-gray-200 rounded px-3 py-2.5 text-sm outline-none focus:border-amber-500 transition-colors w-full'
  const labelClass = 'flex flex-col gap-1.5 text-xs font-semibold text-gray-500 uppercase tracking-wide'

  return (
    <div className="flex bg-[#f7f5f2] min-h-screen">
      <Sidebar
        nombre={user.nombre}
        rol="Cliente"
        items={ITEMS}
        tabActivo={tab}
        onCambiarTab={setTab}
        onLogout={onLogout}
      />

      <main className="flex-1 p-8 max-w-6xl">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-stone-900" style={{ fontFamily: 'Georgia, serif' }}>
            {tab === 'reservas' && 'Nueva Reserva'}
            {tab === 'calendario' && 'Disponibilidad del Restaurante'}
            {tab === 'pedidos' && 'Hacer un Pedido'}
            {tab === 'historial' && 'Mis Reservas'}
          </h1>
          <span className="text-sm text-gray-500">Bienvenido, {user.nombre.split(' ')[0]}</span>
        </div>

        {/* ── NUEVA RESERVA ── */}
        {tab === 'reservas' && (
          <div>
            {reservaOk && (
              <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-3 rounded mb-6 text-sm">
                ✓ ¡Reserva enviada! Te confirmaremos por correo electrónico.
              </div>
            )}

            <div className="grid md:grid-cols-[1fr_360px] gap-8">
              <form onSubmit={enviarReserva} className="bg-white rounded-lg border border-gray-200 p-6 flex flex-col gap-5">
                <h2 className="font-semibold text-stone-900">Datos de la reserva</h2>

                <div className="grid sm:grid-cols-3 gap-4">
                  <label className={labelClass}>
                    Fecha
                    <input
                      type="date"
                      className={inputClass}
                      value={fecha}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={e => setFecha(e.target.value)}
                      required
                    />
                  </label>

                  <label className={labelClass}>
                    Hora
                    <select className={inputClass} value={hora} onChange={e => setHora(e.target.value)} required>
                      <option value="">— Seleccionar —</option>
                      {HORAS.map(h => {
                        const disponible = horasDisponibles.includes(h)
                        const ocup = fecha ? ocupacionEnHorario(reservas, fecha, h) : 0
                        return (
                          <option key={h} value={h} disabled={!disponible}>
                            {h} {fecha ? `(${CAPACIDAD_MAX - ocup} disp.)` : ''}{!disponible ? ' — Sin cupo' : ''}
                          </option>
                        )
                      })}
                    </select>
                  </label>

                  <label className={labelClass}>
                    Personas
                    <input
                      type="number"
                      min={1}
                      max={CAPACIDAD_MAX}
                      className={inputClass}
                      value={personas}
                      onChange={e => setPersonas(+e.target.value)}
                      required
                    />
                  </label>
                </div>

                {conflicto !== null && fecha && hora && (
                  <div
                    className={`flex items-start gap-2 px-4 py-3 rounded text-sm ${
                      conflicto.conflicto ? 'bg-red-50 border border-red-200 text-red-700' : 'bg-emerald-50 border border-emerald-200 text-emerald-700'
                    }`}
                  >
                    <span>{conflicto.conflicto ? '⚠️' : '✓'}</span>
                    {conflicto.conflicto ? (
                      <span>
                        <strong>Sin cupo disponible</strong> — solo quedan <strong>{conflicto.disponibles} personas</strong> de
                        capacidad en ese horario. Reduce el número de personas o elige otra hora.
                      </span>
                    ) : (
                      <span>Horario disponible — quedan <strong>{conflicto.disponibles} lugares</strong> en esta franja.</span>
                    )}
                  </div>
                )}

                <label className={labelClass}>
                  Notas especiales (alergias, ocasiones especiales, etc.)
                  <textarea
                    className={`${inputClass} min-h-20 resize-none`}
                    placeholder="Ej: cumpleaños, alergia a mariscos, silla para bebé..."
                    value={nota}
                    onChange={e => setNota(e.target.value)}
                  />
                </label>

                <button
                  type="submit"
                  disabled={!!conflicto?.conflicto}
                  className="bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs uppercase tracking-widest py-3.5 rounded transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Confirmar Reserva
                </button>
              </form>

              <div className="bg-white rounded-lg border border-gray-200 p-6 h-fit">
                <h2 className="font-semibold text-stone-900 mb-4">Disponibilidad</h2>
                <CalendarioReservas reservas={reservas} modoCompacto diaSeleccionado={fecha} onDiaClick={setFecha} />
                <p className="text-xs text-gray-400 mt-4">Haz clic en un día para seleccionar la fecha de reserva.</p>
              </div>
            </div>
          </div>
        )}

        {/* ── CALENDARIO ── */}
        {tab === 'calendario' && (
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <p className="text-sm text-gray-500 mb-6">
              Consulta la disponibilidad del restaurante. Los días coloreados tienen reservas activas. Haz clic en
              cualquier día para ver el detalle de ocupación por horario.
            </p>
            <CalendarioReservas reservas={reservas} diaSeleccionado={diaCalendario} onDiaClick={setDiaCalendario} />
          </div>
        )}

        {/* ── PEDIDOS ── */}
        {tab === 'pedidos' && (
          <div className="grid md:grid-cols-[1fr_320px] gap-8">
            <div>
              {pedidoEnviado && (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-3 rounded mb-4 text-sm">
                  ✓ Pedido enviado a cocina. ¡Buen provecho!
                </div>
              )}
              <div className="flex flex-wrap gap-2 mb-6">
                {CATEGORIAS.map(c => (
                  <button
                    key={c}
                    onClick={() => setCatFiltro(c)}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                      catFiltro === c ? 'bg-stone-900 text-white border-stone-900' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {menuFiltrado.map(plato => {
                  const enCarrito = carrito.find(i => i.id === plato.id)
                  return (
                    <div key={plato.id} className="bg-white rounded-lg border border-gray-200 overflow-hidden flex flex-col">
                      <img src={plato.img} alt={plato.nombre} className="w-full h-32 object-cover" />
                      <div className="p-4 flex flex-col gap-1 flex-1">
                        <span className="text-[10px] uppercase tracking-wide text-amber-600 font-semibold">{plato.categoria}</span>
                        <h3 className="font-semibold text-sm text-stone-900">{plato.nombre}</h3>
                        <div className="flex items-center justify-between mt-auto pt-3">
                          <span className="font-bold text-stone-900">S/ {plato.precio}</span>
                          {enCarrito ? (
                            <div className="flex items-center gap-2">
                              <button onClick={() => quitarCarrito(plato.id)} className="w-7 h-7 rounded-full border border-gray-300 hover:bg-gray-100">−</button>
                              <span className="w-4 text-center text-sm font-semibold">{enCarrito.cantidad}</span>
                              <button onClick={() => agregarCarrito(plato)} className="w-7 h-7 rounded-full border border-gray-300 hover:bg-gray-100">+</button>
                            </div>
                          ) : (
                            <button
                              onClick={() => agregarCarrito(plato)}
                              className="text-xs font-semibold bg-stone-900 text-white px-3 py-1.5 rounded hover:bg-stone-700"
                            >
                              + Agregar
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <aside className="bg-white rounded-lg border border-gray-200 p-6 h-fit">
              <h2 className="font-semibold text-stone-900 mb-4">Mi Pedido</h2>
              {carrito.length === 0 ? (
                <p className="text-sm text-gray-400">Aún no has agregado platos</p>
              ) : (
                <>
                  <div className="flex flex-col gap-3 mb-4">
                    {carrito.map(item => (
                      <div key={item.id} className="flex items-center gap-3">
                        <img src={item.img} alt={item.nombre} className="w-10 h-10 object-cover rounded" />
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium truncate">{item.nombre}</div>
                          <div className="text-xs text-gray-400">S/ {item.precio} × {item.cantidad}</div>
                        </div>
                        <span className="text-sm font-semibold">S/ {item.precio * item.cantidad}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between border-t border-gray-200 pt-4 mb-4 font-bold text-stone-900">
                    <span>Total</span>
                    <span>S/ {totalCarrito}</span>
                  </div>
                  <button
                    onClick={enviarPedido}
                    className="w-full bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs uppercase tracking-widest py-3 rounded transition-colors"
                  >
                    Enviar Pedido
                  </button>
                </>
              )}
            </aside>
          </div>
        )}

        {/* ── HISTORIAL ── */}
        {tab === 'historial' && (
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            {misReservas.length === 0 ? (
              <p className="text-sm text-gray-400 p-6">Aún no tienes reservas. ¡Haz tu primera reserva!</p>
            ) : (
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 text-left text-xs text-gray-500 uppercase">
                    <th className="px-4 py-3">ID</th>
                    <th className="px-4 py-3">Fecha</th>
                    <th className="px-4 py-3">Hora</th>
                    <th className="px-4 py-3">Personas</th>
                    <th className="px-4 py-3">Nota</th>
                    <th className="px-4 py-3">Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {misReservas.map(r => (
                    <tr key={r.id} className="border-t border-gray-100">
                      <td className="px-4 py-3 font-medium">{r.id}</td>
                      <td className="px-4 py-3">{r.fecha}</td>
                      <td className="px-4 py-3">{r.hora}</td>
                      <td className="px-4 py-3">{r.personas}</td>
                      <td className="px-4 py-3 text-gray-400 text-xs">{r.nota || '—'}</td>
                      <td className="px-4 py-3"><Badge tono={estadoTono(r.estado)}>{r.estado}</Badge></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </main>
    </div>
  )
}
