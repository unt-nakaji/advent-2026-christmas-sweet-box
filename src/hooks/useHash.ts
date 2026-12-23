import { useSyncExternalStore } from 'react'

const subscribe = (onChange: () => void) => {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

const getHash = () => location.hash.slice(1)

export const useHash = (): string => useSyncExternalStore(subscribe, getHash)
