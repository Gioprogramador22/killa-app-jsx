import { useEffect, useState } from 'react'

/**
 * Igual que useState, pero lee el valor inicial de localStorage y
 * guarda cada cambio automáticamente. Si localStorage no está
 * disponible o el valor guardado es inválido, cae al valor por defecto.
 */
export function useLocalStorage(key, valorInicial) {
  const [valor, setValor] = useState(() => {
    try {
      const guardado = window.localStorage.getItem(key)
      return guardado !== null ? JSON.parse(guardado) : valorInicial
    } catch {
      return valorInicial
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(valor))
    } catch {
      // localStorage no disponible (modo privado, cuota llena, etc.) — se ignora
    }
  }, [key, valor])

  return [valor, setValor]
}
