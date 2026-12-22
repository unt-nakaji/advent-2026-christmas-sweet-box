import { useEffect, useId, useRef, useState } from 'react'
import { CalendarGrid } from '@/components/calendar/CalendarGrid'
import { CalendarHeader } from '@/components/calendar/CalendarHeader'
import { BasicInfoStep } from '@/components/create/BasicInfoStep'
import { BoxEditor } from '@/components/create/BoxEditor'
import { ShareArea } from '@/components/share/ShareArea'
import { SweetPicker } from '@/components/sweets/SweetPicker'
import { SITE_SHORT_NAME } from '@/data/site'
import { presetSweets } from '@/data/sweets'
import { useDraft } from '@/hooks/useDraft'
import type { CalendarData } from '@/types/calendar'
import { issueCalendar } from '@/utils/draft'
import { createShareUrl, getSiteRoot } from '@/utils/url'

const stepTitles = {
  info: 'ギフトカードを書く',
  sweets: 'お菓子を25個詰める',
  share: 'シェアで贈る',
}

type Step = keyof typeof stepTitles

const steps = Object.keys(stepTitles) as Step[]
const noop = () => {}

export function CreatePage() {
  const { draft, setInfo, addSweet, addCustomSweet, removeSweet, fillRest, setSlots, reset } =
    useDraft()
  const [step, setStep] = useState<Step>('info')
  const [calendar, setCalendar] = useState<CalendarData | null>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const shareHeadingId = useId()
  const isFirstRender = useRef(true)

  const remaining = draft.slots.filter(({ sweet }) => sweet === null).length
  const isFull = remaining === 0

  useEffect(() => {
    document.title = `カレンダーを作る | ${SITE_SHORT_NAME}`
  }, [])

  useEffect(() => {
    if (isFirstRender.current) isFirstRender.current = false
    else headingRef.current?.focus()
  }, [step])

  const finish = () => {
    const issued = issueCalendar(draft)
    if (!issued) return
    setCalendar(issued)
    setStep('share')
  }

  const startOver = () => {
    if (!window.confirm('入力した内容とお菓子をすべて消して、最初から作り直しますか？')) return
    reset()
    setStep('info')
  }

  return (
    <main className="create">
      <header className="create__header">
        <a href={getSiteRoot()}>{SITE_SHORT_NAME}</a>
        <ol className="create__steps">
          {steps.map((name) => (
            <li key={name} aria-current={name === step ? 'step' : undefined}>
              <span>{stepTitles[name]}</span>
            </li>
          ))}
        </ol>
        <h1 ref={headingRef} tabIndex={-1}>
          {stepTitles[step]}
        </h1>
      </header>

      {step === 'info' && (
        <BasicInfoStep info={draft.info} onChange={setInfo} onNext={() => setStep('sweets')} />
      )}

      {step === 'sweets' && (
        <>
          <div className="create__workspace">
            <section className="create__box" aria-label="お菓子箱">
              <BoxEditor slots={draft.slots} onChange={setSlots} onRemove={removeSweet} />
              <p>ドラッグ（スマートフォンは長押し）で入れ替え</p>
            </section>
            <SweetPicker
              customSweets={draft.customSweets}
              slots={draft.slots}
              disabled={isFull}
              onSelect={addSweet}
              onRegister={addCustomSweet}
            />
          </div>
          <div className="create__bar">
            <p role="status">{isFull ? '25個そろいました' : `あと${remaining}個`}</p>
            <button type="button" className="button button--ghost" onClick={() => setStep('info')}>
              戻る
            </button>
            {isFull ? (
              <button type="button" className="button" onClick={finish}>
                完成させる
              </button>
            ) : (
              <button
                type="button"
                className="button"
                onClick={() => fillRest([...presetSweets, ...draft.customSweets])}
              >
                残りをおまかせ
              </button>
            )}
          </div>
        </>
      )}

      {step === 'share' && calendar && (
        <div className="create__finish">
          <div className="create__preview" inert>
            <CalendarHeader calendar={calendar} />
            <CalendarGrid sweets={calendar.sweets} openedDays={[]} onOpen={noop} onReview={noop} />
          </div>
          <div className="create__share">
            <ShareArea
              calendar={calendar}
              heading="カレンダーが完成しました"
              headingId={shareHeadingId}
            />
            <div className="create__links">
              <a href={createShareUrl(calendar)} target="_blank" rel="noreferrer">
                開いて試す
              </a>
              <button type="button" onClick={() => setStep('sweets')}>
                編集に戻る
              </button>
              <button type="button" onClick={startOver}>
                最初から作る
              </button>
            </div>
            <p className="create__note">編集して完成させ直すと、新しいURLになります。</p>
          </div>
        </div>
      )}
    </main>
  )
}
