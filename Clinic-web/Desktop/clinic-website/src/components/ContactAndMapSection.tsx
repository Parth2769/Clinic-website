import { useLanguage } from '../context/LanguageContext'
import SectionHeading from './SectionHeading'
import ClinicInfoCard from './ClinicInfoCard'
import GoogleMapEmbed from './GoogleMapEmbed'
import { clinicInfo } from '../types/clinic'

export default function ContactAndMapSection() {
  const { t } = useLanguage()

  return (
    <section className="bg-white dark:bg-surface-darker py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t.contactInfo.eyebrow} title={t.contactInfo.title} />
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <ClinicInfoCard info={clinicInfo} />
          <GoogleMapEmbed />
        </div>
      </div>
    </section>
  )
}
