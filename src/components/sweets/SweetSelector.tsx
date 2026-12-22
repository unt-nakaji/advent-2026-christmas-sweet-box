import { SweetIllustration } from '@/components/sweets/SweetIllustration'
import type { Sweet } from '@/types/calendar'
import type { Slot } from '@/types/draft'

type Props = {
  sweets: Sweet[]
  slots: Slot[]
  disabled: boolean
  onSelect: (sweet: Sweet) => void
}

const MAX_VISIBLE_NUMBERS = 3

const formatNumbers = (numbers: number[]): string =>
  numbers.length <= MAX_VISIBLE_NUMBERS
    ? numbers.join('・')
    : `${numbers.slice(0, MAX_VISIBLE_NUMBERS - 1).join('・')} +${numbers.length - MAX_VISIBLE_NUMBERS + 1}`

export function SweetSelector({ sweets, slots, disabled, onSelect }: Props) {
  const findNumbers = (id: string) =>
    slots.flatMap(({ sweet }, index) => (sweet?.id === id ? index + 1 : []))

  return (
    <ul className="sweet-list">
      {sweets.map((sweet) => {
        const numbers = findNumbers(sweet.id)
        const isSelected = numbers.length > 0

        return (
          <li key={sweet.id}>
            <button
              type="button"
              className={`sweet-card${isSelected ? ' sweet-card--selected' : ''}`}
              disabled={disabled}
              aria-label={`${sweet.name}を箱に入れる${isSelected ? `（${numbers.join('、')}番に選択中）` : ''}`}
              onClick={() => onSelect(sweet)}
            >
              {isSelected && <span className="sweet-card__numbers">{formatNumbers(numbers)}</span>}
              <SweetIllustration id={sweet.illustrationId} />
              <span>{sweet.name}</span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
