import { useTranslation } from 'react-i18next'
import { persistLanguage } from '../i18n'
import type { CalendarLocale } from '../types/movie'

export function LanguageToggle() {
  const { t, i18n } = useTranslation()
  const current = (i18n.resolvedLanguage?.startsWith('ru') ? 'ru' : 'en') as CalendarLocale

  function setLang(lang: CalendarLocale) {
    persistLanguage(lang)
    void i18n.changeLanguage(lang)
  }

  return (
    <div
      className="inline-flex rounded-full border border-pine/20 bg-white/70 p-1 shadow-sm backdrop-blur"
      role="group"
      aria-label={t('language')}
    >
      {(['en', 'ru'] as const).map((lang) => {
        const active = current === lang
        return (
          <button
            key={lang}
            type="button"
            onClick={() => setLang(lang)}
            className={[
              'min-w-11 rounded-full px-3 py-1.5 text-sm font-semibold transition',
              active
                ? 'bg-pine text-white shadow-sm'
                : 'text-muted hover:text-ink',
            ].join(' ')}
            aria-pressed={active}
          >
            {lang === 'en' ? t('langEn') : t('langRu')}
          </button>
        )
      })}
    </div>
  )
}
