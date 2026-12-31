/**
 * Visual directions (see docs/03-VISUAL-DIRECTIONS.md). Each theme is a set of CSS token
 * overrides in themes.css plus a few signature touches (see touches.tsx). 'sage' is the
 * baseline and has no overrides, so the default look is unchanged.
 */
export type ThemeId = 'sage' | 'letters' | 'dusk' | 'block'

export interface ThemeMeta {
  id: ThemeId
  name: string
  /** One-line idea, from the spec. */
  idea: string
  bestFor: string
  /** canvas, primary, accent, soft, text */
  swatches: string[]
  display: string
  ui: string
  /** Google Fonts stylesheet for this theme (null when the fonts already ship in index.html). */
  fonts: string | null
  dark?: boolean
  /** Browser UI colour (meta theme-color) while the theme is active. */
  chrome: string
}

export const THEMES: ThemeMeta[] = [
  {
    id: 'sage',
    name: 'Sage',
    idea: 'Calm sage, warm cream and soft shadows.',
    bestFor: 'Comparison',
    swatches: ['#FBF8F3', '#284F3B', '#C4643F', '#D7E7DD', '#1F2A2E'],
    display: 'Fraunces',
    ui: 'Figtree',
    fonts: null,
    chrome: '#FBF8F3',
  },
  {
    id: 'block',
    name: 'Block Print',
    idea: 'Stamped motifs, indigo and natural dyes.',
    bestFor: 'Students, LGBTQIA+, families, the website',
    swatches: ['#FBF3E4', '#2D3A8C', '#C2502F', '#E0A526', '#23180F'],
    display: 'Bricolage Grotesque',
    ui: 'Figtree',
    fonts: 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&display=swap',
    chrome: '#FBF3E4',
  },
]

export const DEFAULT_THEME: ThemeId = 'sage'
export const THEME_KEY = 'kindred.theme'
export const SWITCHER_KEY = 'kindred.theme.switcher'

export const isThemeId = (v: unknown): v is ThemeId => THEMES.some((t) => t.id === v)
export const themeMeta = (id: ThemeId) => THEMES.find((t) => t.id === id)!

/** Adds the theme's Google Fonts stylesheet once. Safe to call repeatedly. */
export function loadThemeFonts(id: ThemeId) {
  const href = themeMeta(id).fonts
  if (!href || typeof document === 'undefined') return
  const linkId = `kindred-font-${id}`
  if (document.getElementById(linkId)) return
  const link = document.createElement('link')
  link.id = linkId
  link.rel = 'stylesheet'
  link.href = href
  document.head.appendChild(link)
}
