import { useCallback, useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import { PageLoader } from './components/PageLoader.jsx'
import { Header } from './components/Header.jsx'
import { Hero } from './components/Hero.jsx'
import { TrustStrip } from './components/TrustStrip.jsx'
import { PortfolioAndCategories } from './components/PortfolioAndCategories.jsx'
import { ServicesSlider } from './components/ServicesSlider.jsx'
import { FinishesAndLighting } from './components/FinishesAndLighting.jsx'
import { Manufacturers } from './components/Manufacturers.jsx'
import { Advantages } from './components/Advantages.jsx'
import { Testimonials } from './components/Testimonials.jsx'
import { PromoUrgency } from './components/PromoUrgency.jsx'
import { ProcessSection } from './components/ProcessSection.jsx'
import { Payment } from './components/Payment.jsx'
import { ContactForm } from './components/ContactForm.jsx'
import { Footer } from './components/Footer.jsx'
import { CookieConsent } from './components/CookieConsent.jsx'
import { SITE } from './config/site.js'

const LEAD_SOURCE_KEY = 'orion-lead-source'

function scrollToContact() {
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function FloatingCta({ onOpen }) {
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-x-0 bottom-0 z-40 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] lg:hidden"
        initial={{ y: 90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="mx-auto flex max-w-lg gap-3 rounded-[2rem] border border-white/60 bg-white/75 p-2 shadow-soft backdrop-blur-xl">
          <motion.button
            type="button"
            onClick={() => onOpen('мобильная панель — замер')}
            whileTap={{ scale: 0.98 }}
            className="flex-1 rounded-2xl bg-white px-4 py-3 text-sm font-extrabold text-ink shadow-sm"
          >
            Замер
          </motion.button>
          <motion.button
            type="button"
            onClick={() => onOpen('мобильная панель — расчёт')}
            whileTap={{ scale: 0.98 }}
            className="flex-1 rounded-2xl bg-accent px-4 py-3 text-sm font-extrabold text-white shadow-glow"
          >
            Расчёт
          </motion.button>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

export default function App() {
  const [leadSource, setLeadSource] = useState('форма')

  const goContact = useCallback((source = 'форма') => {
    setLeadSource(source)
    sessionStorage.setItem(LEAD_SOURCE_KEY, source)
    scrollToContact()
  }, [])

  return (
    <>
      <Helmet>
        <html lang="ru" />
        <title>Orion — натяжные потолки | бесплатный замер и расчёт</title>
        <meta
          name="description"
          content="Монтаж натяжных потолков: парящие, матовые, глянцевые, подсветка. Бесплатный замер, договор, гарантия до 15 лет."
        />
        {SITE.siteUrl ? <link rel="canonical" href={SITE.siteUrl} /> : null}
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'HomeAndConstructionBusiness',
            name: SITE.brand,
            telephone: SITE.phone,
            areaServed: SITE.region,
            priceRange: '$$',
          })}
        </script>
      </Helmet>

      <PageLoader />
      <Header onCta={goContact} />
      <main>
        <Hero onCta={goContact} />
        <TrustStrip />
        <PortfolioAndCategories />
        <ServicesSlider />
        <FinishesAndLighting />
        <Manufacturers />
        <Advantages />
        <Testimonials />
        <PromoUrgency onCta={() => goContact('акция')} />
        <ProcessSection />
        <Payment />
        <ContactForm source={leadSource} />
      </main>
      <Footer />
      <FloatingCta onOpen={goContact} />
      <CookieConsent />
    </>
  )
}
