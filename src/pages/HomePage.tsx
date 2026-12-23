import { SweetIllustration } from '@/components/sweets/SweetIllustration'
import { sampleCalendar } from '@/data/sampleCalendar'
import { SITE_NAME_LINES } from '@/data/site'
import { createCalendarUrl, getCreateUrl } from '@/utils/url'

const heroIllustrations = ['candy', 'gummy', 'chocolate', 'gingerbread', 'macaron'] as const

export function HomePage() {
  return (
    <main className="home">
      <div className="home__sweets">
        {heroIllustrations.map((id) => (
          <SweetIllustration key={id} id={id} />
        ))}
      </div>
      <h1>
        {SITE_NAME_LINES.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </h1>
      <p>選んで贈るアドベントBOX</p>
      <a className="button" href={getCreateUrl()}>
        カレンダーを作る
      </a>
      <a className="button button--ghost" href={createCalendarUrl(sampleCalendar)}>
        サンプルカレンダーで遊ぶ
      </a>
    </main>
  )
}
