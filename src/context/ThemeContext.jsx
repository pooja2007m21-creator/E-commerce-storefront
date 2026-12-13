import { createContext, useContext, useEffect, useCallback } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

const ThemeContext = createContext(null)

/**
 * Provides light/dark theme state persisted in localStorage
 * and applies the active theme to the document root.
 */
export function ThemeProvider({ children }) {
  const [theme, setTheme] = useLocalStorage('shopsphere_theme', 'light')

  useEffect(() => {
    const resolvedTheme = theme === 'dark' ? 'dark' : 'light'
    document.documentElement.setAttribute('data-theme', resolvedTheme)
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }, [setTheme])

  const value = {
    theme,
    isDark: theme === 'dark',
    toggleTheme,
  }

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
