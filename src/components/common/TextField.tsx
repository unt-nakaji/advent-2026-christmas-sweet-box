import { useId } from 'react'

type Props = {
  label: string
  value: string
  onChange: (value: string) => void
  maxLength: number
  required?: boolean
  multiline?: boolean
  type?: 'text' | 'url'
  placeholder?: string
  error?: string
}

export function TextField({ label, onChange, required, multiline, type, error, ...rest }: Props) {
  const id = useId()
  const errorId = `${id}-error`
  const Control = multiline ? 'textarea' : 'input'

  return (
    <div className="field">
      <label htmlFor={id}>
        {label}
        <small>{required ? '必須' : '任意'}</small>
      </label>
      <Control
        {...rest}
        id={id}
        type={multiline ? undefined : (type ?? 'text')}
        aria-required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        onChange={(event: { target: { value: string } }) => onChange(event.target.value)}
      />
      {error && (
        <p id={errorId} className="field__error">
          {error}
        </p>
      )}
    </div>
  )
}
