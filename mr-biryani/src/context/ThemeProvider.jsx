import { useCallback, useMemo, useState } from 'react'
import ThemeContext from './theme-context'

const THEME_STORAGE_KEY = 'mr-biryani-theme'

function getStoredTheme() {
  try {
    const storedTheme = localStorage.getItem(THEME_STORAGE_KEY)
    const theme = storedTheme === 'light' ? 'light' : 'dark'
    document.documentElement.dataset.theme = theme
    return theme
  } catch (error) {
    console.warn('Theme preference could not be read; using dark mode.', error)
    document.documentElement.dataset.theme = 'dark'
    return 'dark'
  }
}

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(getStoredTheme)

  const setTheme = useCallback((nextTheme) => {
    setThemeState(nextTheme)
    document.documentElement.dataset.theme = nextTheme
    try {
      localStorage.setItem(THEME_STORAGE_KEY, nextTheme)
    } catch (error) {
      console.warn('Theme preference could not be saved.', error)
    }
  }, [])

  const value = useMemo(() => ({ theme, setTheme }), [theme, setTheme])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
