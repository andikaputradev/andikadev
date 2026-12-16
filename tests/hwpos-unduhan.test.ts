import { createHash } from 'node:crypto'
import { existsSync, readFileSync, statSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { tangkapanLayar, unduhanWindows } from '@/lib/hwpos'

const publicDir = path.resolve(__dirname, '..', 'public')

describe('unduhan HW POS', () => {
  const berkas = path.join(publicDir, unduhanWindows.href)

  it('menunjuk ke berkas yang ada di folder public', () => {
    expect(existsSync(berkas)).toBe(true)
    expect(path.basename(berkas)).toBe(unduhanWindows.berkas)
  })

  it('ukuran berkas sama dengan yang tertulis', () => {
    expect(statSync(berkas).size).toBe(unduhanWindows.ukuranByte)
  })

  it('sidik jari SHA-256 sama dengan yang tertulis', () => {
    const hash = createHash('sha256').update(readFileSync(berkas)).digest('hex')
    expect(hash).toBe(unduhanWindows.sha256)
  })
})

describe('tangkapan layar HW POS', () => {
  it.each(tangkapanLayar.map((item) => item.src))('%s ada di folder public', (src) => {
    expect(existsSync(path.join(publicDir, src))).toBe(true)
  })
})
