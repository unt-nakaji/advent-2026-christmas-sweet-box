import { illustrationIds, type IllustrationId } from '@/data/illustrations'
import type { CalendarData, Sweet } from '@/types/calendar'

export const SWEET_COUNT = 24
export const CUSTOM_NAME_MAX_LENGTH = 20

/** お菓子は入れず、クリスマス当日として見せるマス */
export const CHRISTMAS_DAY = SWEET_COUNT + 1

export const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

const isFilledString = (value: unknown): value is string =>
  typeof value === 'string' && value.trim() !== ''

const isOptionalString = (value: unknown): value is string | undefined =>
  value === undefined || typeof value === 'string'

export const isIllustrationId = (value: unknown): value is IllustrationId =>
  illustrationIds.some((id) => id === value)

export const isSafeUrl = (value: unknown): value is string =>
  typeof value === 'string' && URL.canParse(value) && new URL(value).protocol === 'https:'

export const isSweet = (value: unknown): value is Sweet =>
  isRecord(value) &&
  isFilledString(value.id) &&
  isOptionalString(value.brand) &&
  isFilledString(value.name) &&
  (value.officialUrl === undefined || isSafeUrl(value.officialUrl)) &&
  isIllustrationId(value.illustrationId) &&
  isOptionalString(value.comment) &&
  (value.source === 'preset' ||
    (value.source === 'custom' && value.name.length <= CUSTOM_NAME_MAX_LENGTH))

export const isCalendarData = (value: unknown): value is CalendarData =>
  isRecord(value) &&
  value.version === 1 &&
  isFilledString(value.id) &&
  Array.isArray(value.sweets) &&
  value.sweets.length === SWEET_COUNT &&
  value.sweets.every(isSweet)

export const isDay = (value: unknown): value is number =>
  Number.isInteger(value) && Number(value) >= 1 && Number(value) <= SWEET_COUNT
