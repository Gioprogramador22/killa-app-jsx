import { ESPECIALES } from '../data/menu'
import Nav from '../components/layout/Nav'
import Footer from '../components/layout/Footer'
import Hero from '../components/home/Hero'
import Carta from '../components/home/Carta'
import Especiales from '../components/home/Especiales'
import ReservaBanner from '../components/home/ReservaBanner'
import AboutUs from '../components/home/AboutUs'

export default function HomePage({ session, menu, onIrALogin, onIrAlPanel }) {
  const irAReservar = session ? onIrAlPanel : onIrALogin

  return (
    <div>
      <Nav session={session} onIrALogin={onIrALogin} onIrAlPanel={onIrAlPanel} />
      <Hero />
      <Carta platos={menu} />
      <ReservaBanner onReservar={irAReservar} />
      <Especiales especiales={ESPECIALES} />
      <AboutUs />
      <Footer />
    </div>
  )
}
