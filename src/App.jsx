import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import LiveDemo from './components/LiveDemo.jsx'
import CtaBanner from './components/CtaBanner.jsx'
import Problems from './components/Problems.jsx'
import Network from './components/Network.jsx'
import Agents from './components/Agents.jsx'
import UseCases from './components/UseCases.jsx'
import Roi from './components/Roi.jsx'
import DayWithVox from './components/DayWithVox.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import Trust from './components/Trust.jsx'
import Faq from './components/Faq.jsx'
import LeadForm from './components/LeadForm.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <LiveDemo />
        <Problems />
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
        <Faq />
        <LeadForm />
      </main>
      <Footer />
    </>
  )
}
