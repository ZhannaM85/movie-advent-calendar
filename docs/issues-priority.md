# Issues Priority List

Active work queue only. Work top-to-bottom; dependencies are noted on each GitHub issue.

Initial backlog (Tier 1) is the planned MVP sequence filed at project start.

---

## Tier 1 — MVP (2026-12-11)

| # | Status | Issue | Notes |
|---|--------|-------|-------|
| [#1](https://github.com/ZhannaM85/movie-advent-calendar/issues/1) | 🔲 Open | Scaffold Vite/React/TS/Tailwind app with GitHub Pages base | Foundation. |
| [#4](https://github.com/ZhannaM85/movie-advent-calendar/issues/4) | 🔲 Open | Add EN/RU i18n and language toggle | Depends on #1. |
| [#3](https://github.com/ZhannaM85/movie-advent-calendar/issues/3) | 🔲 Open | Curate English Dec 1–31 holiday movie calendar | Depends on #1. Content only. |
| [#2](https://github.com/ZhannaM85/movie-advent-calendar/issues/2) | 🔲 Open | Curate Russian Dec 1–31 New Year movie calendar | Depends on #1. Content only. |
| [#5](https://github.com/ZhannaM85/movie-advent-calendar/issues/5) | 🔲 Open | TMDB client with localStorage cache for posters and overviews | Depends on #1; uses #2/#3 data. |
| [#7](https://github.com/ZhannaM85/movie-advent-calendar/issues/7) | 🔲 Open | Mobile-first calendar UI with today highlight | Depends on #2–#5. |
| [#6](https://github.com/ZhannaM85/movie-advent-calendar/issues/6) | 🔲 Open | Movie detail sheet for each calendar day | Depends on #7. |
| [#8](https://github.com/ZhannaM85/movie-advent-calendar/issues/8) | 🔲 Open | GitHub Pages deploy workflow and TMDB secret docs | Depends on #1; can parallelize with UI. |

### Intended order
1 → (4 ∥ 3 ∥ 2 ∥ 5 ∥ 8) → 7 → 6
