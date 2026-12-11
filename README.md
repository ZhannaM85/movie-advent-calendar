# Movie Advent Calendar

A small mobile-friendly December movie calendar with English and Russian curated lists. Posters and overviews come from [TMDB](https://www.themoviedb.org/).

Live site (after Pages is enabled): `https://<your-github-user>.github.io/movie-advent-calendar/`

## Features

- Curated **Dec 1–31** calendars (EN = international holiday films, RU = Russian New Year classics)
- Language toggle (EN / RU) for UI and calendar set
- Full month always visible; **today** is highlighted
- Tap a day for overview, year, rating, and TMDB link
- Client-side TMDB search with `localStorage` cache

## Setup

1. Clone the repo.
2. Copy `.env.example` to `.env` and set your TMDB v3 API key:

   ```bash
   cp .env.example .env
   ```

3. Install and run:

   ```bash
   npm install
   npm run dev
   ```

## GitHub Pages deploy

1. Create the GitHub repository and push `main`.
2. Repo **Settings → Pages → Build and deployment**: Source = **GitHub Actions**.
3. Add repository secret **`VITE_TMDB_API_KEY`** (same key as local `.env`).
4. Push to `main` (or run the **Deploy to GitHub Pages** workflow manually).

The production Vite `base` is `/movie-advent-calendar/` so the app is meant to be hosted at that project path.

## Scripts

| Command        | Description              |
| -------------- | ------------------------ |
| `npm run dev`  | Local Vite dev server    |
| `npm run build`| Typecheck + production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Oxlint                   |

## Stack

Vite, React 19, TypeScript, Tailwind CSS v4, react-i18next, React Router (`HashRouter` for Pages), TMDB API.
