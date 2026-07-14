import { useMemo, useState } from 'react'
import { CAPACIDAD_MAX, HORAS } from '../../data/reservas'
import { ocupacionEnHorario } from '../../lib/reservas'

const DIAS_SEMANA = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb']
const MESES = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
]

function padFecha(y, m, d) {
  return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
}

function colorOcupacion(personas) {
  const pct = personas / CAPACIDAD_MAX
  if (pct === 0) return ''
  if (pct < 0.4) return 'bg-emerald-100 text-emerald-800 border-emerald-200'
  if (pct < 0.8) return 'bg-amber-100 text-amber-800 border-amber-200'
  return 'bg-red-100 text-red-800 border-red-200'
}

export default function CalendarioReservas({ reservas, onDiaClick, diaSeleccionado, modoCompacto }) {
  const hoy = new Date()
  const [mes, setMes] = useState(hoy.getMonth())
  const [anio, setAnio] = useState(hoy.getFullYear())

  const { resumenDias, detalleHorario } = useMemo(() => {
    const porDia = {}
    const porHorario = {}
    reservas.forEach(r => {
      if (r.estado === 'Cancelada') return
      porDia[r.fecha] = (porDia[r.fecha] || 0) + r.personas
      porHorario[`${r.fecha}_${r.hora}`] = (porHorario[`${r.fecha}_${r.hora}`] || 0) + r.personas
    })
    return { resumenDias: porDia, detalleHorario: porHorario }
  }, [reservas])

  const primerDia = new Date(anio, mes, 1).getDay()
  const diasEnMes = new Date(anio, mes + 1, 0).getDate()
  const celdas = [
    ...Array(primerDia).fill(null),
    ...Array.from({ length: diasEnMes }, (_, i) => i + 1),
  ]
  while (celdas.length % 7 !== 0) celdas.push(null)

  function navMes(delta) {
    let m = mes + delta
    let a = anio
    if (m < 0) { m = 11; a-- }
    if (m > 11) { m = 0; a++ }
    setMes(m)
    setAnio(a)
  }

  const hoyStr = padFecha(hoy.getFullYear(), hoy.getMonth(), hoy.getDate())
  const reservasDiaSeleccionado = diaSeleccionado ? reservas.filter(r => r.fecha === diaSeleccionado) : []

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <button onClick={() => navMes(-1)} className="w-8 h-8 flex items-center justify-center border border-gray-300 hover:bg-gray-100 rounded text-lg">‹</button>
        <h3 className="font-semibold text-gray-800">{MESES[mes]} {anio}</h3>
        <button onClick={() => navMes(1)} className="w-8 h-8 flex items-center justify-center border border-gray-300 hover:bg-gray-100 rounded text-lg">›</button>
      </div>

      {!modoCompacto && (
        <div className="flex flex-wrap gap-3 mb-4 text-xs">
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-emerald-200 rounded-sm inline-block" /> Baja ocupación</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-amber-200 rounded-sm inline-block" /> Media ocupación</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 bg-red-200 rounded-sm inline-block" /> Alta ocupación</span>
        </div>
      )}

      <div className="grid grid-cols-7 gap-1 mb-1">
        {DIAS_SEMANA.map(d => (
          <div key={d} className="text-center text-[11px] font-semibold text-gray-400 py-1">{d}</div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {celdas.map((dia, i) => {
          if (!dia) return <div key={i} />
          const fecha = padFecha(anio, mes, dia)
          const personas = resumenDias[fecha] || 0
          const esHoy = fecha === hoyStr
          const esSeleccionado = fecha === diaSeleccionado

          return (
            <button
              key={i}
              onClick={() => onDiaClick?.(fecha)}
              disabled={!onDiaClick}
              title={personas > 0 ? `${personas} personas reservadas` : 'Sin reservas'}
              className={[
                'aspect-square flex flex-col items-center justify-center rounded border text-xs relative',
                personas > 0 ? colorOcupacion(personas) : 'bg-white border-gray-100 text-gray-700',
                esHoy ? 'ring-2 ring-stone-900' : '',
                esSeleccionado ? 'bg-stone-900! text-white border-stone-900' : '',
                onDiaClick ? 'cursor-pointer hover:opacity-80' : 'cursor-default',
              ].join(' ')}
              style={esSeleccionado ? { background: '#1a1209', color: '#fff', borderColor: '#1a1209' } : undefined}
            >
              <span className="font-semibold">{dia}</span>
              {personas > 0 && !modoCompacto && <span className="text-[9px] leading-none mt-0.5">{personas}p</span>}
              {personas > 0 && modoCompacto && <span className="w-1 h-1 rounded-full bg-current mt-0.5" />}
            </button>
          )
        })}
      </div>

      {diaSeleccionado && !modoCompacto && (
        <div className="mt-6 border-t border-gray-200 pt-4">
          <h4 className="text-sm font-semibold text-gray-700 mb-3">Ocupación — {diaSeleccionado}</h4>
          {reservasDiaSeleccionado.length === 0 ? (
            <p className="text-sm text-gray-400">Sin reservas para este día</p>
          ) : (
            <div className="space-y-2">
              {HORAS.map(hora => {
                const ocup = detalleHorario[`${diaSeleccionado}_${hora}`] || 0
                const pct = Math.min((ocup / CAPACIDAD_MAX) * 100, 100)
                const rsv = reservasDiaSeleccionado.filter(r => r.hora === hora && r.estado !== 'Cancelada')
                return (
                  <div key={hora} className="flex items-center gap-3 text-xs">
                    <span className="w-12 text-gray-500 font-medium">{hora}</span>
                    <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${pct}%`, background: pct >= 80 ? '#ef4444' : pct >= 40 ? '#f59e0b' : '#22c55e' }}
                      />
                    </div>
                    <span className="w-14 text-right text-gray-500">{ocup}/{CAPACIDAD_MAX}</span>
                    {rsv.length > 0 && (
                      <div className="hidden md:flex gap-1 flex-wrap">
                        {rsv.map(r => (
                          <span key={r.id} className="bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded">
                            {r.cliente.split(' ')[0]} ({r.personas}p)
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
