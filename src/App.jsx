import { useScrollFx } from './useScrollFx.js'
import Boot from './components/Boot.jsx'
import Hud from './components/Hud.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Statement from './components/Statement.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import Commands from './components/Commands.jsx'
import Mcp from './components/Mcp.jsx'
import Features from './components/Features.jsx'
import Builder from './components/Builder.jsx'
import Faq from './components/Faq.jsx'
import Waitlist from './components/Waitlist.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  useScrollFx()

  return (
    <>
      <Boot />
      <Hud />
      <Nav />
      <main>
        <Hero />
        <Statement />
        <HowItWorks />
        <Commands />
        <Mcp />
        <Features />
        <Builder />
        <Faq />
        <Waitlist />
      </main>
      <Footer />
    </>
  )
}
