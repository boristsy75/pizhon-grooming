import Header from '../sections/Header'
import Hero from '../sections/Hero'
import Services from '../sections/Services'
import Process from '../sections/Process'
import Reviews from '../sections/Reviews'
import Booking from '../sections/Booking'
import Contacts from '../sections/Contacts'
import Footer from '../sections/Footer'

export default function Home() {
  return (
    <div className="min-h-dvh">
      <Header />
      <main>
        <Hero />
        <Services />
        <Process />
        <Reviews />
        <Booking />
        <Contacts />
      </main>
      <Footer />
    </div>
  )
}
