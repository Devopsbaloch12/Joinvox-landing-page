import Nav from './components/Nav.jsx'
import ScrollRail from './components/ScrollRail.jsx'
import { useScrollFx } from './useScrollFx.js'
import Hero from './components/Hero.jsx'
import Ticker from './components/Ticker.jsx'
import Manifesto from './components/Manifesto.jsx'
import ParticleField from './components/ParticleField.jsx'
import BigMarquee from './components/BigMarquee.jsx'
import LiveDemo from './components/LiveDemo.jsx'
import CtaBanner from './components/CtaBanner.jsx'
import Problems from './components/Problems.jsx'
import Cinematic from './components/Cinematic.jsx'
import Network from './components/Network.jsx'
import Agents from './components/Agents.jsx'
import UseCases from './components/UseCases.jsx'
import Roi from './components/Roi.jsx'
import DayWithVox from './components/DayWithVox.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import Trust from './components/Trust.jsx'
import Founder from './components/Founder.jsx'
import Faq from './components/Faq.jsx'
import LeadForm from './components/LeadForm.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  useScrollFx()

  return (
    <>
      <ParticleField />
      <ScrollRail />
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <Manifesto />
        <LiveDemo />
        <Problems />
        <Cinematic />
        <Network />
        <Agents />
        <CtaBanner
          title="Not sure which agent you need?"
          text="Tell us what eats your week. We'll tell you which agent fixes it, free."
        />
        <UseCases />
        <Roi />
        <DayWithVox />
        <HowItWorks />
        <Trust />
        <Founder />
        <Faq />
        <BigMarquee text="Never miss another customer" />
        <LeadForm />
      </main>
      <Footer />
    </>
  )
}
