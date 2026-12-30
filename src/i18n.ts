import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import type { CalendarLocale } from './types/movie'

const STORAGE_KEY = 'movie-advent-lang'
const SUPPORTED = ['en', 'ru'] as const

function getInitialLanguage(): CalendarLocale {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored && SUPPORTED.includes(stored as CalendarLocale)) {
    return stored as CalendarLocale
  }
  if (navigator.language.toLowerCase().startsWith('ru')) return 'ru'
  return 'en'
}

export function persistLanguage(lang: CalendarLocale): void {
  localStorage.setItem(STORAGE_KEY, lang)
}

export function toTmdbLanguage(lang: CalendarLocale): string {
  return lang === 'ru' ? 'ru-RU' : 'en-US'
}

void i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: {
        appName: 'Movie Advent Calendar',
        tagline: 'One holiday film for every day of December.',
        today: 'Today',
        dayLabel: 'December {{day}}',
        language: 'Language',
        langEn: 'EN',
        langRu: 'RU',
        openDetails: 'View details',
        close: 'Close',
        overview: 'Overview',
        releaseYear: 'Year',
        rating: 'TMDB rating',
        yourRating: 'Your rating',
        ratingOptional: 'Optional',
        starRating_one: '{{count}} star',
        starRating_other: '{{count}} stars',
        watchedOn: 'Watched on {{date}}',
        watchedCount: '{{count}} watched',
        unwatchedCount: '{{count}} not watched',
        openOnTmdb: 'Open on TMDB',
        loading: 'Loading…',
        missingKey:
          'Add VITE_TMDB_API_KEY to a local .env file (and GitHub Actions secrets for deploy) to load posters.',
        resolveError: 'Could not load this title from TMDB.',
        noOverview: 'No overview available.',
        calendarHeading: 'December',
        markWatched: 'Mark as watched',
        markUnwatched: 'Mark as not watched',
        watched: 'Watched',
        filterLabel: 'Filter movies',
        filterAll: 'All',
        filterWatched: 'Watched',
        filterUnwatched: 'Not watched',
        filterEmpty: 'No movies match this filter.',
        showRuTitles: 'Show Russian titles',
      },
    },
    ru: {
      translation: {
        appName: 'Адвент-календарь фильмов',
        tagline: 'Один праздничный фильм на каждый день декабря.',
        today: 'Сегодня',
        dayLabel: '{{day}} декабря',
        language: 'Язык',
        langEn: 'EN',
        langRu: 'RU',
        openDetails: 'Подробнее',
        close: 'Закрыть',
        overview: 'Описание',
        releaseYear: 'Год',
        rating: 'Рейтинг TMDB',
        yourRating: 'Ваша оценка',
        ratingOptional: 'Необязательно',
        starRating_one: '{{count}} звезда',
        starRating_few: '{{count}} звезды',
        starRating_many: '{{count}} звёзд',
        starRating_other: '{{count}} звезды',
        watchedOn: 'Просмотрено {{date}}',
        watchedCount: 'Просмотрено: {{count}}',
        unwatchedCount: 'Не просмотрено: {{count}}',
        openOnTmdb: 'Открыть на TMDB',
        loading: 'Загрузка…',
        missingKey:
          'Добавьте VITE_TMDB_API_KEY в локальный .env (и в secrets GitHub Actions для деплоя), чтобы загружались постеры.',
        resolveError: 'Не удалось загрузить этот фильм из TMDB.',
        noOverview: 'Описание недоступно.',
        calendarHeading: 'Декабрь',
        markWatched: 'Отметить как просмотренный',
        markUnwatched: 'Снять отметку о просмотре',
        watched: 'Просмотрено',
        filterLabel: 'Фильтр фильмов',
        filterAll: 'Все',
        filterWatched: 'Просмотренные',
        filterUnwatched: 'Не просмотренные',
        filterEmpty: 'Нет фильмов по этому фильтру.',
        showRuTitles: 'Показывать русские названия',
      },
    },
  },
  lng: getInitialLanguage(),
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})

export default i18n
