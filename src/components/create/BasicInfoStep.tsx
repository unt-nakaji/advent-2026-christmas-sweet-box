import type { SubmitEvent } from 'react'
import { TextField } from '@/components/common/TextField'
import type { BasicInfo } from '@/types/draft'
import { DEFAULT_TITLE } from '@/utils/draft'

type Props = {
  info: BasicInfo
  onChange: (patch: Partial<BasicInfo>) => void
  onNext: () => void
}

export function BasicInfoStep({ info, onChange, onNext }: Props) {
  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    onNext()
  }

  return (
    <form className="create__info" noValidate onSubmit={handleSubmit}>
      <TextField
        label="カレンダーのタイトル"
        maxLength={40}
        placeholder={DEFAULT_TITLE}
        value={info.title}
        onChange={(title) => onChange({ title })}
      />
      <TextField
        label="贈り主"
        maxLength={30}
        placeholder="あなたの名前・ニックネーム"
        value={info.sender}
        onChange={(sender) => onChange({ sender })}
      />
      <TextField
        label="贈り先"
        maxLength={30}
        placeholder="友達の名前・ニックネーム"
        value={info.recipient}
        onChange={(recipient) => onChange({ recipient })}
      />
      <TextField
        label="メッセージ"
        multiline
        maxLength={200}
        value={info.message}
        onChange={(message) => onChange({ message })}
      />
      <button type="submit" className="button">
        お菓子を選ぶ
      </button>
    </form>
  )
}
