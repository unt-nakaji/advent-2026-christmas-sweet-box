import { useState } from 'react'
import type { CalendarData } from '@/types/calendar'
import { createShareUrl } from '@/utils/url'

/** チャットアプリなどで途中で切れるおそれが出てくる長さの目安 */
const LONG_URL_LENGTH = 2000

type Props = {
  calendar: CalendarData
  heading: string
  headingId: string
}

export function ShareArea({ calendar, heading, headingId }: Props) {
  const url = createShareUrl(calendar)
  const [message, setMessage] = useState('')

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setMessage('URLをコピーしました')
    } catch {
      setMessage('コピーできませんでした。URL欄を選択してコピーしてください')
    }
  }

  const share = async () => {
    try {
      await navigator.share({
        title: calendar.title,
        text: `${calendar.sender ? `${calendar.sender}さんから` : ''}お菓子のアドベントカレンダーが届きました`,
        url,
      })
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return
      setMessage('共有できませんでした。URLをコピーして送ってください')
    }
  }

  return (
    <section className="share" aria-labelledby={headingId}>
      <h2 id={headingId}>{heading}</h2>
      <p>URLを受け取った人は、誰でも中身を見られます。</p>
      <input
        className="share__url"
        aria-label="共有URL"
        value={url}
        readOnly
        onFocus={(event) => event.currentTarget.select()}
      />
      {url.length > LONG_URL_LENGTH && (
        <p className="share__warning">
          URLが長め（{url.length}文字）です。アプリによっては途中で切れることがあります。
        </p>
      )}
      <div className="share__actions">
        {'share' in navigator && (
          <button type="button" className="button" onClick={share}>
            アプリで送る
          </button>
        )}
        <button type="button" className="button" onClick={copy}>
          URLをコピー
        </button>
      </div>
      <p className="share__message" aria-live="polite">
        {message}
      </p>
    </section>
  )
}
