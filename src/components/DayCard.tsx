import { useTranslation } from 'react-i18next'
import { posterUrl } from '../services/tmdb'
import type { CalendarLocale, ResolvedDay } from '../types/movie'

interface DayCardProps {
  day: ResolvedDay
  locale: CalendarLocale
  isToday: boolean
  onOpen: () => void
}

export function DayCard({ day, locale, isToday, onOpen }: DayCardProps) {
  const { t } = useTranslation()
  const title =
    day.entry.displayTitle?.[locale] ??
    day.movie?.title ??
    day.entry.tmdbQuery
  const poster = posterUrl(day.movie?.poster_path ?? null, 'w342')
  const year = day.movie?.release_date?.slice(0, 4)

  return (
    <button
      type="button"
      onClick={onOpen}
      className={[
        'group flex w-full flex-col overflow-hidden rounded-2xl border text-left transition',
        'bg-white/75 shadow-sm backdrop-blur hover:-translate-y-0.5 hover:shadow-md',
        isToday
          ? 'border-berry/50 ring-2 ring-berry/30'
          : 'border-pine/10',
      ].join(' ')}
      aria-label={`${t('dayLabel', { day: day.entry.day })}: ${title}`}
    >
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-frost">
        {day.status === 'loading' && (
          <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-frost to-pine/10" />
        )}
        {poster ? (
          <img
            src={poster}
            alt=""
            className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
            loading="lazy"
          />
        ) : day.status !== 'loading' ? (
          <div className="flex h-full items-center justify-center px-3 text-center text-sm text-muted">
            {day.status === 'missing-key' ? 'TMDB' : title}
          </div>
        ) : null}

        <div className="absolute left-2 top-2 flex items-center gap-1.5">
          <span className="rounded-full bg-pine-deep/90 px-2.5 py-1 text-xs font-semibold text-white">
            {day.entry.day}
          </span>
          {isToday && (
            <span className="rounded-full bg-berry px-2 py-1 text-xs font-semibold text-white">
              {t('today')}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-1 p-3">
        <p className="line-clamp-2 font-display text-[0.95rem] font-semibold leading-snug text-ink">
          {title}
        </p>
        {year && <p className="text-xs text-muted">{year}</p>}
      </div>
    </button>
  )
}
