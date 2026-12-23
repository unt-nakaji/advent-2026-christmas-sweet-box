import { useHash } from '@/hooks/useHash'
import { CalendarPage } from '@/pages/CalendarPage'
import { CreatePage } from '@/pages/CreatePage'
import { HomePage } from '@/pages/HomePage'

type Props = {
  page?: string
}

/** 共有URLはトップページと同じ場所を使い、# 以降があるときだけカレンダーを表示する */
function TopPage() {
  const hash = useHash()
  return hash ? <CalendarPage encoded={hash} /> : <HomePage />
}

export default function App({ page }: Props) {
  return page === 'create' ? <CreatePage /> : <TopPage />
}
