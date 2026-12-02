/** UI-only preferences. Stored per browser; no Supabase schema or business record changes. */
export type AppearanceMode = 'light' | 'dark' | 'system'
export type AppearancePreferences = { mode: AppearanceMode; accent: string }
export const APPEARANCE_STORAGE_KEY = 'strategy-scale-appearance-v1'
export const DEFAULT_APPEARANCE: AppearancePreferences = { mode: 'light', accent: '#262626' }
export const ACCENT_PRESETS = [
  { name: 'Graphite', value: '#262626' },
  { name: 'Violet', value: '#7548cc' },
  { name: 'Ocean', value: '#2167ad' },
  { name: 'Forest', value: '#257d61' },
  { name: 'Terracotta', value: '#ad5a3d' },
  { name: 'Rose', value: '#b04a7f' },
] as const

export function isHexColor(value: unknown): value is string {
  return typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value)
}
export function normalizedAppearance(value: unknown): AppearancePreferences {
  if (!value || typeof value !== 'object') return { ...DEFAULT_APPEARANCE }
  const item = value as Partial<AppearancePreferences>
  return {
    mode: item.mode === 'dark' || item.mode === 'system' ? item.mode : 'light',
    accent: isHexColor(item.accent) ? item.accent.toLowerCase() : DEFAULT_APPEARANCE.accent,
  }
}
export function onAccent(hex: string): '#ffffff' | '#171717' {
  if (!isHexColor(hex)) return '#ffffff'
  const rgb = [1,3,5].map(offset => {
    const v = parseInt(hex.slice(offset, offset + 2), 16) / 255
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  })
  const luminance = 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]
  return luminance > 0.22 ? '#171717' : '#ffffff'
}
export function colorRgb(hex: string) {
  const valid = isHexColor(hex) ? hex : DEFAULT_APPEARANCE.accent
  return `${parseInt(valid.slice(1,3),16)}, ${parseInt(valid.slice(3,5),16)}, ${parseInt(valid.slice(5,7),16)}`
}
