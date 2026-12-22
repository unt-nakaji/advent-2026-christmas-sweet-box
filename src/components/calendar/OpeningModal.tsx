import { gsap } from 'gsap'
import { useId, useLayoutEffect, useRef } from 'react'
import { Modal } from '@/components/common/Modal'
import { NewTabIcon } from '@/components/common/NewTabIcon'
import { SweetIllustration } from '@/components/sweets/SweetIllustration'
import type { Sweet } from '@/types/calendar'
import { prefersReducedMotion } from '@/utils/motion'

const STAR_COUNT = 12

type Props = {
  day: number
  sweet: Sweet
  isNew: boolean
  onPrevious?: () => void
  onNext?: () => void
  onClose: () => void
}

export function OpeningModal({ day, sweet, isNew, onPrevious, onNext, onClose }: Props) {
  const titleId = useId()
  const stageRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (!isNew || prefersReducedMotion()) return

    const context = gsap.context(() => {
      gsap.from('.sweet-illustration', {
        scale: 0.2,
        rotation: -12,
        opacity: 0,
        duration: 0.8,
        ease: 'back.out(1.8)',
      })
      gsap.fromTo(
        '.opening__star',
        { x: 0, y: 0, scale: 0, opacity: 1 },
        {
          x: (index: number) => Math.cos((index / STAR_COUNT) * Math.PI * 2) * 130,
          y: (index: number) => Math.sin((index / STAR_COUNT) * Math.PI * 2) * 100,
          scale: (index: number) => (index % 2 ? 0.7 : 1.2),
          opacity: 0,
          duration: 1.3,
          ease: 'power2.out',
        },
      )
    }, stageRef)

    return () => context.revert()
  }, [isNew])

  return (
    <Modal labelledBy={titleId} onClose={onClose}>
      <div ref={stageRef} className="opening__stage">
        {isNew &&
          Array.from({ length: STAR_COUNT }, (_, index) => (
            <span key={index} className="opening__star" aria-hidden="true">
              ✦
            </span>
          ))}
        <SweetIllustration id={sweet.illustrationId} />
      </div>
      <p className="opening__day">
        No. {day}
        {sweet.brand && <span>{sweet.brand}</span>}
      </p>
      <h2 id={titleId}>{sweet.name}</h2>
      {sweet.comment && <p className="opening__comment">{sweet.comment}</p>}
      {sweet.officialUrl && (
        <a className="button" href={sweet.officialUrl} target="_blank" rel="noopener noreferrer">
          公式サイトを見る
          <NewTabIcon />
          <small>外部サイト：{new URL(sweet.officialUrl).hostname}</small>
        </a>
      )}
      <div className="opening__nav">
        <button type="button" onClick={onPrevious} disabled={!onPrevious}>
          ← 前へ
        </button>
        <button type="button" onClick={onNext} disabled={!onNext}>
          次へ →
        </button>
      </div>
    </Modal>
  )
}
