import { useLanguage } from '../context/LanguageContext'
import PageHero from '../components/PageHero'
import { clinicInfo } from '../types/clinic'

export default function PrivacyPolicy() {
  const { t } = useLanguage()

  return (
    <div>
      <PageHero title={t.pages.privacyTitle} />
      <section className="bg-white dark:bg-surface-darker py-16 sm:py-20">
        <div className="prose prose-sm sm:prose-base mx-auto max-w-3xl px-4 text-ink dark:text-primary-50 sm:px-6 lg:px-8">
          <p className="text-sm text-muted dark:text-primary-100/70">Last updated: June 2026</p>

          <h2 className="font-display text-xl font-semibold">1. Information We Collect</h2>
          <p>
            When you book an appointment, contact us, or use our patient login, we may collect your name, phone
            number, email address, and basic medical information you choose to share with us.
          </p>

          <h2 className="font-display text-xl font-semibold">2. How We Use Your Information</h2>
          <p>
            We use the information you provide to schedule and confirm appointments, respond to enquiries, maintain
            patient records, and improve our services. We do not sell or rent your personal information to third
            parties.
          </p>

          <h2 className="font-display text-xl font-semibold">3. Medical Records</h2>
          <p>
            Patient health records are stored securely and accessed only by authorised clinic staff for the purpose
            of providing care, in accordance with applicable healthcare data protection regulations.
          </p>

          <h2 className="font-display text-xl font-semibold">4. Cookies & Preferences</h2>
          <p>
            We store your language, theme, and text-size preferences locally in your browser to improve your
            experience. These preferences are not shared with any third party.
          </p>

          <h2 className="font-display text-xl font-semibold">5. Your Rights</h2>
          <p>
            You may request access to, correction of, or deletion of your personal data held by the clinic by
            contacting us using the details below.
          </p>

          <h2 className="font-display text-xl font-semibold">6. Contact</h2>
          <p>
            For any privacy-related questions, please write to us at {clinicInfo.email} or visit us at{' '}
            {clinicInfo.address}.
          </p>

          <p className="text-xs text-muted dark:text-primary-100/60">
            This is placeholder policy text for demonstration purposes and does not constitute legal advice.
          </p>
        </div>
      </section>
    </div>
  )
}
