import type { CalendarData } from '@/types/calendar'
import { encodeCalendar } from '@/utils/compression'

/** 各HTMLの data-site-root から、サブパスを含むサイトのルートURLを求める */
export const getSiteRoot = (): string =>
  new URL(document.documentElement.dataset.siteRoot ?? './', location.href).href

export const getCreateUrl = (): string => new URL('create/', getSiteRoot()).href

export function createShareUrl(data: CalendarData, siteRoot = getSiteRoot()): string {
  const url = new URL('calendar/', siteRoot)
  url.hash = encodeCalendar(data)
  return url.href
}
