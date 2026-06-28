import Hero from '../components/Hero'
import DoctorIntro from '../components/DoctorIntro'
import WhyChooseUs from '../components/WhyChooseUs'
import ServicesOverview from '../components/ServicesOverview'
import AppointmentCTA from '../components/AppointmentCTA'
import Testimonials from '../components/Testimonials'
import Gallery from '../components/Gallery'
import WorkingHours from '../components/WorkingHours'
import ContactAndMapSection from '../components/ContactAndMapSection'

export default function Home() {
  return (
    <div>
      <Hero />
      <DoctorIntro />
      <WhyChooseUs />
      <ServicesOverview />
      <AppointmentCTA />
      <Testimonials />
      <Gallery />
      <WorkingHours />
      <ContactAndMapSection />
    </div>
  )
}
