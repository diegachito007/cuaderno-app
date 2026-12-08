import { describe, expect, it } from 'vitest'
import { uuidv7, uuidv7Time } from './ids'

describe('uuidv7', () => {
  it('tiene formato UUID con versión 7 y variante RFC 4122', () => {
    const id = uuidv7()
    expect(id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/)
  })

  it('guarda la hora de creación', () => {
    const now = Date.UTC(2026, 11, 8, 15, 0, 0)
    expect(uuidv7Time(uuidv7(now))).toBe(now)
  })

  it('se ordena por fecha de creación', () => {
    const a = uuidv7(1_000)
    const b = uuidv7(2_000)
    expect(a < b).toBe(true)
  })

  it('no repite en 10 000 generaciones', () => {
    const set = new Set(Array.from({ length: 10_000 }, () => uuidv7()))
    expect(set.size).toBe(10_000)
  })
})
