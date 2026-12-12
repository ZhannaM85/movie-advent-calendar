import { useCallback, useState } from 'react'

const STORAGE_KEY = 'movie-advent-show-ru-titles'

function readStored(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

export function useShowRussianTitles() {
  const [enabled, setEnabled] = useState<boolean>(readStored)

  const toggle = useCallback(() => {
    setEnabled((prev) => {
      const next = !prev
      try {
        localStorage.setItem(STORAGE_KEY, next ? '1' : '0')
      } catch {
        // Ignore quota / private mode failures.
      }
      return next
    })
  }, [])

  return { enabled, toggle }
}
