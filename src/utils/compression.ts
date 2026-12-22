import { compressToUint8Array, decompressFromUint8Array } from 'lz-string'
import { presetByCode, presetCodeById } from '@/data/sweets'
import type { CalendarData, Sweet } from '@/types/calendar'
import { isCalendarData } from '@/utils/validation'

const ID_PATTERN = /^(\d{3,})-([0-9a-f]{8})$/
const SHARE_CODE_PATTERN = /^(\d{3,})-([\w-]+)$/
const SEED_BYTES = 4
const CHECKSUM_BYTES = 2

type PackedSweet = number | [name: string, url: string, illustration: string, comment?: string]

const packSweet = ({ id, name, officialUrl, illustrationId, comment }: Sweet): PackedSweet =>
  presetCodeById.get(id) ?? [name, officialUrl, illustrationId, comment || undefined]

function unpackSweet(packed: unknown, index: number): unknown {
  if (typeof packed === 'number') return presetByCode.get(packed)
  if (!Array.isArray(packed)) return null

  const [name, officialUrl, illustrationId, comment] = packed
  return {
    id: `custom-${index + 1}`,
    name,
    officialUrl,
    illustrationId,
    comment: comment ?? undefined,
    source: 'custom',
  }
}

const toBase64Url = (bytes: Uint8Array): string =>
  btoa(Array.from(bytes, (byte) => String.fromCharCode(byte)).join(''))
    .replaceAll('+', '-')
    .replaceAll('/', '_')
    .replaceAll('=', '')

const fromBase64Url = (text: string): Uint8Array =>
  Uint8Array.from(atob(text.replaceAll('-', '+').replaceAll('_', '/')), (char) =>
    char.charCodeAt(0),
  )

const getChecksum = (bytes: Uint8Array): number =>
  bytes.reduce((hash, byte) => Math.imul(hash ^ byte, 0x01000193), 0x811c9dc5) & 0xffff

/** 毎回違う文字列に見せるための変換で、暗号化ではない。2回かけると元に戻る */
function scramble(bytes: Uint8Array, seed: Uint8Array): Uint8Array {
  let state = seed.reduce((value, byte) => (value << 8) | byte, 0) || 1
  return bytes.map((byte) => {
    state ^= state << 13
    state ^= state >>> 17
    state ^= state << 5
    return byte ^ (state & 0xff)
  })
}

/** 長さを3で割って1余らせると、末尾が必ず英字になり、チャットのリンク判定で記号が落ちない */
function padForSafeEnding(bytes: Uint8Array): Uint8Array {
  const total = SEED_BYTES + CHECKSUM_BYTES + bytes.length
  const padded = new Uint8Array(bytes.length + ((4 - (total % 3)) % 3))
  padded.set(bytes)
  return padded
}

/** 「連番-ランダムに見える文字列」の共有コードを作る */
export function encodeCalendar(data: CalendarData): string {
  const [, serial, seedHex] = ID_PATTERN.exec(data.id) ?? []
  if (!serial || !seedHex) throw new Error(`カレンダーIDの形式が不正です: ${data.id}`)

  const { title, sender = '', recipient = '', message = '', sweets } = data
  const json = JSON.stringify([title, sender, recipient, message, ...sweets.map(packSweet)])
  const payload = padForSafeEnding(compressToUint8Array(json))
  const checksum = getChecksum(payload)
  const seed = Uint8Array.from({ length: SEED_BYTES }, (_, index) =>
    Number.parseInt(seedHex.slice(index * 2, index * 2 + 2), 16),
  )
  const body = scramble(Uint8Array.of(checksum >> 8, checksum & 0xff, ...payload), seed)

  return `${serial}-${toBase64Url(Uint8Array.of(...seed, ...body))}`
}

export function decodeCalendar(encoded: string): CalendarData | null {
  const [, serial, code] = SHARE_CODE_PATTERN.exec(encoded) ?? []
  if (!serial || !code) return null

  try {
    const bytes = fromBase64Url(code)
    const seed = bytes.subarray(0, SEED_BYTES)
    const body = scramble(bytes.subarray(SEED_BYTES), seed)
    const payload = body.subarray(CHECKSUM_BYTES)
    if (getChecksum(payload) !== ((body[0] << 8) | body[1])) return null

    // lz-string の出力は常に偶数長なので、奇数なら末尾は詰め物
    const compressed = payload.slice(0, payload.length - (payload.length % 2))
    const values: unknown = JSON.parse(decompressFromUint8Array(compressed))
    if (!Array.isArray(values)) return null

    const [title, sender, recipient, message, ...sweets] = values
    const seedHex = Array.from(seed, (byte) => byte.toString(16).padStart(2, '0')).join('')
    const data: unknown = {
      version: 1,
      id: `${serial}-${seedHex}`,
      title,
      sender: sender || undefined,
      recipient: recipient || undefined,
      message: message || undefined,
      sweets: sweets.map(unpackSweet),
    }
    return isCalendarData(data) ? data : null
  } catch {
    return null
  }
}
