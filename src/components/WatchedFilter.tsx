import { useTranslation } from 'react-i18next'

export type WatchedFilterValue = 'all' | 'watched' | 'unwatched'

const OPTIONS: { value: WatchedFilterValue; labelKey: string }[] = [
  { value: 'all', labelKey: 'filterAll' },
  { value: 'watched', labelKey: 'filterWatched' },
  { value: 'unwatched', labelKey: 'filterUnwatched' },
]

interface WatchedFilterProps {
  value: WatchedFilterValue
  onChange: (value: WatchedFilterValue) => void
}

export function WatchedFilter({ value, onChange }: WatchedFilterProps) {
  const { t } = useTranslation()

  return (
    <div
      className="inline-flex rounded-full border border-gold/25 bg-snow/80 p-1 shadow-sm backdrop-blur"
      role="group"
      aria-label={t('filterLabel')}
    >
      {OPTIONS.map((opt) => {
        const active = value === opt.value
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={[
              'rounded-full px-3 py-1.5 text-sm font-semibold transition',
              active
                ? 'bg-pine text-white shadow-sm'
                : 'text-muted hover:text-ink',
            ].join(' ')}
            aria-pressed={active}
          >
            {t(opt.labelKey)}
          </button>
        )
      })}
    </div>
  )
}
