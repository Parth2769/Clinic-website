export interface DoctorProfile {
  photo: string
  name: string
  qualifications: string
  education: string
  experience: string
  registrationNumber: string
  consultationTimings: string
}

export interface ClinicInfoData {
  name: string
  address: string
  phone: string
  email: string
  workingHours: string
}

export const doctorProfile: DoctorProfile = {
  photo:
    'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=600&auto=format&fit=crop',
  name: 'Dr. Aditi Sharma',
  qualifications: 'MBBS, MD (General Medicine)',
  education: 'Seth G.S. Medical College, Mumbai (2008) · MD, KEM Hospital (2012)',
  experience: '14+ years in general & family medicine',
  registrationNumber: 'MMC/2008/45231',
  consultationTimings: 'Mon–Sat, 9:00 AM – 1:00 PM & 5:00 PM – 9:00 PM',
}

export const clinicInfo: ClinicInfoData = {
  name: 'Sanjeevani Family Clinic',
  address: '12, Vrindavan Society, Near Mahatma Phule Chowk, Kothrud, Pune, Maharashtra 411038',
  phone: '+91 98765 43210',
  email: 'care@sanjeevaniclinic.example',
  workingHours: 'Mon–Sat: 9 AM–1 PM, 5 PM–9 PM · Sun: Emergency only',
}

export const galleryImages: string[] = [
  'https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1538108149393-fbbd81895907?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1666214280391-8ff5bd3c0bf0?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=600&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1581056771107-24ca5f033842?q=80&w=600&auto=format&fit=crop',
]
