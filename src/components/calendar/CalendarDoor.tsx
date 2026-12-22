import { gsap } from 'gsap'
import { useEffectEvent, useLayoutEffect, useRef } from 'react'
import { SweetIllustration } from '@/components/sweets/SweetIllustration'
import type { Sweet } from '@/types/calendar'
import { prefersReducedMotion } from '@/utils/motion'

type Props = {
  day: number
  sweet: Sweet
  status: 'closed' | 'opening' | 'opened'
  onSelect: () => void
  onOpened: () => void
}

export function CalendarDoor({ day, sweet, status, onSelect, onOpened }: Props) {
  const leafRef = useRef<HTMLSpanElement>(null)
  const handleOpened = useEffectEvent(onOpened)

  useLayoutEffect(() => {
    if (status !== 'opening') return
    if (prefersReducedMotion()) {
      handleOpened()
      return
    }

    const timeline = gsap
      .timeline({ onComplete: () => handleOpened() })
      .to(leafRef.current, { keyframes: { rotation: [0, -2, 2, -2, 0] }, duration: 0.35 })
      .to(leafRef.current, { rotationY: -115, duration: 0.65, ease: 'power2.inOut' })

    return () => {
      timeline.revert()
    }
  }, [status])

  const label = status === 'opened' ? `${day}番 ${sweet.name}（開封済み）` : `${day}番の扉を開ける`

  return (
    <button type="button" className={`door door--${status}`} aria-label={label} onClick={onSelect}>
      {status !== 'closed' && (
        <span className="door__inside">
          <SweetIllustration id={sweet.illustrationId} />
          <span className="door__stamp">{day}</span>
        </span>
      )}
      {status !== 'opened' && (
        <span ref={leafRef} className={`door__leaf door__leaf--${day % 3}`}>
          <svg className="door__bow" viewBox="0 0 40 24" aria-hidden="true">
            <path d="M20 10C13-1 3 0 3 9s10 10 17 1zm0 0c7-11 17-10 17-1s-10 10-17 1zM18 11l-6 12 5-2 3-7 3 7 5 2-6-12z" />
            <circle cx="20" cy="10" r="4" />
          </svg>
          <span className="door__number">{day}</span>
        </span>
      )}
    </button>
  )
}
