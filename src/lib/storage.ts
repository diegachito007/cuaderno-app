/**
 * Almacenamiento persistente: pide al navegador que no borre la base local
 * cuando le falte espacio. Es clave en iPhone, donde el sistema puede borrar
 * datos de sitios no instalados.
 */
export interface StorageStatus {
  supported: boolean
  persisted: boolean
  usageBytes: number | null
  quotaBytes: number | null
}

export async function requestPersistentStorage(): Promise<boolean> {
  if (!navigator.storage?.persist) return false
  if (await navigator.storage.persisted()) return true
  return navigator.storage.persist()
}

export async function getStorageStatus(): Promise<StorageStatus> {
  if (!navigator.storage) {
    return { supported: false, persisted: false, usageBytes: null, quotaBytes: null }
  }
  const [persisted, estimate] = await Promise.all([
    navigator.storage.persisted?.() ?? Promise.resolve(false),
    navigator.storage.estimate?.() ?? Promise.resolve({} as StorageEstimate),
  ])
  return {
    supported: true,
    persisted,
    usageBytes: estimate.usage ?? null,
    quotaBytes: estimate.quota ?? null,
  }
}

export function formatBytes(bytes: number | null): string {
  if (bytes === null) return '—'
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 ** 2) return `${(bytes / 1024).toFixed(1)} KB`
  if (bytes < 1024 ** 3) return `${(bytes / 1024 ** 2).toFixed(1)} MB`
  return `${(bytes / 1024 ** 3).toFixed(2)} GB`
}

/** Si la app corre instalada (pantalla de inicio) y no en una pestaña del navegador. */
export function isInstalledApp(): boolean {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    // iOS Safari
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  )
}
