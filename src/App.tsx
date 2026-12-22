import { CalendarPage } from '@/pages/CalendarPage'
import { CreatePage } from '@/pages/CreatePage'
import { HomePage } from '@/pages/HomePage'

type Props = {
  page?: string
}

export default function App({ page }: Props) {
  if (page === 'calendar') return <CalendarPage />
  if (page === 'create') return <CreatePage />
  return <HomePage />
}
