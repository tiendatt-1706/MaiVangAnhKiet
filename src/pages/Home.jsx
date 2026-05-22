import FloatingContactButtons from '../components/layout/FloatingContactButtons'
import Footer from '../components/layout/Footer'
import Header from '../components/layout/Header'
import AboutSection from '../components/home/AboutSection'
import BuyingProcess from '../components/home/BuyingProcess'
import CareGuideSection from '../components/home/CareGuideSection'
import ContactSection from '../components/home/ContactSection'
import GallerySection from '../components/home/GallerySection'
import Hero from '../components/home/Hero'
import Testimonials from '../components/home/Testimonials'
import WhyChooseUs from '../components/home/WhyChooseUs'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <AboutSection />
        <WhyChooseUs />
        <BuyingProcess />
        <GallerySection />
        <Testimonials />
        <CareGuideSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingContactButtons />
    </>
  )
}
