import { SweetIllustration } from '@/components/sweets/SweetIllustration'
import { sampleCalendar } from '@/data/sampleCalendar'
import { SITE_NAME_LINES } from '@/data/site'
import { createShareUrl, getCreateUrl } from '@/utils/url'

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
      <p>
        <span>「おいしい25日間」を</span>
        <span>選んで贈るアドベントBOX</span>
      </p>
      <a className="button" href={getCreateUrl()}>
        カレンダーを作る
      </a>
      <a className="button button--ghost" href={createShareUrl(sampleCalendar)}>
        サンプルカレンダーで遊ぶ
      </a>
    </main>
  )
}
