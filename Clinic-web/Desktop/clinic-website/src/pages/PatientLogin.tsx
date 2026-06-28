import { useState, FormEvent } from 'react'
import { useLanguage } from '../context/LanguageContext'
import PageHero from '../components/PageHero'

export default function PatientLogin() {
  const { t } = useLanguage()
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div>
      <PageHero title={t.pages.loginTitle} subtitle={t.pages.loginSubtitle} />
      <section className="bg-white dark:bg-surface-darker py-16 sm:py-20">
        <div className="mx-auto max-w-md px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-primary-100 dark:border-primary-400/20 p-8">
            {submitted ? (
              <p className="text-center text-sm font-medium text-primary-700 dark:text-primary-200">
                This is a placeholder login form for demonstration only.
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="grid gap-5">
                <div>
                  <label className="text-sm font-medium text-ink dark:text-primary-50">{t.form.username}</label>
                  <input
                    type="text"
                    required
                    className="mt-1.5 w-full rounded-xl border border-primary-200 dark:border-primary-400/30 bg-transparent px-4 py-2.5 text-sm text-ink dark:text-primary-50 focus:border-primary-500 outline-none"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-ink dark:text-primary-50">{t.form.password}</label>
                  <input
                    type="password"
                    required
                    className="mt-1.5 w-full rounded-xl border border-primary-200 dark:border-primary-400/30 bg-transparent px-4 py-2.5 text-sm text-ink dark:text-primary-50 focus:border-primary-500 outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white hover:bg-primary-700 transition-colors"
                >
                  {t.form.login}
                </button>
                <div className="flex flex-col gap-2 text-center text-xs text-muted dark:text-primary-100/70">
                  <a href="#" className="hover:underline">{t.form.forgot}</a>
                  <p>{t.form.noAccount}</p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
