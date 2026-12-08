import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { User } from '@supabase/supabase-js'
import { AuthContext, type AuthState, type EstadoSesion } from './context'
import { leerPerfilLocal, traerPerfil, type Perfil } from './perfil'
import { abrirCuaderno, cerrarCuaderno } from '@/db/database'
import { supabase, usuarioGuardado } from '@/lib/supabase'

const USUARIO_LOCAL = 'local'

/**
 * Sesión offline-first:
 * - La sesión de Supabase queda guardada en el equipo. Sin internet, la app
 *   sigue abriendo con esa sesión aunque el token haya vencido; se renueva
 *   sola al volver la conexión.
 * - Con sesión se abre el cuaderno local de esa cuenta.
 * - Ingresar por primera vez o registrarse sí exige internet.
 * - Solo "Cerrar sesión" (evento SIGNED_OUT) saca al docente.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [estado, setEstado] = useState<EstadoSesion>('cargando')
  const [user, setUser] = useState<User | null>(null)
  const [userId, setUserId] = useState<string | null>(null)
  const [perfil, setPerfil] = useState<Perfil | null>(null)
  const [recuperandoClave, setRecuperandoClave] = useState(false)

  const cargarPerfil = useCallback(async (id: string) => {
    const db = abrirCuaderno(id)
    const local = await leerPerfilLocal(db)
    if (local) setPerfil(local)
    const remoto = await traerPerfil(db, id)
    if (remoto) setPerfil(remoto)
  }, [])

  useEffect(() => {
    // Sin servidor configurado: cuaderno local de desarrollo.
    if (!supabase) {
      abrirCuaderno(USUARIO_LOCAL)
      setUserId(USUARIO_LOCAL)
      setEstado('con-sesion')
      return
    }

    let idActual: string | null = null

    const aplicar = (u: User | null) => {
      if (u) {
        setUser(u)
        if (u.id !== idActual) {
          idActual = u.id
          setPerfil(null)
          abrirCuaderno(u.id)
          setUserId(u.id)
          // Fuera del callback de Supabase, para no bloquear su cola interna.
          setTimeout(() => void cargarPerfil(u.id), 0)
        }
        setEstado('con-sesion')
      } else {
        idActual = null
        cerrarCuaderno()
        setUser(null)
        setUserId(null)
        setPerfil(null)
        setEstado('sin-sesion')
      }
    }

    const { data } = supabase.auth.onAuthStateChange((evento, session) => {
      if (evento === 'PASSWORD_RECOVERY') setRecuperandoClave(true)
      if (evento === 'SIGNED_OUT') {
        setRecuperandoClave(false)
        aplicar(null)
        return
      }
      // Sin sesión válida (p. ej. token vencido sin internet): usa la guardada en el equipo.
      aplicar(session?.user ?? usuarioGuardado())
    })

    // Al recuperar la conexión, actualiza el perfil.
    const alConectar = () => {
      if (idActual) void cargarPerfil(idActual)
    }
    window.addEventListener('online', alConectar)

    return () => {
      data.subscription.unsubscribe()
      window.removeEventListener('online', alConectar)
    }
  }, [cargarPerfil])

  const refrescarPerfil = useCallback(async () => {
    if (userId && supabase) await cargarPerfil(userId)
  }, [userId, cargarPerfil])

  const cerrarSesion = useCallback(async () => {
    if (!supabase) return
    // scope 'local': cierra solo en este equipo y funciona aunque no haya internet.
    const { error } = await supabase.auth.signOut({ scope: 'local' })
    // Si el servidor no respondió, igual se borra la sesión del equipo.
    if (error) localStorage.removeItem('cuaderno-sesion')
    setRecuperandoClave(false)
    cerrarCuaderno()
    setUser(null)
    setUserId(null)
    setPerfil(null)
    setEstado('sin-sesion')
  }, [])

  const value = useMemo<AuthState>(
    () => ({
      estado,
      user,
      userId,
      perfil,
      modoLocal: !supabase,
      recuperandoClave,
      setPerfil,
      refrescarPerfil,
      cerrarSesion,
    }),
    [estado, user, userId, perfil, recuperandoClave, refrescarPerfil, cerrarSesion],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
