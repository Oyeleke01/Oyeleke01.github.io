import { useCallback, useEffect, useState } from 'react'

const KEY = 'theme'

// index.html sets data-theme before first paint; this hook reads it and handles the toggle.
function readTheme() {
  if (typeof document === 'undefined') return 'light'
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

export function useTheme() {
  const [theme, setTheme] = useState(readTheme)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const toggle = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark'
    try {
      localStorage.setItem(KEY, next)
    } catch {
      /* storage can be unavailable; the toggle still works for this visit */
    }
    setTheme(next)
  }, [theme])

  return { theme, toggle }
}
