import type { Sweet } from '@/types/calendar'

export type BasicInfo = {
  title: string
  sender: string
  recipient: string
  message: string
}

export type Slot = {
  key: string
  sweet: Sweet | null
}

export type Draft = {
  info: BasicInfo
  slots: Slot[]
  customSweets: Sweet[]
}
