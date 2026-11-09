import HeroSection from '../components/sections/HeroSection'
import StatsSection from '../components/sections/StatsSection'
import LogosMarqueeSection from '../components/sections/LogosMarqueeSection'
import ServicesSection from '../components/sections/ServicesSection'
import AboutSection from '../components/sections/AboutSection'
import VideoCtaSection from '../components/sections/VideoCtaSection'
import TestimonialsSection from '../components/sections/TestimonialsSection'
import ContactSection from '../components/sections/ContactSection'

/* Home runs in the reference organization's order: opening view → figures →
   partner strip → services → about/percent proof → film CTA → testimonials
   → contact. */
export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <LogosMarqueeSection />
      <ServicesSection />
      <AboutSection />
      <VideoCtaSection />
      <TestimonialsSection />
      <ContactSection />
    </>
  )
}