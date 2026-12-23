import { beforeEach, expect, test } from 'vitest'
import { sampleCalendar } from '@/data/sampleCalendar'
import { PRODUCTION_URL } from '@/data/site'
import { presetByCode, presetSweets } from '@/data/sweets'
import type { CalendarData, Sweet } from '@/types/calendar'
import { decodeCalendar, encodeCalendar } from '@/utils/compression'
import { createCalendarId } from '@/utils/id'
import { createCalendarUrl } from '@/utils/url'

const customSweet: Sweet = {
  id: 'custom-1',
  name: '手作りクッキー',
  illustrationId: 'cookie',
  source: 'custom',
}

const withFirstSweet = (sweet: object): CalendarData => ({
  ...sampleCalendar,
  sweets: [{ ...customSweet, ...sweet }, ...sampleCalendar.sweets.slice(1)],
})

beforeEach(() => localStorage.clear())

test('サブパスを保った短い共有URLを生成し、元のデータに復元できる', () => {
  const url = new URL(createCalendarUrl(sampleCalendar, PRODUCTION_URL))
  expect(url.origin + url.pathname).toBe('https://unt-nakaji.github.io/advent2026/')
  expect(url.hash).toMatch(/^#000-[\w-]+$/)
  expect(url.href.length).toBeLessThan(400)
  expect(decodeCalendar(url.hash.slice(1))).toEqual(sampleCalendar)
})

test('オリジナルのお菓子も復元できる', () => {
  const calendar = withFirstSweet({})
  expect(decodeCalendar(encodeCalendar(calendar))).toEqual(calendar)
})

test('オリジナルのお菓子のリンクとコメントは共有しない', () => {
  const calendar = withFirstSweet({ officialUrl: 'https://example.com/', comment: '文章' })
  expect(decodeCalendar(encodeCalendar(calendar))).toEqual(withFirstSweet({}))
})

test('連番が増え、同じ中身でも毎回違う英数字終わりの文字列になる', () => {
  const codes = Array.from({ length: 200 }, () =>
    encodeCalendar({ ...sampleCalendar, id: createCalendarId() }),
  )
  expect(codes.map((code) => Number(code.split('-')[0]))).toEqual(codes.map((_, i) => i + 1))
  expect(new Set(codes.map((code) => code.slice(4))).size).toBe(codes.length)
  expect(codes.every((code) => /[A-Za-z0-9]$/.test(code))).toBe(true)
  expect(codes.every((code) => decodeCalendar(code) !== null)).toBe(true)
})

test('途中で切れたURLや1文字変わったURLは復元しない', () => {
  const code = encodeCalendar(sampleCalendar)
  for (let length = 0; length < code.length; length++) {
    expect(decodeCalendar(code.slice(0, length))).toBeNull()
  }
  const changed = code[30] === 'A' ? 'B' : 'A'
  expect(decodeCalendar(code.slice(0, 30) + changed + code.slice(31))).toBeNull()
})

test.each([
  ['空文字', ''],
  ['壊れたデータ', '001-broken!!'],
  ['24個未満', encodeCalendar({ ...sampleCalendar, sweets: sampleCalendar.sweets.slice(1) })],
  ['長すぎる商品名', encodeCalendar(withFirstSweet({ name: 'あ'.repeat(21) }))],
  ['未知のイラストID', encodeCalendar(withFirstSweet({ illustrationId: 'unknown' }))],
])('%sは復元しない', (_, encoded) => {
  expect(decodeCalendar(encoded)).toBeNull()
})

test('発行済みURLのお菓子番号は、タブの並びに関係なく変わらない', () => {
  const names = [101, 1201, 1601, 1701, 1801, 1901].map((code) => presetByCode.get(code)?.name)
  expect(names).toEqual([
    'マカロン10個詰合わせ',
    'ハニーチュロ',
    'アンドリューのエッグタルト',
    'パレドオール 8個',
    'クッキーシュー',
    'メリッサ',
  ])
})

test('図鑑から外したお菓子も、発行済みURLでは表示できる', () => {
  const retired = presetByCode.get(1602)!
  expect(presetSweets).not.toContain(retired)
  const calendar = { ...sampleCalendar, sweets: [retired, ...sampleCalendar.sweets.slice(1)] }
  expect(decodeCalendar(encodeCalendar(calendar))).toEqual(calendar)
})
