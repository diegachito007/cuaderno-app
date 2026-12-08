import { getMeta, setMeta } from '@/db/meta'
import type { CuadernoDB } from '@/db/database'
import { supabase } from '@/lib/supabase'

export interface Perfil {
  id: string
  correo: string
  nombres: string
  apellidos: string
}

const CLAVE = 'perfil'

/** Perfil guardado en el cuaderno local, para mostrarlo sin conexión. */
export function leerPerfilLocal(db: CuadernoDB): Promise<Perfil | undefined> {
  return getMeta<Perfil>(db, CLAVE)
}

/** Trae el perfil del servidor y lo guarda en local. Devuelve null si no hay conexión o falla. */
export async function traerPerfil(db: CuadernoDB, userId: string): Promise<Perfil | null> {
  if (!supabase) return null
  const { data, error } = await supabase
    .from('perfiles')
    .select('id, correo, nombres, apellidos')
    .eq('id', userId)
    .maybeSingle()
  if (error || !data) return null
  await setMeta(db, CLAVE, data)
  return data
}

/** Actualiza nombres y apellidos (requiere conexión). */
export async function actualizarPerfil(
  db: CuadernoDB,
  userId: string,
  cambios: Pick<Perfil, 'nombres' | 'apellidos'>,
): Promise<Perfil> {
  if (!supabase) throw new Error('El servidor no está configurado.')
  const { data, error } = await supabase
    .from('perfiles')
    .update({ nombres: cambios.nombres.trim(), apellidos: cambios.apellidos.trim() })
    .eq('id', userId)
    .select('id, correo, nombres, apellidos')
    .single()
  if (error) throw error
  await setMeta(db, CLAVE, data)
  return data
}

export function nombreVisible(perfil: Perfil | null | undefined, correoRespaldo = ''): string {
  const nombre = [perfil?.nombres, perfil?.apellidos].filter(Boolean).join(' ').trim()
  return nombre || perfil?.correo || correoRespaldo
}
