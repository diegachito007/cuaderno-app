/**
 * Identificadores UUID v7: los primeros 48 bits son la hora en milisegundos,
 * así que se ordenan por fecha de creación y no chocan entre dispositivos.
 * Cada registro del cuaderno usa uno como identificador interno.
 */
export function uuidv7(now: number = Date.now()): string {
  const bytes = new Uint8Array(16)
  crypto.getRandomValues(bytes)

  // 48 bits de marca de tiempo (big-endian)
  let ts = now
  for (let i = 5; i >= 0; i--) {
    bytes[i] = ts & 0xff
    ts = Math.floor(ts / 256)
  }

  bytes[6] = (bytes[6]! & 0x0f) | 0x70 // versión 7
  bytes[8] = (bytes[8]! & 0x3f) | 0x80 // variante RFC 4122

  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`
}

/** Extrae la hora de creación de un UUID v7. */
export function uuidv7Time(id: string): number {
  return parseInt(id.replace(/-/g, '').slice(0, 12), 16)
}
