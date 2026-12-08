import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from './context'
import { PantallaCarga } from '@/components/PantallaCarga'

/** Protege las pantallas del cuaderno: sin sesión, manda a ingresar. */
export function RequireAuth() {
  const { estado, recuperandoClave } = useAuth()
  const location = useLocation()

  if (estado === 'cargando') return <PantallaCarga />
  if (estado === 'sin-sesion') {
    return <Navigate to="/ingresar" replace state={{ desde: location.pathname }} />
  }
  // El enlace de recuperación abre sesión: primero debe elegir la nueva contraseña.
  if (recuperandoClave) return <Navigate to="/restablecer" replace />
  return <Outlet />
}
