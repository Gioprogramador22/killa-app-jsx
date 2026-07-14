export default function Sidebar({
  nombre,
  rol,
  rolColor = '#b8a99a',
  esAdmin,
  items,
  tabActivo,
  onCambiarTab,
  onLogout,
}) {
  return (
    <aside className="w-64 shrink-0 bg-[#141210] text-white flex flex-col p-6 min-h-screen">
      <div
        className="text-xl font-black tracking-widest uppercase mb-1"
        style={{ fontFamily: 'Georgia, serif', letterSpacing: '0.25em' }}
      >
        KILLA
      </div>
      {esAdmin && (
        <div className="text-amber-400 text-[11px] uppercase tracking-widest font-semibold mb-6">Panel Admin</div>
      )}
      {!esAdmin && <div className="mb-6" />}

      <div className="flex items-center gap-3 mb-8 pb-6 border-b border-white/10">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shrink-0"
          style={{ background: esAdmin ? '#d4a017' : '#3a332a', color: esAdmin ? '#000' : '#fff' }}
        >
          {nombre[0]}
        </div>
        <div className="min-w-0">
          <div className="text-sm font-semibold truncate">{nombre}</div>
          <div className="text-xs" style={{ color: rolColor }}>{rol}</div>
        </div>
      </div>

      <nav className="flex-1 flex flex-col gap-1">
        {items.map(item => (
          <button
            key={item.key}
            onClick={() => onCambiarTab(item.key)}
            className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded text-sm text-left transition-colors ${
              tabActivo === item.key ? 'bg-amber-500 text-black font-semibold' : 'text-white/70 hover:bg-white/5 hover:text-white'
            }`}
          >
            <span className="flex items-center gap-2">
              <span>{item.icon}</span> {item.label}
            </span>
            {!!item.badge && (
              <span className="bg-red-500 text-white text-[10px] font-bold rounded-full px-1.5 py-0.5 leading-none">
                {item.badge}
              </span>
            )}
          </button>
        ))}
      </nav>

      <button
        onClick={onLogout}
        className="mt-6 text-white/50 hover:text-white text-sm text-left px-3 py-2 transition-colors"
      >
        ← Cerrar sesión
      </button>
    </aside>
  )
}
