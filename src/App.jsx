import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import LiveDemo from './components/LiveDemo.jsx'
import Problems from './components/Problems.jsx'
import DayWithVox from './components/DayWithVox.jsx'
import Agents from './components/Agents.jsx'
import Network from './components/Network.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import Trust from './components/Trust.jsx'
import Faq from './components/Faq.jsx'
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
        <DayWithVox />
        <HowItWorks />
        <Trust />
        <Faq />
      </main>
      <Footer />
    </>
  )
}
