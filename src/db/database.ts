import Dexie, { type EntityTable } from 'dexie'
import type { ChangeEntry, MetaEntry } from './types'

/**
 * Base del EQUIPO: datos que no pertenecen a ningún docente
 * (identificador del equipo, aperturas de la app).
 *
 * Conserva el nombre y el esquema publicados en H0. La tabla `changes`
 * quedó de H0 y no se usa: una versión publicada no se modifica.
 */
export class EquipoDB extends Dexie {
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

export const equipoDb = new EquipoDB()

/**
 * Base del CUADERNO: una por cuenta (`cuaderno-u-<id de usuario>`).
 * Si dos docentes usan el mismo equipo, sus datos nunca se mezclan.
 *
 * Cada hito agrega sus tablas con una nueva versión del esquema
 * (this.version(2).stores({...})). Nunca se modifica una versión ya publicada.
 */
export class CuadernoDB extends Dexie {
  meta!: EntityTable<MetaEntry, 'key'>
  changes!: EntityTable<ChangeEntry, 'seq'>

  constructor(userId: string) {
    super(nombreCuaderno(userId))
    this.version(1).stores({
      meta: 'key',
      changes: '++seq, table, recordId, at',
    })
  }
}

export function nombreCuaderno(userId: string): string {
  return `cuaderno-u-${userId}`
}

let actual: CuadernoDB | null = null

/** Abre el cuaderno de la cuenta. Si ya estaba abierto, lo reutiliza. */
export function abrirCuaderno(userId: string): CuadernoDB {
  if (actual?.name === nombreCuaderno(userId)) return actual
  actual?.close()
  actual = new CuadernoDB(userId)
  return actual
}

/** Cierra el cuaderno al salir de la cuenta. Los datos quedan en el equipo. */
export function cerrarCuaderno(): void {
  actual?.close()
  actual = null
}

/** Cuaderno abierto. Solo se llama dentro de las pantallas protegidas por la sesión. */
export function getCuaderno(): CuadernoDB {
  if (!actual) throw new Error('El cuaderno no está abierto: inicia sesión primero.')
  return actual
}
