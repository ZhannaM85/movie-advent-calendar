import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { CalendarGrid } from './components/CalendarGrid'
import { LanguageToggle } from './components/LanguageToggle'
import { MovieDetailSheet } from './components/MovieDetailSheet'
import { WatchedToggle } from './components/WatchedToggle'
import {
  getTodayDecemberDay,
  useResolvedCalendar,
} from './hooks/useResolvedCalendar'
import { useWatchedDays } from './hooks/useWatchedDays'
import { hasTmdbApiKey, posterUrl } from './services/tmdb'
import type { CalendarLocale, ResolvedDay } from './types/movie'

export default function App() {
  const { t } = useTranslation()
  const { days, locale } = useResolvedCalendar()
  const { isWatched, toggleWatched } = useWatchedDays(locale)
  const todayDay = useMemo(() => getTodayDecemberDay(), [])
  const [selectedDay, setSelectedDay] = useState<number | null>(null)

  const todayEntry = todayDay
    ? (days.find((d) => d.entry.day === todayDay) ?? null)
    : null
  const selected =
    selectedDay == null
      ? null
      : (days.find((d) => d.entry.day === selectedDay) ?? null)

  return (
    <div className="mx-auto min-h-full w-full max-w-6xl px-4 pb-16 pt-6 sm:px-6 sm:pt-10">
      <header className="mb-8 flex flex-col gap-5 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-xl space-y-2">
          <p className="text-sm font-semibold tracking-wide text-gold uppercase">
            {t('calendarHeading')}
          </p>
          <h1 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
            {t('appName')}
          </h1>
          <p className="text-base text-muted sm:text-lg">{t('tagline')}</p>
        </div>
        <LanguageToggle />
      </header>

      {!hasTmdbApiKey() && (
        <div
          className="mb-6 rounded-2xl border border-gold/40 bg-gold/10 px-4 py-3 text-sm text-ink"
          role="status"
        >
          {t('missingKey')}
        </div>
      )}

      {todayEntry && (
        <section className="mb-8 rounded-3xl border border-berry/30 bg-snow/80 p-4 shadow-lg shadow-pine-deep/40 backdrop-blur sm:p-5">
          <div className="mb-3 flex items-center gap-2">
            <span className="rounded-full bg-berry px-2.5 py-1 text-xs font-semibold text-white">
              {t('today')}
            </span>
            <h2 className="font-display text-lg font-semibold text-ink">
              {t('dayLabel', { day: todayEntry.entry.day })}
            </h2>
            {isWatched(todayEntry.entry.day) && (
              <span className="rounded-full bg-berry/15 px-2 py-0.5 text-xs font-semibold text-berry">
                {t('watched')}
              </span>
            )}
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSelectedDay(todayEntry.entry.day)}
              className="flex min-w-0 flex-1 items-center gap-4 rounded-2xl text-left transition hover:bg-frost/80"
            >
              <TodayPoster day={todayEntry} locale={locale} />
              <div className="min-w-0 flex-1">
                <p className="truncate font-display text-xl font-semibold text-ink">
                  {todayEntry.entry.displayTitle?.[locale] ??
                    todayEntry.movie?.title ??
                    todayEntry.entry.tmdbQuery}
                </p>
                <p className="mt-1 text-sm text-muted">{t('openDetails')}</p>
              </div>
            </button>
            <WatchedToggle
              watched={isWatched(todayEntry.entry.day)}
              onToggle={() => toggleWatched(todayEntry.entry.day)}
              size="md"
            />
          </div>
        </section>
      )}

      <CalendarGrid
        days={days}
        locale={locale}
        todayDay={todayDay}
        isWatched={isWatched}
        onOpenDay={(day) => setSelectedDay(day.entry.day)}
        onToggleWatched={toggleWatched}
      />

      <MovieDetailSheet
        day={selected}
        locale={locale}
        isToday={selectedDay != null && selectedDay === todayDay}
        watched={selectedDay != null ? isWatched(selectedDay) : false}
        onToggleWatched={
          selectedDay != null ? () => toggleWatched(selectedDay) : undefined
        }
        onClose={() => setSelectedDay(null)}
      />
    </div>
  )
}

function TodayPoster({
  day,
  locale,
}: {
  day: ResolvedDay
  locale: CalendarLocale
}) {
  const src = posterUrl(day.movie?.poster_path ?? null, 'w185')
  const title =
    day.entry.displayTitle?.[locale] ??
    day.movie?.title ??
    day.entry.tmdbQuery

  return (
    <div className="h-24 w-16 shrink-0 overflow-hidden rounded-xl bg-frost shadow-sm">
      {src ? (
        <img src={src} alt="" className="h-full w-full object-cover" />
      ) : (
        <div className="flex h-full items-center justify-center px-1 text-center text-[10px] text-muted">
          {day.status === 'loading' ? '…' : title.slice(0, 12)}
        </div>
      )}
    </div>
  )
}
