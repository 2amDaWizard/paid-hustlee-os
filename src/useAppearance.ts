import {useEffect, useState} from 'react'
import {
  APPEARANCE_STORAGE_KEY, DEFAULT_APPEARANCE, colorRgb,
  normalizedAppearance, onAccent, type AppearancePreferences
} from './appearance'

function loadAppearance(): AppearancePreferences {
  try { return normalizedAppearance(JSON.parse(localStorage.getItem(APPEARANCE_STORAGE_KEY) || 'null')) }
  catch { return { ...DEFAULT_APPEARANCE } }
}

export function useAppearance() {
  const [appearance, setAppearance] = useState<AppearancePreferences>(loadAppearance)
  useEffect(() => {
    const root = document.documentElement
    const query = typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-color-scheme: dark)') : null
    const apply = () => {
      const resolved = appearance.mode === 'system' ? (query?.matches ? 'dark' : 'light') : appearance.mode
      root.dataset.osTheme = resolved
      root.style.setProperty('--os-accent', appearance.accent)
      root.style.setProperty('--os-accent-rgb', colorRgb(appearance.accent))
      root.style.setProperty('--os-on-accent', onAccent(appearance.accent))
      const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')
      if (meta) meta.content = resolved === 'dark' ? '#161616' : '#f6f6f5'
    }
    apply()
    query?.addEventListener?.('change', apply)
    try { localStorage.setItem(APPEARANCE_STORAGE_KEY, JSON.stringify(appearance)) } catch { /* private browsing */ }
    return () => query?.removeEventListener?.('change', apply)
  }, [appearance])
  return {
    appearance,
    updateAppearance: (patch: Partial<AppearancePreferences>) => setAppearance(prev => normalizedAppearance({...prev, ...patch})),
    resetAppearance: () => setAppearance({...DEFAULT_APPEARANCE}),
  }
}
