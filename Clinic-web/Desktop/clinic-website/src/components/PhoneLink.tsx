import { useToast } from '../context/ToastContext'
import { useLanguage } from '../context/LanguageContext'

function isMobileDevice() {
  if (typeof navigator === 'undefined') return false
  return /Android|iPhone|iPad|iPod|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth < 768
}

interface PhoneLinkProps {
  phone: string
  className?: string
  children?: React.ReactNode
}

export default function PhoneLink({ phone, className, children }: PhoneLinkProps) {
  const { showToast } = useToast()
  const { t } = useLanguage()

  const handleClick = async (e: React.MouseEvent) => {
    if (isMobileDevice()) {
      // Let default tel: behavior open the dialer
      return
    }
    e.preventDefault()
    try {
      await navigator.clipboard.writeText(phone)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = phone
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    showToast(t.common.copied)
  }

  return (
    <a href={`tel:${phone.replace(/\s+/g, '')}`} onClick={handleClick} className={className}>
      {children ?? phone}
    </a>
  )
}
