import { createClient, type SupabaseClient, type User } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

/** Dónde guarda Supabase la sesión en el equipo. */
const CLAVE_SESION = 'cuaderno-sesion'

/**
 * Cliente de Supabase. Solo se usa para lo que exige internet
 * (cuenta, licencia, catálogo y respaldos). El cuaderno nunca depende de él para funcionar.
 * Si faltan las variables de entorno, la app sigue abriendo en modo local.
 */
export const supabase: SupabaseClient | null =
  url && anonKey
    ? createClient(url, anonKey, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
          storageKey: CLAVE_SESION,
        },
      })
    : null

export const isSupabaseConfigured = supabase !== null

/** Google solo aparece cuando está configurado en el panel de Supabase. */
export const googleHabilitado = import.meta.env.VITE_AUTH_GOOGLE === 'true'

/**
 * Usuario de la sesión guardada en el equipo, aunque su token haya vencido.
 * Sin internet, Supabase no puede renovar el token y puede no devolver la sesión;
 * con esto el docente sigue entrando a su cuaderno local.
 */
export function usuarioGuardado(): User | null {
  try {
    const raw = localStorage.getItem(CLAVE_SESION)
    if (!raw) return null
    const parsed = JSON.parse(raw) as { user?: User } | null
    return parsed?.user?.id ? parsed.user : null
  } catch {
    return null
  }
}
