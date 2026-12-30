import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { formatWatchedDate } from '../lib/watchedStorage'
import { posterUrl, tmdbMovieUrl } from '../services/tmdb'
import type { CalendarLocale, ResolvedDay } from '../types/movie'
import { MovieRating } from './MovieRating'
import { WatchedToggle } from './WatchedToggle'

interface MovieDetailSheetProps {
  day: ResolvedDay | null
  locale: CalendarLocale
  isToday?: boolean
  watched?: boolean
  watchedAt?: string | null
  rating?: number | null
  altTitle?: string
  onToggleWatched?: () => void
  onRatingChange?: (rating: number | null) => void
  onClose: () => void
}

export function MovieDetailSheet({
  day,
  locale,
  isToday = false,
  watched = false,
  watchedAt = null,
  rating = null,
  altTitle,
  onToggleWatched,
  onRatingChange,
  onClose,
}: MovieDetailSheetProps) {
  const { t } = useTranslation()

  useEffect(() => {
    if (!day) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [day, onClose])

  if (!day) return null

  const title =
    day.entry.displayTitle?.[locale] ??
    day.movie?.title ??
    day.entry.tmdbQuery
  const poster = posterUrl(day.movie?.poster_path ?? null, 'w500')
  const year = day.movie?.release_date?.slice(0, 4)
  const overview = day.movie?.overview?.trim()

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-pine-deep/70 p-0 sm:items-center sm:p-6"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-snow shadow-xl sm:rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-pine/10 bg-snow/95 px-4 py-3 backdrop-blur">
          <p className="text-sm font-semibold text-muted">
            {t('dayLabel', { day: day.entry.day })}
            {isToday && (
              <span className="ml-2 rounded-full bg-berry/15 px-2 py-0.5 text-berry">
                {t('today')}
              </span>
            )}
            {watched && (
              <span className="ml-2 rounded-full bg-berry/15 px-2 py-0.5 text-berry">
                {t('watched')}
              </span>
            )}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full px-3 py-1.5 text-sm font-semibold text-pine hover:bg-pine/10"
          >
            {t('close')}
          </button>
        </div>

        <div className="grid gap-4 p-4 sm:grid-cols-[140px_1fr]">
          <div className="relative mx-auto aspect-[2/3] w-36 overflow-hidden rounded-2xl bg-frost shadow-sm sm:mx-0 sm:w-full">
            {poster ? (
              <img src={poster} alt="" className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-muted">
                {day.status === 'loading' ? t('loading') : '—'}
              </div>
            )}
            {onToggleWatched && (
              <div className="absolute bottom-2 right-2">
                <WatchedToggle
                  watched={watched}
                  onToggle={onToggleWatched}
                  size="md"
                />
              </div>
            )}
          </div>

          <div className="space-y-3">
            <h2 className="font-display text-2xl font-semibold leading-tight text-ink">
              {title}
            </h2>
            {altTitle && <p className="text-base italic text-muted">{altTitle}</p>}

            <dl className="flex flex-wrap gap-3 text-sm text-muted">
              {year && (
                <div>
                  <dt className="inline font-semibold text-ink">{t('releaseYear')}: </dt>
                  <dd className="inline">{year}</dd>
                </div>
              )}
              {day.movie && day.movie.vote_average > 0 && (
                <div>
                  <dt className="inline font-semibold text-ink">{t('rating')}: </dt>
                  <dd className="inline">{day.movie.vote_average.toFixed(1)}</dd>
                </div>
              )}
              {watched && watchedAt && (
                <div>
                  <dt className="inline font-semibold text-ink">
                    {t('watchedOn', { date: formatWatchedDate(watchedAt, locale) })}
                  </dt>
                </div>
              )}
            </dl>

            {watched && onRatingChange && (
              <MovieRating value={rating} onChange={onRatingChange} />
            )}

            <div>
              <h3 className="mb-1 text-sm font-semibold text-ink">{t('overview')}</h3>
              {day.status === 'missing-key' && (
                <p className="text-sm text-muted">{t('missingKey')}</p>
              )}
              {day.status === 'error' && (
                <p className="text-sm text-muted">{t('resolveError')}</p>
              )}
              {day.status === 'ready' && (
                <p className="text-sm leading-relaxed text-muted">
                  {overview || t('noOverview')}
                </p>
              )}
              {day.status === 'loading' && (
                <p className="text-sm text-muted">{t('loading')}</p>
              )}
            </div>

            {day.movie && (
              <a
                href={tmdbMovieUrl(day.movie.id)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-pine px-4 py-2 text-sm font-semibold text-white hover:brightness-110"
              >
                {t('openOnTmdb')}
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
