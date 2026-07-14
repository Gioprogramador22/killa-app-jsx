// Credenciales mock (sin backend)
const CREDENCIALES = {
  'user@killa.com': {
    password: 'user123',
    user: { nombre: 'Carlos Mendoza', email: 'user@killa.com', role: 'user' },
  },
  'admin@killa.com': {
    password: 'admin123',
    user: { nombre: 'Chef Administrador', email: 'admin@killa.com', role: 'admin' },
  },
}

export function login(email, password) {
  const entry = CREDENCIALES[email.toLowerCase().trim()]
  if (entry && entry.password === password) return entry.user
  return null
}
