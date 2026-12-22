import type { CalendarData, Sweet } from '@/types/calendar'
import type { Draft, Slot } from '@/types/draft'
import { createCalendarId } from '@/utils/id'
import { isRecord, isSweet, SWEET_COUNT } from '@/utils/validation'

export const DEFAULT_TITLE = 'お菓子のアドベントカレンダー'

const STORAGE_KEY = 'christmas-sweet-box:draft'

const createSlots = (sweets: (Sweet | null)[] = []): Slot[] =>
  Array.from({ length: SWEET_COUNT }, (_, index) => ({
    key: `slot-${index + 1}`,
    sweet: sweets[index] ?? null,
  }))

export const createEmptyDraft = (): Draft => ({
  info: { title: '', sender: '', recipient: '', message: '' },
  slots: createSlots(),
  customSweets: [],
})

const toText = (value: unknown) => (typeof value === 'string' ? value : '')
const toArray = (value: unknown): unknown[] => (Array.isArray(value) ? value : [])

export function loadDraft(): Draft {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null')
    if (!isRecord(saved)) return createEmptyDraft()

    const info = isRecord(saved.info) ? saved.info : {}
    return {
      info: {
        title: toText(info.title),
        sender: toText(info.sender),
        recipient: toText(info.recipient),
        message: toText(info.message),
      },
      slots: createSlots(
        toArray(saved.slots).map((slot) =>
          isRecord(slot) && isSweet(slot.sweet) ? slot.sweet : null,
        ),
      ),
      customSweets: toArray(saved.customSweets).filter(isSweet),
    }
  } catch {
    return createEmptyDraft()
  }
}

export function saveDraft(draft: Draft): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(draft))
  } catch (error) {
    console.warn('下書きを保存できませんでした', error)
  }
}

export function fillEmptySlots(slots: Slot[], candidates: Sweet[]): Slot[] {
  const used = new Set(slots.map(({ sweet }) => sweet?.id))
  const unused = candidates.filter(({ id }) => !used.has(id))

  return slots.map((slot) => {
    if (slot.sweet) return slot
    const pool = unused.length > 0 ? unused : [...candidates]
    const [sweet] = pool.splice(Math.floor(Math.random() * pool.length), 1)
    return { ...slot, sweet }
  })
}

/** 25枠が揃っている場合だけ、新しいIDのカレンダーを発行する */
export function issueCalendar({ info, slots }: Draft): CalendarData | null {
  const sweets = slots.flatMap(({ sweet }) => sweet ?? [])
  if (sweets.length !== SWEET_COUNT) return null

  return {
    version: 1,
    id: createCalendarId(),
    title: info.title.trim() || DEFAULT_TITLE,
    sender: info.sender.trim() || undefined,
    recipient: info.recipient.trim() || undefined,
    message: info.message.trim() || undefined,
    sweets,
  }
}
