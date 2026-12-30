import { useCallback, useState } from 'react'
import { loadWatchedDays, setDayWatched } from '../lib/watchedStorage'
import type { CalendarLocale } from '../types/movie'

type WatchedByLocale = Record<CalendarLocale, Set<number>>

function loadAll(): WatchedByLocale {
  return {
    en: loadWatchedDays('en'),
    ru: loadWatchedDays('ru'),
  }
}

export function useWatchedDays(locale: CalendarLocale) {
  const [byLocale, setByLocale] = useState<WatchedByLocale>(loadAll)

  const toggleWatched = useCallback(
    (day: number) => {
      setByLocale((prev) => {
        const current = new Set(prev[locale])
        const makingWatched = !current.has(day)
        if (makingWatched) current.add(day)
        else current.delete(day)
        setDayWatched(locale, day, makingWatched)
        return { ...prev, [locale]: current }
      })
    },
    [locale],
  )

  const watched = byLocale[locale]

  return {
    isWatched: (day: number) => watched.has(day),
    watchedCount: watched.size,
    toggleWatched,
  }
}
