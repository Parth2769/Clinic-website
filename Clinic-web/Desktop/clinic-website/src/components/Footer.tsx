import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { clinicInfo } from '../types/clinic'
import PhoneLink from './PhoneLink'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="bg-ink dark:bg-surface-darker text-primary-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="font-display text-lg font-semibold text-white">{t.common.clinicName}</h3>
            <p className="mt-3 text-sm leading-relaxed text-primary-100/80">{t.footer.about}</p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-primary-200">{t.footer.quickLinks}</h4>
            <ul className="mt-3 space-y-2 text-sm text-primary-100/80">
              <li><Link to="/" className="hover:text-white">{t.nav.home}</Link></li>
              <li><Link to="/about-doctor" className="hover:text-white">{t.nav.about}</Link></li>
              <li><Link to="/services" className="hover:text-white">{t.nav.services}</Link></li>
              <li><Link to="/book-appointment" className="hover:text-white">{t.nav.book}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-primary-200">{t.footer.legal}</h4>
            <ul className="mt-3 space-y-2 text-sm text-primary-100/80">
              <li><Link to="/privacy-policy" className="hover:text-white">{t.footer.privacy}</Link></li>
              <li><Link to="/terms-and-conditions" className="hover:text-white">{t.footer.terms}</Link></li>
              <li><Link to="/contact" className="hover:text-white">{t.nav.contact}</Link></li>
              <li><Link to="/patient-login" className="hover:text-white">{t.nav.login}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-primary-200">{t.contactInfo.title}</h4>
            <ul className="mt-3 space-y-2 text-sm text-primary-100/80">
              <li>{clinicInfo.address}</li>
              <li><PhoneLink phone={clinicInfo.phone} className="hover:text-white underline-offset-2 hover:underline" /></li>
              <li><a href={`mailto:${clinicInfo.email}`} className="hover:text-white hover:underline">{clinicInfo.email}</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-primary-100/60 sm:flex-row">
          <p>© {new Date().getFullYear()} {t.common.clinicName}. {t.footer.rights}</p>
          <div className="flex gap-4">
            <Link to="/privacy-policy" className="hover:text-white">{t.footer.privacy}</Link>
            <Link to="/terms-and-conditions" className="hover:text-white">{t.footer.terms}</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
