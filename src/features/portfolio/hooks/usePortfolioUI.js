import { useEffect, useLayoutEffect, useState, useSyncExternalStore } from 'react'

// The theme lives on <html data-theme>, where index.html puts the saved one before the first paint.
const themeListeners = new Set()
const subscribeToTheme = (listener) => {
  themeListeners.add(listener)
  return () => themeListeners.delete(listener)
}
const readTheme = () => document.documentElement.dataset.theme || 'dark'
const prerenderedTheme = () => 'dark'

export function usePortfolioUI() {
  const theme = useSyncExternalStore(subscribeToTheme, readTheme, prerenderedTheme)
  const [menuOpen, setMenuOpen] = useState(false)

  useLayoutEffect(() => {
    const navigation = performance.getEntriesByType('navigation')[0]
    const isReload = navigation?.type === 'reload'

    if (isReload && window.location.hash) {
      const cleanUrl = `${window.location.pathname}${window.location.search}`
      window.history.replaceState(window.history.state, '', cleanUrl)
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    }
  }, [])

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    localStorage.setItem('theme', next)
    themeListeners.forEach((listener) => listener())
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible')),
      { threshold: 0.12 },
    )
    document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return {
    theme,
    menuOpen,
    toggleTheme,
    toggleMenu: () => setMenuOpen((value) => !value),
    closeMenu: () => setMenuOpen(false),
  }
}
