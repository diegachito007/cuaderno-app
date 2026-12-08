import { createContext, useContext } from 'react'
import type { User } from '@supabase/supabase-js'
import type { Perfil } from './perfil'

export type EstadoSesion = 'cargando' | 'sin-sesion' | 'con-sesion'

export interface AuthState {
  estado: EstadoSesion
  user: User | null
  /** Id con el que se abrió el cuaderno local ('local' si no hay servidor configurado). */
  userId: string | null
  perfil: Perfil | null
  /** Sin Supabase configurado: la app funciona solo en local (útil en desarrollo). */
  modoLocal: boolean
  /** El enlace del correo para cambiar la contraseña abrió una sesión de recuperación. */
  recuperandoClave: boolean
  setPerfil: (perfil: Perfil) => void
  refrescarPerfil: () => Promise<void>
  cerrarSesion: () => Promise<void>
}

export const AuthContext = createContext<AuthState | null>(null)

export function useAuth(): AuthState {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth debe usarse dentro de <AuthProvider>.')
  return ctx
}
