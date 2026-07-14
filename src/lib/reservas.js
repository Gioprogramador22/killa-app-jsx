import { CAPACIDAD_MAX } from '../data/reservas'

/** Total de personas reservadas en una fecha+hora, sin contar canceladas. */
export function ocupacionEnHorario(reservas, fecha, hora) {
  return reservas
    .filter(r => r.fecha === fecha && r.hora === hora && r.estado !== 'Cancelada')
    .reduce((sum, r) => sum + r.personas, 0)
}

/** Total de personas reservadas en un día completo, sin contar canceladas. */
export function ocupacionDia(reservas, fecha) {
  return reservas
    .filter(r => r.fecha === fecha && r.estado !== 'Cancelada')
    .reduce((sum, r) => sum + r.personas, 0)
}

/**
 * Verifica si hay cupo suficiente para una nueva reserva.
 * Devuelve si hay conflicto y cuántas personas caben todavía.
 */
export function verificarConflicto(reservas, fecha, hora, personas, excluirId) {
  const ocupado = reservas
    .filter(r => r.fecha === fecha && r.hora === hora && r.estado !== 'Cancelada' && r.id !== excluirId)
    .reduce((sum, r) => sum + r.personas, 0)
  const disponibles = CAPACIDAD_MAX - ocupado
  return { conflicto: personas > disponibles, disponibles }
}

/** Genera un nuevo ID correlativo a partir del máximo existente en la lista. */
export function nuevoIdReserva(reservas) {
  const max = reservas.reduce((m, r) => {
    const n = Number(r.id.replace('R-', ''))
    return Number.isFinite(n) ? Math.max(m, n) : m
  }, 0)
  return `R-${String(max + 1).padStart(3, '0')}`
}
