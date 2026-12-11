import type { CalendarLocale } from '../types/movie'

const STORAGE_KEY = 'movie-advent-watched:v1'

type WatchedMap = Record<CalendarLocale, number[]>

function emptyMap(): WatchedMap {
  return { en: [], ru: [] }
}

function readMap(): WatchedMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return emptyMap()
    const parsed = JSON.parse(raw) as Partial<WatchedMap>
    return {
      en: Array.isArray(parsed.en) ? parsed.en.filter((d) => d >= 1 && d <= 31) : [],
      ru: Array.isArray(parsed.ru) ? parsed.ru.filter((d) => d >= 1 && d <= 31) : [],
    }
  } catch {
    return emptyMap()
  }
}

function writeMap(map: WatchedMap): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map))
  } catch {
    // Ignore quota / private mode failures.
  }
}

export function isDayWatched(locale: CalendarLocale, day: number): boolean {
  return readMap()[locale].includes(day)
}

export function setDayWatched(
  locale: CalendarLocale,
  day: number,
  watched: boolean,
): void {
  const map = readMap()
  const set = new Set(map[locale])
  if (watched) set.add(day)
  else set.delete(day)
  map[locale] = [...set].sort((a, b) => a - b)
  writeMap(map)
}

export function loadWatchedDays(locale: CalendarLocale): Set<number> {
  return new Set(readMap()[locale])
}
