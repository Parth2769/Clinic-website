import { useLanguage } from '../context/LanguageContext'
import PageHero from '../components/PageHero'
import { clinicInfo } from '../types/clinic'

export default function Terms() {
  const { t } = useLanguage()

  return (
    <div>
      <PageHero title={t.pages.termsTitle} />
      <section className="bg-white dark:bg-surface-darker py-16 sm:py-20">
        <div className="prose prose-sm sm:prose-base mx-auto max-w-3xl px-4 text-ink dark:text-primary-50 sm:px-6 lg:px-8">
          <p className="text-sm text-muted dark:text-primary-100/70">Last updated: June 2026</p>

          <h2 className="font-display text-xl font-semibold">1. Appointments</h2>
          <p>
            Appointment requests made through this website are subject to confirmation by our front desk via phone
            or SMS. Slots are not guaranteed until confirmed.
          </p>

          <h2 className="font-display text-xl font-semibold">2. Cancellations</h2>
          <p>
            Please inform the clinic at least 2 hours in advance if you are unable to attend a scheduled
            appointment, so the slot can be offered to another patient.
          </p>

          <h2 className="font-display text-xl font-semibold">3. Medical Disclaimer</h2>
          <p>
            Information on this website is provided for general informational purposes only and is not a substitute
            for professional medical advice, diagnosis, or treatment. Always consult the doctor directly for
            decisions about your health.
          </p>

          <h2 className="font-display text-xl font-semibold">4. Patient Login</h2>
          <p>
            Access to the patient login is restricted to registered patients. You are responsible for keeping your
            login credentials confidential.
          </p>

          <h2 className="font-display text-xl font-semibold">5. Limitation of Liability</h2>
          <p>
            {clinicInfo.name} is not liable for any damages arising from the use of, or inability to use, this
            website.
          </p>

          <h2 className="font-display text-xl font-semibold">6. Changes to Terms</h2>
          <p>We may update these terms from time to time. Continued use of the website implies acceptance of any changes.</p>

          <p className="text-xs text-muted dark:text-primary-100/60">
            This is placeholder terms text for demonstration purposes and does not constitute legal advice.
          </p>
        </div>
      </section>
    </div>
  )
}
