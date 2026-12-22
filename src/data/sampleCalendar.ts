import { SITE_SHORT_NAME } from '@/data/site'
import { presetGroups, presetSweets } from '@/data/sweets'
import type { CalendarData } from '@/types/calendar'
import { SWEET_COUNT } from '@/utils/validation'

// 全店から1個ずつ選んだあとの残り枠に、この順で入れる
const secondPickIds = [
  'chourakukan-2',
  'maison-2',
  'fiorentina-2',
  'fortnum-2',
  'herme-2',
  'mariage-2',
]

export const sampleCalendar: CalendarData = {
  version: 1,
  id: '000-20261227',
  title: 'お菓子箱',
  sender: SITE_SHORT_NAME,
  message: `${presetGroups.length}のお店のお菓子を詰め合わせました。気になる扉からどうぞ。`,
  sweets: [
    ...presetGroups.map(({ sweets }) => sweets[0]),
    ...secondPickIds.flatMap((id) => presetSweets.find((sweet) => sweet.id === id) ?? []),
  ].slice(0, SWEET_COUNT),
}
