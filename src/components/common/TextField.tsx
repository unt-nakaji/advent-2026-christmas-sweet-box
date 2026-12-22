import { useId } from 'react'

type Props = {
  label: string
  value: string
  onChange: (value: string) => void
  maxLength: number
  required?: boolean
  error?: string
}

export function TextField({ label, onChange, required, error, ...rest }: Props) {
  const id = useId()
  const errorId = `${id}-error`

  return (
    <div className="field">
      <label htmlFor={id}>
        {label}
        <small>{required ? '必須' : '任意'}</small>
      </label>
      <input
        {...rest}
        id={id}
        type="text"
        aria-required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        onChange={(event) => onChange(event.target.value)}
      />
      {error && (
        <p id={errorId} className="field__error">
          {error}
        </p>
      )}
    </div>
  )
}
