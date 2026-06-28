import { useAccessibility } from '../context/AccessibilityContext'
import { useTheme } from '../context/ThemeContext'
import { useLanguage } from '../context/LanguageContext'

export default function AccessibilityControls() {
  const { decrease, increase, canDecrease, canIncrease } = useAccessibility()
  const { theme, toggleTheme } = useTheme()
  const { t } = useLanguage()

  return (
    <div className="flex items-center gap-1 rounded-full border border-primary-200 dark:border-primary-400/40 px-1.5 py-1">
      <button
        type="button"
        onClick={decrease}
        disabled={!canDecrease}
        aria-label={t.common.decreaseText}
        className="h-7 w-7 rounded-full text-xs font-bold text-ink dark:text-primary-50 hover:bg-primary-50 dark:hover:bg-surface-dark disabled:opacity-30 transition-colors"
      >
        A−
      </button>
      <button
        type="button"
        onClick={increase}
        disabled={!canIncrease}
        aria-label={t.common.increaseText}
        className="h-7 w-7 rounded-full text-sm font-bold text-ink dark:text-primary-50 hover:bg-primary-50 dark:hover:bg-surface-dark disabled:opacity-30 transition-colors"
      >
        A+
      </button>
      <span className="h-4 w-px bg-primary-200 dark:bg-primary-400/40" />
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={theme === 'light' ? t.common.darkMode : t.common.lightMode}
        className="flex h-7 w-7 items-center justify-center rounded-full text-ink dark:text-primary-50 hover:bg-primary-50 dark:hover:bg-surface-dark transition-colors"
      >
        {theme === 'light' ? (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        ) : (
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="5" />
            <path d="M12 1v2M12 21v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M1 12h2M21 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" />
          </svg>
        )}
      </button>
    </div>
  )
}
