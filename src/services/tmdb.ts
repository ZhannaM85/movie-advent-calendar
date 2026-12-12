import type { CalendarEntry, Movie } from '../types/movie'

const API_KEY = import.meta.env.VITE_TMDB_API_KEY as string | undefined
const BASE_URL = 'https://api.themoviedb.org/3'
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p'
const CACHE_PREFIX = 'movie-advent-tmdb:v1:'

export function hasTmdbApiKey(): boolean {
  return Boolean(API_KEY && API_KEY.trim())
}

export function posterUrl(
  path: string | null,
  size: 'w185' | 'w342' | 'w500' | 'original' = 'w342',
): string {
  if (!path) return ''
  return `${IMAGE_BASE_URL}/${size}${path}`
}

function cacheKey(entry: CalendarEntry, language: string): string {
  return `${CACHE_PREFIX}${language}:${entry.day}:${entry.tmdbQuery.toLowerCase()}:${entry.year ?? ''}`
}

function readCache(key: string): Movie | null | undefined {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) return undefined
    if (raw === 'null') return null
    return JSON.parse(raw) as Movie
  } catch {
    return undefined
  }
}

function writeCache(key: string, movie: Movie | null): void {
  try {
    localStorage.setItem(key, JSON.stringify(movie))
  } catch {
    // Ignore quota / private mode failures.
  }
}

async function fetchTmdb<T>(
  endpoint: string,
  params: Record<string, string>,
  language: string,
): Promise<T> {
  if (!hasTmdbApiKey()) {
    throw new Error('Missing VITE_TMDB_API_KEY')
  }

  const url = new URL(`${BASE_URL}${endpoint}`)
  url.searchParams.set('api_key', API_KEY!)
  url.searchParams.set('language', language)
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value)
  }

  const response = await fetch(url.toString())
  if (!response.ok) {
    throw new Error(`TMDB API error: ${response.status} ${response.statusText}`)
  }
  return response.json() as Promise<T>
}

function pickBestResult(results: Movie[], year?: number): Movie | null {
  if (!results.length) return null
  if (!year) return results[0] ?? null

  const exact = results.find((m) => m.release_date?.startsWith(String(year)))
  if (exact) return exact

  const near = results.find((m) => {
    const y = Number(m.release_date?.slice(0, 4))
    return Number.isFinite(y) && Math.abs(y - year) <= 1
  })
  return near ?? results[0] ?? null
}

/**
 * Resolve a calendar entry to a TMDB movie, with localStorage caching.
 */
export async function resolveCalendarMovie(
  entry: CalendarEntry,
  language: string,
): Promise<Movie | null> {
  const key = cacheKey(entry, language)
  const cached = readCache(key)
  if (cached !== undefined) return cached

  let movie: Movie | null
  if (entry.imdbId) {
    const data = await fetchTmdb<{ movie_results: Movie[] }>(
      `/find/${entry.imdbId}`,
      { external_source: 'imdb_id' },
      language,
    )
    movie = data.movie_results?.[0] ?? null
  } else {
    const data = await fetchTmdb<{ results: Movie[] }>(
      '/search/movie',
      { query: entry.tmdbQuery },
      language,
    )
    movie = pickBestResult(data.results ?? [], entry.year)
  }
  writeCache(key, movie)
  return movie
}

export function tmdbMovieUrl(movieId: number): string {
  return `https://www.themoviedb.org/movie/${movieId}`
}
