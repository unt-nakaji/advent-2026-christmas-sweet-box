import type { OpeningState } from '@/types/calendar'
import { isDay } from '@/utils/validation'

const storageKey = (calendarId: string) => `christmas-sweet-box:opening:${calendarId}`

export function loadOpenedDays(calendarId: string): number[] {
  try {
    const state: unknown = JSON.parse(localStorage.getItem(storageKey(calendarId)) ?? 'null')
    if (typeof state !== 'object' || state === null || !('openedDays' in state)) return []

    return Array.isArray(state.openedDays) ? [...new Set(state.openedDays.filter(isDay))] : []
  } catch {
    return []
  }
}

export function saveOpenedDays(calendarId: string, openedDays: number[]): void {
  const state: OpeningState = { calendarId, openedDays }

  try {
    localStorage.setItem(storageKey(calendarId), JSON.stringify(state))
  } catch (error) {
    console.warn('開封履歴を保存できませんでした', error)
  }
}
