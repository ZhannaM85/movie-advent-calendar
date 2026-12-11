import { useEffect, useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { getCalendar } from '../data/calendars'
import { hasTmdbApiKey, resolveCalendarMovie } from '../services/tmdb'
import { toTmdbLanguage } from '../i18n'
import type { CalendarEntry, CalendarLocale, ResolvedDay } from '../types/movie'

const CONCURRENCY = 4

function dayKey(locale: CalendarLocale, entry: CalendarEntry): string {
  return `${locale}:${entry.day}:${entry.tmdbQuery}`
}

export function useResolvedCalendar(): {
  days: ResolvedDay[]
  locale: CalendarLocale
} {
  const { i18n } = useTranslation()
  const locale = (i18n.resolvedLanguage?.startsWith('ru') ? 'ru' : 'en') as CalendarLocale
  const entries = useMemo(() => getCalendar(locale), [locale])
  const [resolvedByKey, setResolvedByKey] = useState<Record<string, ResolvedDay>>({})

  const days = useMemo(
    () =>
      entries.map((entry) => {
        const key = dayKey(locale, entry)
        return (
          resolvedByKey[key] ?? {
            entry,
            movie: null,
            status: hasTmdbApiKey() ? 'loading' : 'missing-key',
          }
        )
      }),
    [entries, locale, resolvedByKey],
  )

  useEffect(() => {
    let cancelled = false

    if (!hasTmdbApiKey()) {
      return () => {
        cancelled = true
      }
    }

    const language = toTmdbLanguage(locale)

    async function runQueue() {
      let index = 0

      async function worker() {
        while (index < entries.length) {
          const current = index
          index += 1
          const entry = entries[current]
          const key = dayKey(locale, entry)
          try {
            const movie = await resolveCalendarMovie(entry, language)
            if (cancelled) return
            setResolvedByKey((prev) => ({
              ...prev,
              [key]: {
                entry,
                movie,
                status: movie ? 'ready' : 'error',
              },
            }))
          } catch {
            if (cancelled) return
            setResolvedByKey((prev) => ({
              ...prev,
              [key]: { entry, movie: null, status: 'error' },
            }))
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
