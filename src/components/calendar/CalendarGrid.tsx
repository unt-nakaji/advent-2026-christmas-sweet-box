import { useState } from 'react'
import { CalendarDoor } from '@/components/calendar/CalendarDoor'
import { ChristmasDay } from '@/components/calendar/ChristmasDay'
import type { Sweet } from '@/types/calendar'

type Props = {
  sweets: Sweet[]
  openedDays: number[]
  onOpen: (day: number) => void
  onReview: (day: number) => void
}

export function CalendarGrid({ sweets, openedDays, onOpen, onReview }: Props) {
  const [openingDay, setOpeningDay] = useState<number | null>(null)

  const handleSelect = (day: number) => {
    if (openingDay !== null) return
    if (openedDays.includes(day)) onReview(day)
    else setOpeningDay(day)
  }

  const handleOpened = (day: number) => {
    setOpeningDay(null)
    onOpen(day)
  }

  const getStatus = (day: number) => {
    if (openedDays.includes(day)) return 'opened'
    return openingDay === day ? 'opening' : 'closed'
  }

  return (
    <div className="calendar-stage">
      <ol className="calendar-grid">
        {sweets.map((sweet, index) => {
          const day = index + 1
          return (
            <li key={day}>
              <CalendarDoor
                day={day}
                sweet={sweet}
                status={getStatus(day)}
                onSelect={() => handleSelect(day)}
                onOpened={() => handleOpened(day)}
              />
            </li>
          )
        })}
        <ChristmasDay />
      </ol>
    </div>
  )
}
