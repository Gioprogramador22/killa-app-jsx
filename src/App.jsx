import { useState } from 'react'
import { useLocalStorage } from './hooks/useLocalStorage'
import { RESERVAS_INICIALES } from './data/reservas'
import { MENU_INICIAL } from './data/menu'
import { PEDIDOS_INICIALES } from './data/pedidos'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import UserDashboard from './pages/UserDashboard'
import AdminDashboard from './pages/AdminDashboard'

export default function App() {
  // ── Estado persistido en localStorage ──
  const [session, setSession] = useLocalStorage('killa_session', null)
  const [reservas, setReservas] = useLocalStorage('killa_reservas', RESERVAS_INICIALES)
  const [menu, setMenu] = useLocalStorage('killa_menu', MENU_INICIAL)
  const [pedidos, setPedidos] = useLocalStorage('killa_pedidos', PEDIDOS_INICIALES)

  // ── Navegación simple por estado (sin router) ──
  const [pagina, setPagina] = useState('home')

  function handleLogin(user) {
    setSession(user)
    setPagina('panel')
  }

  function handleLogout() {
    setSession(null)
    setPagina('home')
  }

  function agregarReserva(r) {
    setReservas(prev => [...prev, r])
  }

  function cambiarEstadoReserva(id, estado) {
    setReservas(prev => prev.map(r => (r.id === id ? { ...r, estado } : r)))
  }

  function togglePlato(id) {
    setMenu(prev => prev.map(p => (p.id === id ? { ...p, activo: !p.activo } : p)))
  }

  function cambiarEstadoPedido(id, estado) {
    setPedidos(prev => prev.map(p => (p.id === id ? { ...p, estado } : p)))
  }

  if (pagina === 'login') {
    return <LoginPage onLogin={handleLogin} onBack={() => setPagina('home')} />
  }

  if (pagina === 'panel' && session) {
    return session.role === 'admin' ? (
      <AdminDashboard
        user={session}
        reservas={reservas}
        menu={menu}
        pedidos={pedidos}
        onCambiarEstado={cambiarEstadoReserva}
        onTogglePlato={togglePlato}
        onCambiarEstadoPedido={cambiarEstadoPedido}
        onLogout={handleLogout}
      />
    ) : (
      <UserDashboard
        user={session}
        reservas={reservas}
        menu={menu}
        onAgregarReserva={agregarReserva}
        onLogout={handleLogout}
      />
    )
  }

  return (
    <HomePage
      session={session}
      menu={menu}
      onIrALogin={() => setPagina('login')}
      onIrAlPanel={() => setPagina('panel')}
    />
  )
}
