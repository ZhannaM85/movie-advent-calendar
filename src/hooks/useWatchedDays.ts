import { useCallback, useState } from 'react'
import {
  loadUserRatings,
  loadWatchedDays,
  setDayWatched,
  setUserRating as persistUserRating,
} from '../lib/watchedStorage'
import type { CalendarLocale } from '../types/movie'

interface LocaleWatchState {
  watched: Set<number>
  ratings: Record<number, number>
}

type WatchByLocale = Record<CalendarLocale, LocaleWatchState>

function loadLocale(locale: CalendarLocale): LocaleWatchState {
  return {
    watched: loadWatchedDays(locale),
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
        const ratings = { ...current.ratings }

        if (makingWatched) watched.add(day)
        else {
          watched.delete(day)
          delete ratings[day]
        }

        setDayWatched(locale, day, makingWatched)
        return { ...prev, [locale]: { watched, ratings } }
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
    rating: (day: number) => state.ratings[day] ?? null,
    watchedCount: state.watched.size,
    toggleWatched,
    setRating,
  }
}
