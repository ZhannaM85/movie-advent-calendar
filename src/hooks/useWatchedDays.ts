import { useCallback, useState } from 'react'
import {
  loadUserRatings,
  loadWatchedDates,
  loadWatchedDays,
  localIsoDate,
  setDayWatched,
  setUserRating as persistUserRating,
  setWatchedDate,
} from '../lib/watchedStorage'
import type { CalendarLocale } from '../types/movie'

interface LocaleWatchState {
  watched: Set<number>
  dates: Record<number, string>
  ratings: Record<number, number>
}

type WatchByLocale = Record<CalendarLocale, LocaleWatchState>

function loadLocale(locale: CalendarLocale): LocaleWatchState {
  return {
    watched: loadWatchedDays(locale),
    dates: loadWatchedDates(locale),
    ratings: loadUserRatings(locale),
  }
}

function loadAll(): WatchByLocale {
  return {
    en: loadLocale('en'),
    ru: loadLocale('ru'),
  }
}

export function useWatchedDays(locale: CalendarLocale) {
  const [byLocale, setByLocale] = useState<WatchByLocale>(loadAll)

  const toggleWatched = useCallback(
    (day: number) => {
      setByLocale((prev) => {
        const current = prev[locale]
        const makingWatched = !current.watched.has(day)
        const watched = new Set(current.watched)
        const dates = { ...current.dates }
        const ratings = { ...current.ratings }

        if (makingWatched) {
          watched.add(day)
          const isoDate = localIsoDate()
          dates[day] = isoDate
          setWatchedDate(locale, day, isoDate)
        } else {
          watched.delete(day)
          delete dates[day]
          delete ratings[day]
        }

        setDayWatched(locale, day, makingWatched)
        return { ...prev, [locale]: { watched, dates, ratings } }
      })
    },
    [locale],
  )

  const setRating = useCallback(
    (day: number, rating: number | null) => {
      setByLocale((prev) => {
        const current = prev[locale]
        if (!current.watched.has(day)) return prev
        const ratings = { ...current.ratings }
        if (rating == null) delete ratings[day]
        else ratings[day] = rating
        persistUserRating(locale, day, rating)
        return { ...prev, [locale]: { ...current, ratings } }
      })
    },
    [locale],
  )

  const state = byLocale[locale]

  return {
    isWatched: (day: number) => state.watched.has(day),
    watchedAt: (day: number) => state.dates[day] ?? null,
    rating: (day: number) => state.ratings[day] ?? null,
    watchedCount: state.watched.size,
    toggleWatched,
    setRating,
  }
}
