import type { IllustrationId } from '@/data/illustrations'

export type Sweet = {
  id: string
  brand?: string
  name: string
  officialUrl: string
  illustrationId: IllustrationId
  comment?: string
  source: 'preset' | 'custom'
}

export type CalendarData = {
  version: 1
  id: string
  title: string
  sender?: string
  recipient?: string
  message?: string
  sweets: Sweet[]
}

export type OpeningState = {
  calendarId: string
  openedDays: number[]
}
