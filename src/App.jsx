import About from "./components/About"
import Contact from "./components/Contact"
import CTA from "./components/CTA"
import Footer from "./components/Footer"
import Hero from "./components/Hero"
import Navbar from "./components/Navbar"
import Product from "./components/Product"
import Services from "./components/Services"
import Testimonials from "./components/Testimonials"


function App() {

  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Services />
      <CTA/>
      <Product />
      <Testimonials/>
      <Contact />
      <Footer />
    </>
  )
}

export default App
