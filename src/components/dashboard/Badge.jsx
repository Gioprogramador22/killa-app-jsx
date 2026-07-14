const ESTILOS = {
  ok: 'bg-emerald-100 text-emerald-700',
  pending: 'bg-amber-100 text-amber-700',
  cancel: 'bg-red-100 text-red-700',
  admin: 'bg-stone-800 text-white',
}

export default function Badge({ tono, children }) {
  return (
    <span className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-semibold ${ESTILOS[tono]}`}>
      {children}
    </span>
  )
}
