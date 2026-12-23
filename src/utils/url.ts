import { PRODUCTION_URL } from '@/data/site'
import type { CalendarData } from '@/types/calendar'
import { encodeCalendar } from '@/utils/compression'

/** 各HTMLの data-site-root から、サブパスを含むサイトのルートURLを求める */
export const getSiteRoot = (): string =>
  new URL(document.documentElement.dataset.siteRoot ?? './', location.href).href

export const getCreateUrl = (): string => new URL('create/', getSiteRoot()).href

/** いま開いているサイトの中でカレンダーを表示するURL */
export function createCalendarUrl(data: CalendarData, siteRoot = getSiteRoot()): string {
  const url = new URL(siteRoot)
  url.hash = encodeCalendar(data)
  return url.href
}

/** 人に送るためのURL。ビルド後は、どこで開いていても本番のURLにする */
export const createShareUrl = (data: CalendarData): string =>
  createCalendarUrl(data, import.meta.env.PROD ? PRODUCTION_URL : getSiteRoot())
