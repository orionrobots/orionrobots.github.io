// Colour theme: 'light', 'dark' or 'auto' (follow the system setting).
// The choice is kept in localStorage; Bootstrap reads data-bs-theme on <html>.
export const THEMES = ['light', 'dark', 'auto']
export const DEFAULT_THEME = 'auto'
const STORAGE_KEY = 'theme'

const systemDark = window.matchMedia('(prefers-color-scheme: dark)')

function getStoredTheme () {
  // localStorage throws when the browser blocks site data
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return THEMES.includes(stored) ? stored : DEFAULT_THEME
  } catch {
    return DEFAULT_THEME
  }
}

function storeTheme (theme) {
  try {
    window.localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // The choice still applies to this page, it just isn't remembered
  }
}

function applyTheme (theme) {
  const resolved = theme === 'auto' ? (systemDark.matches ? 'dark' : 'light') : theme
  document.documentElement.setAttribute('data-bs-theme', resolved)
}

function setupSelector () {
  const selector = document.getElementById('theme-selector')
  if (!selector) return

  selector.querySelector(`input[value="${currentTheme}"]`).checked = true
  selector.addEventListener('change', event => {
    currentTheme = event.target.value
    storeTheme(currentTheme)
    applyTheme(currentTheme)
  })
}

let currentTheme = getStoredTheme()

export function setupTheme () {
  // The bundle is a blocking script in <head>, so this runs before first paint
  // and the page never flashes in the wrong theme.
  applyTheme(currentTheme)

  systemDark.addEventListener('change', () => applyTheme(currentTheme))
  document.addEventListener('DOMContentLoaded', setupSelector)
}
