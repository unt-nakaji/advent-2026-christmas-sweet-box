import { useEffect, useId, useState } from 'react'
import { CalendarGrid } from '@/components/calendar/CalendarGrid'
import { CalendarHeader } from '@/components/calendar/CalendarHeader'
import { CalendarProgress } from '@/components/calendar/CalendarProgress'
import { OpeningModal } from '@/components/calendar/OpeningModal'
import { Modal } from '@/components/common/Modal'
import { ShareArea } from '@/components/share/ShareArea'
import { SITE_SHORT_NAME } from '@/data/site'
import { useCalendar } from '@/hooks/useCalendar'
import { useOpeningState } from '@/hooks/useOpeningState'
import type { CalendarData } from '@/types/calendar'
import { getCreateUrl, getSiteRoot } from '@/utils/url'

type Selection = {
  day: number
  isNew: boolean
}

function CalendarView({ calendar }: { calendar: CalendarData }) {
  const { openedDays, markOpened } = useOpeningState(calendar.id)
  const [isSharing, setIsSharing] = useState(false)
  const shareHeadingId = useId()
  const [selection, setSelection] = useState<Selection | null>(null)

  useEffect(() => {
    document.title = `${calendar.title} | ${SITE_SHORT_NAME}`
  }, [calendar.title])

  const review = (day: number) => setSelection({ day, isNew: false })

  const open = (day: number) => {
    markOpened(day)
    setSelection({ day, isNew: true })
  }

  // 未開封の中身を見せないよう、前後移動は開封済みの扉だけを対象にする
  const sortedDays = openedDays.toSorted((a, b) => a - b)
  const previous = selection && sortedDays.findLast((day) => day < selection.day)
  const next = selection && sortedDays.find((day) => day > selection.day)

  return (
    <main className="calendar">
      <CalendarHeader calendar={calendar} />
      <CalendarGrid
        sweets={calendar.sweets}
        openedDays={openedDays}
        onOpen={open}
        onReview={review}
      />
      <CalendarProgress opened={openedDays.length} total={calendar.sweets.length} />
      <div className="calendar__actions">
        <button type="button" className="button" onClick={() => setIsSharing(true)}>
          シェアで贈る
        </button>
        <a className="button button--ghost" href={getCreateUrl()}>
          自分も作る
        </a>
      </div>
      {isSharing && (
        <Modal labelledBy={shareHeadingId} onClose={() => setIsSharing(false)}>
          <ShareArea
            calendar={calendar}
            heading="このカレンダーをシェアで贈る"
            headingId={shareHeadingId}
          />
        </Modal>
      )}
      {selection && (
        <OpeningModal
          day={selection.day}
          sweet={calendar.sweets[selection.day - 1]}
          isNew={selection.isNew}
          onPrevious={previous ? () => review(previous) : undefined}
          onNext={next ? () => review(next) : undefined}
          onClose={() => setSelection(null)}
        />
      )}
    </main>
  )
}

export function CalendarPage() {
  const { calendar, isEmpty } = useCalendar()

  if (calendar) return <CalendarView key={calendar.id} calendar={calendar} />

  return (
    <main className="home">
      <h1>{isEmpty ? 'カレンダーが指定されていません' : 'カレンダーを開けませんでした'}</h1>
      <p>
        {isEmpty
          ? '贈り主から届いた共有URLを開いてください。'
          : 'URLが途中で切れているか、壊れている可能性があります。もう一度URLをご確認ください。'}
      </p>
      <a className="button" href={getSiteRoot()}>
        トップページへ
      </a>
    </main>
  )
}
