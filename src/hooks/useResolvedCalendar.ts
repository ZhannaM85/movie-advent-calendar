import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { getCalendar } from '../data/calendars'
import { hasTmdbApiKey, resolveCalendarMovie } from '../services/tmdb'
import { toTmdbLanguage } from '../i18n'
import type { CalendarLocale, ResolvedDay } from '../types/movie'

const CONCURRENCY = 4

export function useResolvedCalendar(): {
  days: ResolvedDay[]
  locale: CalendarLocale
} {
  const { i18n } = useTranslation()
  const locale = (i18n.resolvedLanguage?.startsWith('ru') ? 'ru' : 'en') as CalendarLocale
  const entries = useMemo(() => getCalendar(locale), [locale])
  const [days, setDays] = useState<ResolvedDay[]>(() =>
    entries.map((entry) => ({
      entry,
      movie: null,
      status: hasTmdbApiKey() ? 'loading' : 'missing-key',
    })),
  )

  useEffect(() => {
    let cancelled = false
    const language = toTmdbLanguage(locale)

    setDays(
      entries.map((entry) => ({
        entry,
        movie: null,
        status: hasTmdbApiKey() ? 'loading' : 'missing-key',
      })),
    )

    if (!hasTmdbApiKey()) return () => {
      cancelled = true
    }

    async function runQueue() {
      let index = 0

      async function worker() {
        while (index < entries.length) {
          const current = index
          index += 1
          const entry = entries[current]
          try {
            const movie = await resolveCalendarMovie(entry, language)
            if (cancelled) return
            setDays((prev) => {
              const next = [...prev]
              next[current] = {
                entry,
                movie,
                status: movie ? 'ready' : 'error',
              }
              return next
            })
          } catch {
            if (cancelled) return
            setDays((prev) => {
              const next = [...prev]
              next[current] = { entry, movie: null, status: 'error' }
              return next
            })
          }
        }
      }

      await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()))
    }

    void runQueue()

    return () => {
      cancelled = true
    }
  }, [entries, locale])

  return { days, locale }
}

export function getTodayDecemberDay(now = new Date()): number | null {
  if (now.getMonth() !== 11) return null
  return now.getDate()
}
