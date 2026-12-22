import { useMemo, useSyncExternalStore } from 'react'
import { decodeCalendar } from '@/utils/compression'

const subscribe = (onChange: () => void) => {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

const getEncoded = () => location.hash.slice(1)

export function useCalendar() {
  const encoded = useSyncExternalStore(subscribe, getEncoded)
  const calendar = useMemo(() => decodeCalendar(encoded), [encoded])

  return { calendar, isEmpty: encoded === '' }
}
