import { useState } from 'react'
import { login } from '../lib/auth'

export default function LoginPage({ onLogin, onBack }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError('')
    setTimeout(() => {
      const user = login(email, password)
      if (user) {
        onLogin(user)
      } else {
        setError('Correo o contraseña incorrectos')
      }
      setLoading(false)
    }, 500)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-6 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at 20% 50%, rgba(212,160,23,.08), transparent 60%)' }}
      />

      <div className="relative z-10 w-full max-w-md bg-[#141210] border border-white/10 p-10">
        <button onClick={onBack} className="text-white/50 hover:text-amber-400 text-sm mb-8 transition-colors">
          ← Volver al sitio
        </button>

        <div
          className="text-amber-400 text-2xl font-black tracking-widest uppercase mb-2"
          style={{ fontFamily: 'Georgia, serif', letterSpacing: '0.25em' }}
        >
          KILLA
        </div>
        <h1 className="text-white text-xl font-bold mb-1">Iniciar sesión</h1>
        <p className="text-white/50 text-sm mb-8">Accede a tu cuenta para reservar y hacer pedidos</p>

        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
          <label className="flex flex-col gap-1.5 text-white/60 text-xs uppercase tracking-wide">
            Correo electrónico
            <input
              type="email"
              placeholder="correo@ejemplo.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              className="bg-white/5 border border-white/10 text-white px-4 py-3 text-sm outline-none focus:border-amber-500 transition-colors normal-case"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-white/60 text-xs uppercase tracking-wide">
            Contraseña
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              className="bg-white/5 border border-white/10 text-white px-4 py-3 text-sm outline-none focus:border-amber-500 transition-colors normal-case"
            />
          </label>

          {error && (
            <p className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-2.5 text-sm">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs uppercase tracking-widest py-3.5 mt-1 transition-colors disabled:opacity-60"
          >
            {loading ? 'Verificando...' : 'Entrar'}
          </button>
        </form>

        <div className="mt-8 p-4 bg-white/[0.03] border border-white/5 text-white/40 text-xs space-y-1">
          <p className="mb-1.5">Credenciales de prueba:</p>
          <code className="block">user@killa.com / user123</code>
          <code className="block">admin@killa.com / admin123</code>
        </div>
      </div>
    </div>
  )
}
