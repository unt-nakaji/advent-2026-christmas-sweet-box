import { useState, type SubmitEvent } from 'react'
import { TextField } from '@/components/common/TextField'
import { SweetIllustration } from '@/components/sweets/SweetIllustration'
import { illustrationIds, illustrationLabels, type IllustrationId } from '@/data/illustrations'
import type { Sweet } from '@/types/calendar'
import { createId } from '@/utils/id'
import { isSafeUrl } from '@/utils/validation'

type Props = {
  onAdd: (sweet: Sweet) => void
}

const emptyValues = { name: '', officialUrl: '', comment: '' }

export function SweetForm({ onAdd }: Props) {
  const [values, setValues] = useState(emptyValues)
  const [illustrationId, setIllustrationId] = useState<IllustrationId>('chocolate')
  const [showErrors, setShowErrors] = useState(false)

  const name = values.name.trim()
  const officialUrl = values.officialUrl.trim()
  const nameError = name ? undefined : '商品名を入力してください'
  const urlError = isSafeUrl(officialUrl) ? undefined : 'https:// から始まるURLを入力してください'

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (nameError || urlError) {
      setShowErrors(true)
      return
    }

    onAdd({
      id: `custom-${createId()}`,
      name,
      officialUrl,
      illustrationId,
      comment: values.comment.trim() || undefined,
      source: 'custom',
    })
  }

  return (
    <form className="sweet-form" noValidate onSubmit={handleSubmit}>
      <TextField
        label="商品名"
        required
        maxLength={40}
        value={values.name}
        error={showErrors ? nameError : undefined}
        onChange={(value) => setValues({ ...values, name: value })}
      />
      <TextField
        label="公式サイトURL"
        type="url"
        required
        maxLength={300}
        placeholder="https://"
        value={values.officialUrl}
        error={showErrors ? urlError : undefined}
        onChange={(value) => setValues({ ...values, officialUrl: value })}
      />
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
      <TextField
        label="コメント"
        maxLength={80}
        value={values.comment}
        onChange={(value) => setValues({ ...values, comment: value })}
      />
      <button type="submit" className="button">
        登録して箱に入れる
      </button>
    </form>
  )
}
