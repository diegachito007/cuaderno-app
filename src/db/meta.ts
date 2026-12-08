import type { EntityTable } from 'dexie'
import { equipoDb } from './database'
import type { MetaEntry } from './types'
import { uuidv7 } from '@/lib/ids'

type ConMeta = { meta: EntityTable<MetaEntry, 'key'> }

export async function getMeta<T>(db: ConMeta, key: string): Promise<T | undefined> {
  const entry = await db.meta.get(key)
  return entry?.value as T | undefined
}

export async function setMeta(db: ConMeta, key: string, value: unknown): Promise<void> {
  await db.meta.put({ key, value })
}

/**
 * Identificador de este equipo. Se crea la primera vez y no cambia.
 * En la fase 1b se registra en el servidor (máximo tres por docente).
 */
export async function getDeviceId(): Promise<string> {
  return equipoDb.transaction('rw', equipoDb.meta, async () => {
    const existing = await getMeta<string>(equipoDb, 'deviceId')
    if (existing) return existing
    const id = uuidv7()
    await setMeta(equipoDb, 'deviceId', id)
    return id
  })
}

/** Cuenta las aperturas de la app. Sirve en el diagnóstico para comprobar que los datos persisten. */
export async function registerAppOpen(): Promise<number> {
  return equipoDb.transaction('rw', equipoDb.meta, async () => {
    const count = ((await getMeta<number>(equipoDb, 'appOpens')) ?? 0) + 1
    await setMeta(equipoDb, 'appOpens', count)
    await setMeta(equipoDb, 'lastOpenAt', Date.now())
    return count
  })
}
