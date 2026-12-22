import { CHRISTMAS_DAY } from '@/utils/validation'

export function ChristmasDay() {
  return (
    <li className="christmas-day" aria-label={`${CHRISTMAS_DAY}日 クリスマス`}>
      <svg className="christmas-day__tree" viewBox="0 0 40 44" aria-hidden="true">
        <path className="christmas-day__trunk" d="M17 36h6v7h-6z" />
        <path d="M20 6 30 19h-5l8 9h-5l8 9H4l8-9H7l8-9h-5z" />
        <path
          className="christmas-day__star"
          d="m20 0 1.8 3.8 4.2.5-3.1 2.9.8 4.1L20 9.3l-3.7 2 .8-4.1L14 4.3l4.2-.5z"
        />
        <circle cx="16" cy="21" r="1.7" />
        <circle cx="24" cy="26" r="1.7" />
        <circle cx="14" cy="32" r="1.7" />
        <circle cx="26" cy="33" r="1.7" />
      </svg>
      <span className="christmas-day__number">{CHRISTMAS_DAY}</span>
      <span className="christmas-day__label">Christmas</span>
    </li>
  )
}
