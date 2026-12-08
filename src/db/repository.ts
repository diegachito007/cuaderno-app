import type { Table } from 'dexie'
import { getCuaderno } from './database'
import { getDeviceId } from './meta'
import type { SyncMeta } from './types'
import { uuidv7 } from '@/lib/ids'

/**
 * Única puerta de escritura para los registros del cuaderno.
 * Cada escritura actualiza los metadatos de sincronización y anota el cambio
 * en la bitácora, dentro de la misma transacción.
 * La tabla debe pertenecer al cuaderno abierto (getCuaderno()).
 */

type Draft<T extends SyncMeta> = Omit<T, keyof SyncMeta> & Partial<Pick<T, 'id'>>

export async function saveRecord<T extends SyncMeta>(
  table: Table<T, string>,
  draft: Draft<T>,
): Promise<T> {
  const db = getCuaderno()
  const deviceId = await getDeviceId()
  const now = Date.now()
  const record = {
    ...draft,
    id: draft.id ?? uuidv7(now),
    updatedAt: now,
    updatedBy: deviceId,
    deletedAt: null,
  } as T

  await db.transaction('rw', table, db.changes, async () => {
    await table.put(record)
    await db.changes.add({ table: table.name, recordId: record.id, op: 'put', at: now })
  })
  return record
}

/** Borrado lógico: deja la marca para que el registro no reaparezca al fusionar. */
export async function softDelete<T extends SyncMeta>(table: Table<T, string>, id: string): Promise<void> {
  const db = getCuaderno()
  const deviceId = await getDeviceId()
  const now = Date.now()

  await db.transaction('rw', table, db.changes, async () => {
    const current = await table.get(id)
    if (!current || current.deletedAt) return
    await table.put({ ...current, deletedAt: now, updatedAt: now, updatedBy: deviceId })
    await db.changes.add({ table: table.name, recordId: id, op: 'delete', at: now })
  })
}

/** Cantidad de cambios sin respaldar (para el indicador "Tienes N cambios sin respaldar"). */
export function pendingChangesCount(): Promise<number> {
  return getCuaderno().changes.count()
}

/**
 * Regla de fusión: gana la edición más reciente; con la misma hora desempata el
 * identificador del equipo, para que todos los equipos lleguen al mismo resultado.
 */
export function isNewer(a: SyncMeta, b: SyncMeta): boolean {
  if (a.updatedAt !== b.updatedAt) return a.updatedAt > b.updatedAt
  return a.updatedBy > b.updatedBy
}
