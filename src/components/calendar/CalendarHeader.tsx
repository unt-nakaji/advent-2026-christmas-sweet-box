import type { CalendarData } from '@/types/calendar'

type Props = {
  calendar: CalendarData
}

export function CalendarHeader({ calendar }: Props) {
  return (
    <header className="calendar-header">
      {calendar.recipient && <p className="calendar-header__to">{calendar.recipient} さまへ</p>}
      <h1>{calendar.title}</h1>
      {calendar.message && <p className="calendar-header__message">{calendar.message}</p>}
      {calendar.sender && <p className="calendar-header__from">{calendar.sender} より</p>}
    </header>
  )
}
