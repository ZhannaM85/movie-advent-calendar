import { useTranslation } from 'react-i18next'
import { MAX_USER_RATING } from '../lib/watchedStorage'

interface MovieRatingProps {
  value: number | null
  onChange: (rating: number | null) => void
}

export function MovieRating({ value, onChange }: MovieRatingProps) {
  const { t } = useTranslation()

  return (
    <div className="space-y-1.5">
      <p className="text-sm font-semibold text-ink">{t('yourRating')}</p>
      <div className="flex flex-wrap items-center gap-2">
        <div
          className="inline-flex items-center gap-1"
          role="radiogroup"
          aria-label={t('yourRating')}
        >
          {Array.from({ length: MAX_USER_RATING }, (_, index) => {
            const star = index + 1
            const selected = value != null && star <= value
            return (
              <button
                key={star}
                type="button"
                role="radio"
                aria-checked={value === star}
                aria-label={t('starRating', { count: star })}
                onClick={() => onChange(value === star ? null : star)}
                className={[
                  'rounded-md px-1 py-0.5 text-xl leading-none transition',
                  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold',
                  selected ? 'text-gold' : 'text-muted/50 hover:text-gold/80',
                ].join(' ')}
              >
                ★
              </button>
            )
          })}
        </div>
        <span className="text-sm text-muted">
          {value == null ? t('ratingOptional') : t('starRating', { count: value })}
        </span>
      </div>
    </div>
  )
}
