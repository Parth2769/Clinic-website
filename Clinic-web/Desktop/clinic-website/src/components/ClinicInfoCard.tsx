import { useLanguage } from '../context/LanguageContext'
import { ClinicInfoData } from '../types/clinic'
import PhoneLink from './PhoneLink'

interface ClinicInfoCardProps {
  info: ClinicInfoData
}

export default function ClinicInfoCard({ info }: ClinicInfoCardProps) {
  const { t } = useLanguage()

  const rows = [
    {
      label: t.contactInfo.address,
      value: info.address,
      icon: (
        <path d="M12 21s-7-4.6-7-10a7 7 0 1 1 14 0c0 5.4-7 10-7 10z" />
      ),
    },
    {
      label: t.contactInfo.phone,
      value: <PhoneLink phone={info.phone} className="hover:underline" />,
      icon: <path d="M22 16.9v2a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 3.2 2 2 0 0 1 4.1 1h2a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L7 8.6a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2z" />,
    },
    {
      label: t.contactInfo.email,
      value: info.email,
      icon: (
        <>
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 6-10 7L2 6" />
        </>
      ),
    },
    {
      label: t.contactInfo.hours,
      value: info.workingHours,
      icon: (
        <>
          <circle cx="12" cy="12" r="10" />
          <path d="M12 6v6l4 2" />
        </>
      ),
    },
  ]

  return (
    <div className="rounded-3xl border border-primary-100 dark:border-primary-400/20 bg-white dark:bg-surface-dark p-6 sm:p-8">
      <h3 className="font-display text-xl font-semibold text-ink dark:text-primary-50">{info.name}</h3>
      <ul className="mt-5 space-y-5">
        {rows.map((row) => (
          <li key={row.label} className="flex gap-3">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-50 dark:bg-primary-900 text-primary-600 dark:text-primary-200">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                {row.icon}
              </svg>
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted dark:text-primary-100/60">{row.label}</p>
              <p className="mt-0.5 text-sm text-ink dark:text-primary-50">{row.value}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
