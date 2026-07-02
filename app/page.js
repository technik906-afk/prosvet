import Hero from './components/Hero'
import About from './components/About'
import Bakery from './components/Bakery'
import Menu from './components/Menu'
import Gallery from './components/Gallery'
import Contacts from './components/Contacts'

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Bakery />
      <Menu />
      <Gallery />
      <Contacts />
    </main>
  )
}
