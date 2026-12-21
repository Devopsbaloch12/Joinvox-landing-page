import { useScrollFx } from './useScrollFx.js'
import Boot from './components/Boot.jsx'
import Hud from './components/Hud.jsx'
import Nav from './components/Nav.jsx'
import Flight from './components/Flight.jsx'
import Faq from './components/Faq.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  useScrollFx()

  return (
    <>
      <Boot />
      <Hud />
      <Nav />
      <main>
        <Flight />
        <Faq />
      </main>
      <Footer />
    </>
  )
}
