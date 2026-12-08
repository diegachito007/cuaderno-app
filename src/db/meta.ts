import { db } from './database'
import { uuidv7 } from '@/lib/ids'

export async function getMeta<T>(key: string): Promise<T | undefined> {
  const entry = await db.meta.get(key)
  return entry?.value as T | undefined
}

export async function setMeta(key: string, value: unknown): Promise<void> {
  await db.meta.put({ key, value })
}

/**
 * Identificador de este equipo. Se crea la primera vez y no cambia.
 * En la fase 1b se registra en el servidor (máximo tres por docente).
 */
export async function getDeviceId(): Promise<string> {
  return db.transaction('rw', db.meta, async () => {
    const existing = await getMeta<string>('deviceId')
    if (existing) return existing
    const id = uuidv7()
    await setMeta('deviceId', id)
    return id
  })
}

/** Cuenta las aperturas de la app. Sirve en el diagnóstico para comprobar que los datos persisten. */
export async function registerAppOpen(): Promise<number> {
  return db.transaction('rw', db.meta, async () => {
    const count = ((await getMeta<number>('appOpens')) ?? 0) + 1
    await setMeta('appOpens', count)
    await setMeta('lastOpenAt', Date.now())
    return count
  })
}
