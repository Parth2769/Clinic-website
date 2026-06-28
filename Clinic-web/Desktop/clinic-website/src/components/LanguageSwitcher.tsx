import { useState, useRef, useEffect } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { languageNames, Lang } from '../i18n/translations'

export default function LanguageSwitcher() {
  const { lang, setLang, t } = useLanguage()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t.common.language}
        className="flex items-center gap-1.5 rounded-full border border-primary-200 dark:border-primary-400/40 px-3 py-1.5 text-sm font-medium text-ink dark:text-primary-50 hover:bg-primary-50 dark:hover:bg-surface-dark transition-colors"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
        {languageNames[lang]}
      </button>
      {open && (
        <ul
          role="listbox"
          className="absolute right-0 z-50 mt-2 w-32 overflow-hidden rounded-xl border border-primary-100 dark:border-primary-400/30 bg-white dark:bg-surface-dark shadow-lg"
        >
          {(Object.keys(languageNames) as Lang[]).map((l) => (
            <li key={l}>
              <button
                type="button"
                role="option"
                aria-selected={lang === l}
                onClick={() => {
                  setLang(l)
                  setOpen(false)
                }}
                className={`block w-full px-4 py-2 text-left text-sm hover:bg-primary-50 dark:hover:bg-primary-900 ${
                  lang === l ? 'font-semibold text-primary-600 dark:text-primary-200' : 'text-ink dark:text-primary-50'
                }`}
              >
                {languageNames[l]}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
