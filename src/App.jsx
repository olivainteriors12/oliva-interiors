import Hero from './components/Hero.jsx'
import Studio from './components/Studio.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#vision">Skip to studio introduction</a>
      <main>
        <Hero />
        <Studio />
      </main>
      <Footer />
    </>
  )
}
