export interface Movie {
  id: number
  title: string
  overview: string
  poster_path: string | null
  backdrop_path: string | null
  release_date: string
  vote_average: number
  vote_count: number
  popularity: number
  runtime?: number
  tagline?: string
}

export type CalendarLocale = 'en' | 'ru'

export interface CalendarEntry {
  day: number
  /** English search query for TMDB (stable across UI languages). */
  tmdbQuery: string
  /** Optional year hint to disambiguate search results. */
  year?: number
  /** Optional IMDb ID (e.g. tt22148456); resolved via TMDB /find instead of title search. */
  imdbId?: string
  displayTitle?: {
    en: string
    ru: string
  }
}

export interface ResolvedDay {
  entry: CalendarEntry
  movie: Movie | null
  status: 'loading' | 'ready' | 'error' | 'missing-key'
}
