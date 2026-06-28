import { useLanguage } from '../context/LanguageContext'
import PageHero from '../components/PageHero'
import DoctorCard from '../components/DoctorCard'
import HeartbeatDivider from '../components/HeartbeatDivider'
import { doctorProfile } from '../types/clinic'

export default function AboutDoctor() {
  const { t } = useLanguage()

  return (
    <div>
      <PageHero title={t.pages.aboutTitle} subtitle={t.pages.aboutSubtitle} />
      <section className="bg-white dark:bg-surface-darker py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <DoctorCard doctor={doctorProfile} />

          <HeartbeatDivider className="mx-auto mt-12 w-48 text-primary-300 dark:text-primary-400/50" />

          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            <div>
              <h3 className="font-display text-xl font-semibold text-ink dark:text-primary-50">Philosophy of Care</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted dark:text-primary-100/70">
                Dr. Sharma believes every consultation should start with listening, not a prescription pad. Her
                approach blends evidence-based medicine with the kind of attentiveness that comes from knowing
                patients and their families over many years.
              </p>
            </div>
            <div>
              <h3 className="font-display text-xl font-semibold text-ink dark:text-primary-50">Areas of Focus</h3>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted dark:text-primary-100/70">
                <li>General & family medicine</li>
                <li>Diabetes and hypertension management</li>
                <li>Preventive health screening</li>
                <li>Adolescent and women's health</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
