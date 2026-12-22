import { useId, useState } from 'react'
import { Modal } from '@/components/common/Modal'
import { SweetForm } from '@/components/sweets/SweetForm'
import { SweetSelector } from '@/components/sweets/SweetSelector'
import { presetTabs } from '@/data/sweets'
import type { Sweet } from '@/types/calendar'
import type { Slot } from '@/types/draft'

const CUSTOM_LABEL = 'オリジナル'
const tabs = [...presetTabs.map(({ label }) => label), CUSTOM_LABEL]

type Props = {
  customSweets: Sweet[]
  slots: Slot[]
  disabled: boolean
  onSelect: (sweet: Sweet) => void
  onRegister: (sweet: Sweet) => void
}

export function SweetPicker({ customSweets, slots, disabled, onSelect, onRegister }: Props) {
  const [tab, setTab] = useState(tabs[0])
  const [isRegistering, setIsRegistering] = useState(false)
  const formHeadingId = useId()

  const sweets = presetTabs.find(({ label }) => label === tab)?.sweets ?? customSweets

  return (
    <section className="picker" aria-label="お菓子図鑑">
      <select
        className="picker__select"
        aria-label="お店を選ぶ"
        value={tab}
        onChange={(event) => setTab(event.target.value)}
      >
        {tabs.map((label) => (
          <option key={label}>{label}</option>
        ))}
      </select>
      <div className="picker__tabs">
        {tabs.map((label) => (
          <button
            key={label}
            type="button"
            aria-pressed={label === tab}
            onClick={() => setTab(label)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="picker__body">
        <SweetSelector sweets={sweets} slots={slots} disabled={disabled} onSelect={onSelect} />
        {tab === CUSTOM_LABEL && (
          <button
            type="button"
            className="button picker__register"
            disabled={disabled}
            onClick={() => setIsRegistering(true)}
          >
            ＋ お菓子を登録する
          </button>
        )}
      </div>
      {isRegistering && (
        <Modal labelledBy={formHeadingId} onClose={() => setIsRegistering(false)}>
          <h2 id={formHeadingId}>お菓子を登録する</h2>
          <SweetForm
            onAdd={(sweet) => {
              onRegister(sweet)
              setIsRegistering(false)
            }}
          />
        </Modal>
      )}
    </section>
  )
}
