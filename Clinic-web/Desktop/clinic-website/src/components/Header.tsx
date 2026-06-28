import { useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import LanguageSwitcher from './LanguageSwitcher'
import AccessibilityControls from './AccessibilityControls'

export default function Header() {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)

  const navItems = [
    { to: '/', label: t.nav.home },
    { to: '/about-doctor', label: t.nav.about },
    { to: '/services', label: t.nav.services },
    { to: '/contact', label: t.nav.contact },
    { to: '/patient-login', label: t.nav.login },
  ]

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors ${
      isActive ? 'text-primary-600 dark:text-primary-200' : 'text-ink/80 dark:text-primary-50/80 hover:text-primary-600 dark:hover:text-primary-200'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-primary-100 dark:border-primary-400/20 bg-white/90 dark:bg-surface-darker/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="none" className="text-primary-600 dark:text-primary-200">
            <path
              d="M12 21s-7.5-4.6-9.6-9.4C.7 7.7 2.6 4 6.3 4c2 0 3.4 1 5.7 3.4C14.3 5 15.7 4 17.7 4c3.7 0 5.6 3.7 3.9 7.6C19.5 16.4 12 21 12 21z"
              fill="currentColor"
            />
            <path d="M5 11.5h3l1.5-3 2 5 1.5-3h4.5" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="font-display text-lg font-semibold text-ink dark:text-primary-50 leading-tight">
            {t.common.clinicName}
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <AccessibilityControls />
          <LanguageSwitcher />
          <Link
            to="/book-appointment"
            className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-accent-600 transition-colors"
          >
            {t.nav.book}
          </Link>
        </div>

        <button
          type="button"
          className="flex items-center justify-center rounded-md p-2 text-ink dark:text-primary-50 lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M6 18L18 6" /> : <path d="M3 6h18M3 12h18M3 18h18" />}
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-primary-100 dark:border-primary-400/20 bg-white dark:bg-surface-darker px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-3">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={linkClass} onClick={() => setOpen(false)}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <AccessibilityControls />
            <LanguageSwitcher />
          </div>
          <Link
            to="/book-appointment"
            onClick={() => setOpen(false)}
            className="mt-4 block rounded-full bg-accent px-4 py-2.5 text-center text-sm font-semibold text-white shadow-sm"
          >
            {t.nav.book}
          </Link>
        </div>
      )}
    </header>
  )
}
