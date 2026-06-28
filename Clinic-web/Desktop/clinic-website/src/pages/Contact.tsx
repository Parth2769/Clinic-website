import { useState, FormEvent } from 'react'
import { useLanguage } from '../context/LanguageContext'
import PageHero from '../components/PageHero'
import ClinicInfoCard from '../components/ClinicInfoCard'
import GoogleMapEmbed from '../components/GoogleMapEmbed'
import { clinicInfo } from '../types/clinic'

export default function Contact() {
  const { t } = useLanguage()
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div>
      <PageHero title={t.pages.contactPageTitle} subtitle={t.pages.contactPageSubtitle} />
      <section className="bg-white dark:bg-surface-darker py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
            <div className="rounded-3xl border border-primary-100 dark:border-primary-400/20 p-6 sm:p-8">
              {submitted ? (
                <p className="rounded-xl bg-primary-50 dark:bg-surface-dark p-5 text-sm font-medium text-primary-700 dark:text-primary-200">
                  {t.form.submitted}
                </p>
              ) : (
                <form onSubmit={handleSubmit} className="grid gap-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label={t.form.name} type="text" required />
                    <Field label={t.form.phone} type="tel" required />
                  </div>
                  <Field label={t.form.email} type="email" />
                  <div>
                    <label className="text-sm font-medium text-ink dark:text-primary-50">{t.form.message}</label>
                    <textarea
                      rows={4}
                      className="mt-1.5 w-full rounded-xl border border-primary-200 dark:border-primary-400/30 bg-transparent px-4 py-2.5 text-sm text-ink dark:text-primary-50 focus:border-primary-500 outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-full bg-primary-600 px-6 py-3 text-sm font-semibold text-white hover:bg-primary-700 transition-colors w-fit"
                  >
                    {t.form.submit}
                  </button>
                </form>
              )}
            </div>

            <div className="space-y-8">
              <ClinicInfoCard info={clinicInfo} />
            </div>
          </div>

          <div className="mt-10">
            <GoogleMapEmbed />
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
