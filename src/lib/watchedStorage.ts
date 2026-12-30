import type { CalendarLocale } from '../types/movie'

const STORAGE_KEY = 'movie-advent-watched:v1'
const DATES_KEY = 'movie-advent-watched-at:v1'
const RATINGS_KEY = 'movie-advent-ratings:v1'

type WatchedMap = Record<CalendarLocale, number[]>
type DayRecordMap = Record<CalendarLocale, Record<string, string>>
type RatingRecordMap = Record<CalendarLocale, Record<string, number>>

export const MIN_USER_RATING = 1
export const MAX_USER_RATING = 5

function emptyWatched(): WatchedMap {
  return { en: [], ru: [] }
}

function emptyDayRecords(): DayRecordMap {
  return { en: {}, ru: {} }
}

function emptyRatingRecords(): RatingRecordMap {
  return { en: {}, ru: {} }
}

function isCalendarDay(day: number): boolean {
  return Number.isInteger(day) && day >= 1 && day <= 31
}

function isIsoDate(value: unknown): value is string {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)
}

function isUserRating(value: unknown): value is number {
  return (
    typeof value === 'number' &&
    Number.isInteger(value) &&
    value >= MIN_USER_RATING &&
    value <= MAX_USER_RATING
  )
}

function readWatchedMap(): WatchedMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return emptyWatched()
    const parsed = JSON.parse(raw) as Partial<WatchedMap>
    return {
      en: Array.isArray(parsed.en) ? parsed.en.filter(isCalendarDay) : [],
      ru: Array.isArray(parsed.ru) ? parsed.ru.filter(isCalendarDay) : [],
    }
  } catch {
    return emptyWatched()
  }
}

function writeWatchedMap(map: WatchedMap): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map))
  } catch {
    // Ignore quota / private mode failures.
  }
}

function readLocaleRecords<T>(
  rawLocale: unknown,
  isValid: (value: unknown) => value is T,
): Record<string, T> {
  if (!rawLocale || typeof rawLocale !== 'object') return {}
  const result: Record<string, T> = {}
  for (const [key, value] of Object.entries(rawLocale as Record<string, unknown>)) {
    const day = Number(key)
    if (isCalendarDay(day) && isValid(value)) result[String(day)] = value
  }
  return result
}

function readDateMap(): DayRecordMap {
  try {
    const raw = localStorage.getItem(DATES_KEY)
    if (!raw) return emptyDayRecords()
    const parsed = JSON.parse(raw) as Partial<DayRecordMap>
    return {
      en: readLocaleRecords(parsed.en, isIsoDate),
      ru: readLocaleRecords(parsed.ru, isIsoDate),
    }
  } catch {
    return emptyDayRecords()
  }
}

function writeDateMap(map: DayRecordMap): void {
  try {
    localStorage.setItem(DATES_KEY, JSON.stringify(map))
  } catch {
    // Ignore quota / private mode failures.
  }
}

function readRatingMap(): RatingRecordMap {
  try {
    const raw = localStorage.getItem(RATINGS_KEY)
    if (!raw) return emptyRatingRecords()
    const parsed = JSON.parse(raw) as Partial<RatingRecordMap>
    return {
      en: readLocaleRecords(parsed.en, isUserRating),
      ru: readLocaleRecords(parsed.ru, isUserRating),
    }
  } catch {
    return emptyRatingRecords()
  }
}

function writeRatingMap(map: RatingRecordMap): void {
  try {
    localStorage.setItem(RATINGS_KEY, JSON.stringify(map))
  } catch {
    // Ignore quota / private mode failures.
  }
}

function recordsToNumberKeys<T>(records: Record<string, T>): Record<number, T> {
  const result: Record<number, T> = {}
  for (const [key, value] of Object.entries(records)) {
    result[Number(key)] = value
  }
  return result
}

/** Local calendar date (YYYY-MM-DD), not UTC. */
export function localIsoDate(now = new Date()): string {
  const year = now.getFullYear()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function formatWatchedDate(
  isoDate: string,
  locale: CalendarLocale,
  style: 'long' | 'short' = 'long',
): string {
  const [year, month, day] = isoDate.split('-').map(Number)
  return new Intl.DateTimeFormat(locale === 'ru' ? 'ru-RU' : 'en-GB', {
    day: 'numeric',
    month: style === 'short' ? 'short' : 'long',
    year: 'numeric',
  }).format(new Date(year, month - 1, day))
}

export function isDayWatched(locale: CalendarLocale, day: number): boolean {
  return readWatchedMap()[locale].includes(day)
}

export function setDayWatched(
  locale: CalendarLocale,
  day: number,
  watched: boolean,
): void {
  const map = readWatchedMap()
  const set = new Set(map[locale])
  if (watched) set.add(day)
  else set.delete(day)
  map[locale] = [...set].sort((a, b) => a - b)
  writeWatchedMap(map)

  if (!watched) {
    setWatchedDate(locale, day, null)
    setUserRating(locale, day, null)
  }
}

export function loadWatchedDays(locale: CalendarLocale): Set<number> {
  return new Set(readWatchedMap()[locale])
}

export function loadWatchedDates(locale: CalendarLocale): Record<number, string> {
  return recordsToNumberKeys(readDateMap()[locale])
}

export function setWatchedDate(
  locale: CalendarLocale,
  day: number,
  isoDate: string | null,
): void {
  if (!isCalendarDay(day)) return
  const map = readDateMap()
  const next = { ...map[locale] }
  if (isoDate && isIsoDate(isoDate)) next[String(day)] = isoDate
  else delete next[String(day)]
  map[locale] = next
  writeDateMap(map)
}

export function loadUserRatings(locale: CalendarLocale): Record<number, number> {
  return recordsToNumberKeys(readRatingMap()[locale])
}

export function setUserRating(
  locale: CalendarLocale,
  day: number,
  rating: number | null,
): void {
  if (!isCalendarDay(day)) return
  const map = readRatingMap()
  const next = { ...map[locale] }
  if (rating != null && isUserRating(rating)) next[String(day)] = rating
  else delete next[String(day)]
  map[locale] = next
  writeRatingMap(map)
}
