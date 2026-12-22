import { useState } from 'react'
import { loadOpenedDays, saveOpenedDays } from '@/utils/storage'

export function useOpeningState(calendarId: string) {
  const [openedDays, setOpenedDays] = useState(() => loadOpenedDays(calendarId))

  const markOpened = (day: number) => {
    if (openedDays.includes(day)) return

    const next = [...openedDays, day]
    setOpenedDays(next)
    saveOpenedDays(calendarId, next)
  }

  return { openedDays, markOpened }
}
