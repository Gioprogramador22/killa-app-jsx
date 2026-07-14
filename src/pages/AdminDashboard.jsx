import { useMemo, useState } from 'react'
import { CAPACIDAD_MAX } from '../data/reservas'
import { USUARIOS } from '../data/usuarios'
import { ocupacionDia } from '../lib/reservas'
import Sidebar from '../components/dashboard/Sidebar'
import CalendarioReservas from '../components/dashboard/CalendarioReservas'
import StatCard from '../components/dashboard/StatCard'
import Badge from '../components/dashboard/Badge'

const ESTADOS_PEDIDO = ['En cocina', 'Listo', 'Entregado']

function estadoTono(estado) {
  if (estado === 'Confirmada') return 'ok'
  if (estado === 'Cancelada') return 'cancel'
  return 'pending'
}

export default function AdminDashboard({
  user, reservas, menu, pedidos,
  onCambiarEstado, onTogglePlato, onCambiarEstadoPedido, onLogout,
}) {
  const [tab, setTab] = useState('overview')
  const [diaCalendario, setDiaCalendario] = useState('')
  const [filtroEstado, setFiltroEstado] = useState('Todos')
  const [filtroBusqueda, setFiltroBusqueda] = useState('')

  const stats = useMemo(() => {
    const hoyStr = new Date().toISOString().split('T')[0]
    return {
      hoy: reservas.filter(r => r.fecha === hoyStr && r.estado !== 'Cancelada').length,
      pendientes: reservas.filter(r => r.estado === 'Pendiente').length,
      confirmadas: reservas.filter(r => r.estado === 'Confirmada').length,
      personasHoy: ocupacionDia(reservas, hoyStr),
    }
  }, [reservas])

  const items = [
    { key: 'overview', icon: '📊', label: 'Resumen' },
    { key: 'calendario', icon: '🗓️', label: 'Calendario' },
    { key: 'reservas', icon: '📅', label: 'Gestionar Reservas', badge: stats.pendientes },
    { key: 'pedidos', icon: '🍽️', label: 'Pedidos (cocina)' },
    { key: 'menu', icon: '📋', label: 'Carta' },
    { key: 'usuarios', icon: '👥', label: 'Usuarios' },
  ]

  const reservasFiltradas = reservas.filter(r => {
    const matchEstado = filtroEstado === 'Todos' || r.estado === filtroEstado
    const matchBusqueda =
      r.cliente.toLowerCase().includes(filtroBusqueda.toLowerCase()) || r.fecha.includes(filtroBusqueda)
    return matchEstado && matchBusqueda
  })

  const inputClass = 'border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-amber-500 transition-colors'

  return (
    <div className="flex bg-[#f0f0f2] min-h-screen">
      <Sidebar
        nombre={user.nombre}
        rol="Administrador"
        rolColor="#d4a017"
        esAdmin
        items={items}
        tabActivo={tab}
        onCambiarTab={setTab}
        onLogout={onLogout}
      />

      <main className="flex-1 p-8 max-w-6xl">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-stone-900" style={{ fontFamily: 'Georgia, serif' }}>
            {tab === 'overview' && 'Panel de Control'}
            {tab === 'calendario' && 'Calendario de Reservas'}
            {tab === 'reservas' && 'Gestión de Reservas'}
            {tab === 'pedidos' && 'Pedidos en Tiempo Real'}
            {tab === 'menu' && 'Gestionar Carta'}
            {tab === 'usuarios' && 'Usuarios Registrados'}
          </h1>
          <span className="text-sm font-semibold bg-stone-900 text-white px-3 py-1.5 rounded-full">🔑 Administrador</span>
        </div>

        {/* ── RESUMEN ── */}
        {tab === 'overview' && (
          <div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <StatCard icon="📅" label="Reservas hoy" value={stats.hoy} color="#d4a017" />
              <StatCard icon="👥" label="Personas hoy" value={`${stats.personasHoy}/${CAPACIDAD_MAX}`} color="#3b82f6" />
              <StatCard icon="⏳" label="Pendientes" value={stats.pendientes} color="#e05a2b" />
              <StatCard icon="✓" label="Confirmadas" value={stats.confirmadas} color="#22c55e" />
            </div>

            <h2 className="font-semibold text-stone-900 mb-3">Reservas pendientes de confirmación</h2>
            <div className="flex flex-col gap-2 mb-8">
              {reservas.filter(r => r.estado === 'Pendiente').length === 0 ? (
                <p className="text-sm text-gray-400">No hay reservas pendientes.</p>
              ) : (
                reservas.filter(r => r.estado === 'Pendiente').map(r => (
                  <div key={r.id} className="bg-white border border-gray-200 rounded-lg p-4 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="font-semibold text-sm text-stone-900">{r.id} — {r.cliente}</div>
                      <div className="flex flex-wrap gap-3 text-xs text-gray-500 mt-1">
                        <span>📅 {r.fecha}</span>
                        <span>🕐 {r.hora}</span>
                        <span>👥 {r.personas} personas</span>
                        {r.nota && <span>📝 {r.nota}</span>}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => onCambiarEstado(r.id, 'Confirmada')}
                        className="text-xs font-semibold bg-emerald-500 hover:bg-emerald-600 text-white px-3 py-1.5 rounded"
                      >
                        ✓ Confirmar
                      </button>
                      <button
                        onClick={() => onCambiarEstado(r.id, 'Cancelada')}
                        className="text-xs font-semibold bg-red-500 hover:bg-red-600 text-white px-3 py-1.5 rounded"
                      >
                        ✗ Cancelar
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <h2 className="font-semibold text-stone-900 mb-3">Vista rápida del mes</h2>
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <CalendarioReservas
                reservas={reservas}
                modoCompacto
                diaSeleccionado={diaCalendario}
                onDiaClick={d => { setDiaCalendario(d); setTab('calendario') }}
              />
            </div>
          </div>
        )}

        {/* ── CALENDARIO ── */}
        {tab === 'calendario' && (
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <p className="text-sm text-gray-500 mb-6">
              Vista completa de ocupación. Haz clic en un día para ver las reservas y la carga por horario.
            </p>
            <CalendarioReservas reservas={reservas} diaSeleccionado={diaCalendario} onDiaClick={setDiaCalendario} />
          </div>
        )}

        {/* ── GESTIONAR RESERVAS ── */}
        {tab === 'reservas' && (
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <input
                placeholder="Buscar por cliente o fecha..."
                className={`${inputClass} max-w-xs`}
                value={filtroBusqueda}
                onChange={e => setFiltroBusqueda(e.target.value)}
              />
              <div className="flex flex-wrap gap-2">
                {['Todos', 'Pendiente', 'Confirmada', 'Cancelada'].map(f => (
                  <button
                    key={f}
                    onClick={() => setFiltroEstado(f)}
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                      filtroEstado === f ? 'bg-stone-900 text-white border-stone-900' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 text-left text-xs text-gray-500 uppercase">
                    <th className="px-4 py-3">ID</th>
                    <th className="px-4 py-3">Cliente</th>
                    <th className="px-4 py-3">Fecha</th>
                    <th className="px-4 py-3">Hora</th>
                    <th className="px-4 py-3">Pers.</th>
                    <th className="px-4 py-3">Nota</th>
                    <th className="px-4 py-3">Estado</th>
                    <th className="px-4 py-3">Acción</th>
                  </tr>
                </thead>
                <tbody>
                  {reservasFiltradas.length === 0 ? (
                    <tr><td colSpan={8} className="text-center text-gray-400 py-8">Sin resultados</td></tr>
                  ) : reservasFiltradas.map(r => (
                    <tr key={r.id} className="border-t border-gray-100">
                      <td className="px-4 py-3">{r.id}</td>
                      <td className="px-4 py-3 font-medium">{r.cliente}</td>
                      <td className="px-4 py-3">{r.fecha}</td>
                      <td className="px-4 py-3">{r.hora}</td>
                      <td className="px-4 py-3">{r.personas}</td>
                      <td className="px-4 py-3 text-gray-400 text-xs">{r.nota || '—'}</td>
                      <td className="px-4 py-3"><Badge tono={estadoTono(r.estado)}>{r.estado}</Badge></td>
                      <td className="px-4 py-3">
                        {r.estado === 'Pendiente' && (
                          <div className="flex gap-1.5">
                            <button onClick={() => onCambiarEstado(r.id, 'Confirmada')} className="w-7 h-7 rounded bg-emerald-500 hover:bg-emerald-600 text-white text-xs">✓</button>
                            <button onClick={() => onCambiarEstado(r.id, 'Cancelada')} className="w-7 h-7 rounded bg-red-500 hover:bg-red-600 text-white text-xs">✗</button>
                          </div>
                        )}
                        {r.estado === 'Confirmada' && (
                          <button onClick={() => onCambiarEstado(r.id, 'Cancelada')} className="text-xs font-semibold bg-red-500 hover:bg-red-600 text-white px-2.5 py-1 rounded">
                            Cancelar
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── PEDIDOS (KANBAN) ── */}
        {tab === 'pedidos' && (
          <div className="grid sm:grid-cols-3 gap-4">
            {ESTADOS_PEDIDO.map(estado => (
              <div key={estado} className="bg-gray-100 rounded-lg p-4">
                <h3 className="font-semibold text-sm text-stone-900 mb-3">{estado}</h3>
                <div className="flex flex-col gap-3">
                  {pedidos.filter(p => p.estado === estado).map(p => (
                    <div key={p.id} className="bg-white rounded-lg border border-gray-200 p-4">
                      <div className="text-xs font-semibold text-gray-500">Mesa {p.mesa} · {p.id}</div>
                      <div className="font-semibold text-sm text-stone-900 mt-1">{p.cliente}</div>
                      <div className="text-xs text-gray-500 mt-1">{p.items}</div>
                      <div className="font-bold text-stone-900 mt-2">S/ {p.total}</div>
                      {estado === 'En cocina' && (
                        <button
                          onClick={() => onCambiarEstadoPedido(p.id, 'Listo')}
                          className="mt-3 text-xs font-semibold bg-emerald-500 hover:bg-emerald-600 text-white px-3 py-1.5 rounded"
                        >
                          Marcar Listo
                        </button>
                      )}
                      {estado === 'Listo' && (
                        <button
                          onClick={() => onCambiarEstadoPedido(p.id, 'Entregado')}
                          className="mt-3 text-xs font-semibold bg-emerald-500 hover:bg-emerald-600 text-white px-3 py-1.5 rounded"
                        >
                          Entregar
                        </button>
                      )}
                    </div>
                  ))}
                  {pedidos.filter(p => p.estado === estado).length === 0 && (
                    <p className="text-xs text-gray-400">Sin pedidos</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* ── CARTA ── */}
        {tab === 'menu' && (
          <div className="bg-white rounded-lg border border-gray-200 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 text-left text-xs text-gray-500 uppercase">
                  <th className="px-4 py-3">Plato</th>
                  <th className="px-4 py-3">Categoría</th>
                  <th className="px-4 py-3">Precio</th>
                  <th className="px-4 py-3">Estado</th>
                  <th className="px-4 py-3">Acción</th>
                </tr>
              </thead>
              <tbody>
                {menu.map(p => (
                  <tr key={p.id} className={`border-t border-gray-100 ${!p.activo ? 'opacity-50' : ''}`}>
                    <td className="px-4 py-3 font-medium">{p.nombre}</td>
                    <td className="px-4 py-3">{p.categoria}</td>
                    <td className="px-4 py-3">S/ {p.precio}</td>
                    <td className="px-4 py-3"><Badge tono={p.activo ? 'ok' : 'cancel'}>{p.activo ? 'Activo' : 'Inactivo'}</Badge></td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => onTogglePlato(p.id)}
                        className={`text-xs font-semibold px-3 py-1.5 rounded text-white ${p.activo ? 'bg-red-500 hover:bg-red-600' : 'bg-emerald-500 hover:bg-emerald-600'}`}
                      >
                        {p.activo ? 'Desactivar' : 'Activar'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* ── USUARIOS ── */}
        {tab === 'usuarios' && (
          <div className="bg-white rounded-lg border border-gray-200 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 text-left text-xs text-gray-500 uppercase">
                  <th className="px-4 py-3">Nombre</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Rol</th>
                  <th className="px-4 py-3">Reservas</th>
                  <th className="px-4 py-3">Último acceso</th>
                </tr>
              </thead>
              <tbody>
                {USUARIOS.map(u => (
                  <tr key={u.id} className="border-t border-gray-100">
                    <td className="px-4 py-3 font-medium">{u.nombre}</td>
                    <td className="px-4 py-3 text-gray-500">{u.email}</td>
                    <td className="px-4 py-3"><Badge tono={u.rol === 'Administrador' ? 'admin' : 'pending'}>{u.rol}</Badge></td>
                    <td className="px-4 py-3">{u.reservas}</td>
                    <td className="px-4 py-3 text-gray-500">{u.ultimo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  )
}
