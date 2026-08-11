import { ThemeProvider } from '@/context/ThemeContext'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { BackToTop } from '@/components/ui/BackToTop'

import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'
import { Skills } from '@/components/sections/Skills'
import { Projects } from '@/components/sections/Projects'
import { Education } from '@/components/sections/Education'
import { Certifications } from '@/components/sections/Certifications'
import { Achievements } from '@/components/sections/Achievements'
import { Experience } from '@/components/sections/Experience'
import { CodingJourney } from '@/components/sections/CodingJourney'
import { CareerGoals } from '@/components/sections/CareerGoals'
import { Services } from '@/components/sections/Services'
import { Statistics } from '@/components/sections/Statistics'
import { FAQ } from '@/components/sections/FAQ'
import { Contact } from '@/components/sections/Contact'

/**
 * Section order is deliberate: resume-critical content (About, Skills,
 * Projects, Education, Certifications, Achievements, Experience) comes
 * first so a recruiter skimming for 30 seconds sees everything they need
 * without scrolling past personality sections. Coding Journey / Learning /
 * Career Goals / Services / Tech Stack / Statistics / FAQ follow as
 * depth for anyone who keeps reading.
 */
function App() {
  return (
    <ThemeProvider>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certifications />
        <Achievements />
        <Experience />
        <CodingJourney />
        <CareerGoals />
        <Services />
        <Statistics />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </ThemeProvider>
  )
}

export default App
