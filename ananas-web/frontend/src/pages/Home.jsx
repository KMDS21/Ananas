import HeroSection from '../components/sections/HeroSection'
import StatsSection from '../components/sections/StatsSection'
import LogosMarqueeSection from '../components/sections/LogosMarqueeSection'
import ServicesSection from '../components/sections/ServicesSection'
import AboutSection from '../components/sections/AboutSection'
import PlantationOverviewSection from '../components/sections/PlantationOverviewSection'
import CeylonHeartBannerSection from '../components/sections/CeylonHeartBannerSection'

/* Home page structure: opening view → figures → partner strip → services →
   about/sustainability proof → corporate plantation overview → ceylon heart static image banner. */
export default function Home() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <LogosMarqueeSection />
      <ServicesSection />
      <AboutSection />
      <PlantationOverviewSection />
      <CeylonHeartBannerSection />
    </>
  )
}