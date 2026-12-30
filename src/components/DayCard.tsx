import { useTranslation } from 'react-i18next'
import { posterUrl } from '../services/tmdb'
import type { CalendarLocale, ResolvedDay } from '../types/movie'
import { formatWatchedDate } from '../lib/watchedStorage'
import { StarRatingDisplay } from './StarRatingDisplay'
import { WatchedToggle } from './WatchedToggle'

interface DayCardProps {
  day: ResolvedDay
  locale: CalendarLocale
  isToday: boolean
  watched: boolean
  watchedAt: string | null
  rating: number | null
  altTitle?: string
  onOpen: () => void
  onToggleWatched: () => void
}

export function DayCard({
  day,
  locale,
  isToday,
  watched,
  watchedAt,
  rating,
  altTitle,
  onOpen,
  onToggleWatched,
}: DayCardProps) {
  const { t } = useTranslation()
  const title =
    day.entry.displayTitle?.[locale] ??
    day.movie?.title ??
    day.entry.tmdbQuery
  const poster = posterUrl(day.movie?.poster_path ?? null, 'w342')
  const year = day.movie?.release_date?.slice(0, 4)
  const watchedDateLabel =
    watched && watchedAt
      ? t('watchedOn', { date: formatWatchedDate(watchedAt, locale, 'short') })
      : null

  return (
    <div
      className={[
        'group relative flex w-full flex-col overflow-hidden rounded-2xl border text-left transition',
        'bg-snow/80 shadow-lg shadow-pine-deep/40 backdrop-blur hover:-translate-y-0.5 hover:shadow-xl',
        isToday
          ? 'border-berry/50 ring-2 ring-berry/35'
          : watched
            ? 'border-berry/40'
            : 'border-gold/15',
      ].join(' ')}
    >
      <button
        type="button"
        onClick={onOpen}
        className={[
          'flex w-full flex-col text-left transition-opacity duration-300',
          // Dim poster and card copy when watched; the bauble stays a sibling at full strength.
          watched ? 'opacity-60' : 'opacity-100',
        ].join(' ')}
        aria-label={[
          `${t('dayLabel', { day: day.entry.day })}: ${title}`,
          watched ? t('watched') : null,
          watchedDateLabel,
          watched && rating != null ? t('starRating', { count: rating }) : null,
        ]
          .filter(Boolean)
          .join('. ')}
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

        <div className="flex flex-1 flex-col gap-1 p-3 pb-12 pr-12">
          <p className="line-clamp-2 font-display text-[0.95rem] font-semibold leading-snug text-ink">
            {title}
          </p>
          {altTitle && (
            <p className="line-clamp-2 text-xs italic text-muted">{altTitle}</p>
          )}
          {year && <p className="text-xs text-muted">{year}</p>}
          {watchedDateLabel && (
            <p className="text-xs text-muted">{watchedDateLabel}</p>
          )}
          {watched && rating != null && (
            <StarRatingDisplay value={rating} className="text-xs text-gold" />
          )}
        </div>
      </button>

      <div className="absolute bottom-3 right-3 z-10">
        <WatchedToggle watched={watched} onToggle={onToggleWatched} />
      </div>
    </div>
  )
}
