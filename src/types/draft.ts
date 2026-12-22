import type { Sweet } from '@/types/calendar'

export type Slot = {
  key: string
  sweet: Sweet | null
}

export type Draft = {
  slots: Slot[]
  customSweets: Sweet[]
}
