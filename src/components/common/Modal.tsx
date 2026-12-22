import { useEffect, useRef, type ReactNode } from 'react'

type Props = {
  labelledBy: string
  onClose: () => void
  children: ReactNode
}

export function Modal({ labelledBy, onClose, children }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    dialog?.showModal()
    return () => dialog?.close()
  }, [])

  return (
    <dialog
      ref={ref}
      className="modal"
      aria-labelledby={labelledBy}
      onCancel={(event) => {
        if (event.target !== event.currentTarget) return
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="modal__body">
        <button type="button" className="modal__close" aria-label="閉じる" onClick={onClose}>
          ×
        </button>
        {children}
      </div>
    </dialog>
  )
}
