import Dexie, { type EntityTable } from 'dexie'
import type { ChangeEntry, MetaEntry } from './types'

/**
 * Base local del cuaderno (IndexedDB). La app lee y escribe siempre aquí.
 *
 * Cada hito agrega sus tablas con una nueva versión del esquema
 * (this.version(2).stores({...})). Nunca se modifica una versión ya publicada.
 */
export class CuadernoDB extends Dexie {
  meta!: EntityTable<MetaEntry, 'key'>
  changes!: EntityTable<ChangeEntry, 'seq'>

  constructor() {
    super('cuaderno')

    this.version(1).stores({
      meta: 'key',
      changes: '++seq, table, recordId, at',
    })
  }
}

export const db = new CuadernoDB()
