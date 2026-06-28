import { useState, FormEvent } from 'react'
import { useLanguage } from '../context/LanguageContext'
import PageHero from '../components/PageHero'
import { doctorProfile } from '../types/clinic'

export default function BookAppointment() {
  const { t } = useLanguage()
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div>
      <PageHero title={t.pages.bookTitle} subtitle={t.pages.bookSubtitle} />
      <section className="bg-white dark:bg-surface-darker py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
            <div className="rounded-3xl border border-primary-100 dark:border-primary-400/20 p-6 sm:p-8">
              {submitted ? (
                <div className="rounded-xl bg-primary-50 dark:bg-surface-dark p-6 text-center">
                  <p className="text-base font-semibold text-primary-700 dark:text-primary-200">{t.form.submitted}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="grid gap-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label={t.form.name} type="text" required />
                    <Field label={t.form.phone} type="tel" required />
                  </div>
                  <Field label={t.form.email} type="email" />
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label={t.form.date} type="date" required />
                    <Field label={t.form.time} type="time" required />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-ink dark:text-primary-50">{t.form.department}</label>
                    <select className="mt-1.5 w-full rounded-xl border border-primary-200 dark:border-primary-400/30 bg-transparent px-4 py-2.5 text-sm text-ink dark:text-primary-50 focus:border-primary-500 outline-none">
                      <option>General Consultation</option>
                      <option>Chronic Disease Management</option>
                      <option>Child & Adolescent Care</option>
                      <option>Women's Health</option>
                      <option>Preventive Health Check-up</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-ink dark:text-primary-50">{t.form.message}</label>
                    <textarea
                      rows={3}
                      className="mt-1.5 w-full rounded-xl border border-primary-200 dark:border-primary-400/30 bg-transparent px-4 py-2.5 text-sm text-ink dark:text-primary-50 focus:border-primary-500 outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-accent-600 transition-colors w-fit"
                  >
                    {t.common.bookAppointment}
                  </button>
                </form>
              )}
            </div>

            <aside className="rounded-3xl bg-primary-50 dark:bg-surface-dark p-6">
              <h3 className="font-display text-lg font-semibold text-ink dark:text-primary-50">{doctorProfile.name}</h3>
              <p className="mt-1 text-sm text-primary-600 dark:text-primary-200">{doctorProfile.qualifications}</p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-muted dark:text-primary-100/60">
                {t.contactInfo.hours}
              </p>
              <p className="mt-1 text-sm font-mono text-ink dark:text-primary-50">{doctorProfile.consultationTimings}</p>
            </aside>
          </div>
        </div>
      </section>
    </div>
  )
}

function Field({ label, type, required }: { label: string; type: string; required?: boolean }) {
  return (
    <div>
      <label className="text-sm font-medium text-ink dark:text-primary-50">
        {label} {required && <span className="text-accent">*</span>}
      </label>
      <input
        type={type}
        required={required}
        className="mt-1.5 w-full rounded-xl border border-primary-200 dark:border-primary-400/30 bg-transparent px-4 py-2.5 text-sm text-ink dark:text-primary-50 focus:border-primary-500 outline-none"
      />
    </div>
  )
}
