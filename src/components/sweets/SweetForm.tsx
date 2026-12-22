import { useState, type SubmitEvent } from 'react'
import { TextField } from '@/components/common/TextField'
import { SweetIllustration } from '@/components/sweets/SweetIllustration'
import { illustrationIds, illustrationLabels, type IllustrationId } from '@/data/illustrations'
import type { Sweet } from '@/types/calendar'
import { createId } from '@/utils/id'
import { CUSTOM_NAME_MAX_LENGTH } from '@/utils/validation'

type Props = {
  onAdd: (sweet: Sweet) => void
}

export function SweetForm({ onAdd }: Props) {
  const [value, setValue] = useState('')
  const [illustrationId, setIllustrationId] = useState<IllustrationId>('chocolate')
  const [showErrors, setShowErrors] = useState(false)

  const name = value.trim()
  const nameError = name ? undefined : '商品名を入力してください'

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (nameError) {
      setShowErrors(true)
      return
    }

    onAdd({
      id: `custom-${createId()}`,
      name,
      illustrationId,
      source: 'custom',
    })
  }

  return (
    <form className="sweet-form" noValidate onSubmit={handleSubmit}>
      <TextField
        label="商品名"
        required
        maxLength={CUSTOM_NAME_MAX_LENGTH}
        value={value}
        error={showErrors ? nameError : undefined}
        onChange={setValue}
      />
      <p className="sweet-form__note">
        共有URLを受け取った人に表示されます。名前や連絡先などの個人情報は書かないでください。
      </p>
      <fieldset className="illustration-picker">
        <legend>イラスト</legend>
        {illustrationIds.map((id) => (
          <label key={id}>
            <input
              type="radio"
              name="illustration"
              aria-label={illustrationLabels[id]}
              checked={illustrationId === id}
              onChange={() => setIllustrationId(id)}
            />
            <SweetIllustration id={id} />
          </label>
        ))}
      </fieldset>
      <button type="submit" className="button">
        登録して箱に入れる
      </button>
    </form>
  )
}
