/**
 * Metadatos que lleva TODO registro del cuaderno (requisito RNF-02).
 * Aunque la sincronización en la nube llega en la fase 1b, los datos nacen
 * listos para fusionarse entre equipos, sin migraciones posteriores.
 */
export interface SyncMeta {
  /** Identificador interno UUID v7. */
  id: string
  /** Última edición, en milisegundos (reloj del dispositivo). */
  updatedAt: number
  /** Equipo que hizo la última edición. Desempata choques con la misma hora. */
  updatedBy: string
  /** Marca de borrado: el registro no se elimina para que no reaparezca al fusionar. */
  deletedAt: number | null
}

/** Valor que se guarda en la tabla de configuración local. */
export interface MetaEntry {
  key: string
  value: unknown
}

export type ChangeOp = 'put' | 'delete'

/**
 * Bitácora de cambios pendientes de respaldar.
 * "Subir respaldo" (fase 1b) y el archivo de respaldo (H9) empaquetan desde aquí.
 */
export interface ChangeEntry {
  /** Autoincremental local. */
  seq?: number
  table: string
  recordId: string
  op: ChangeOp
  at: number
}
