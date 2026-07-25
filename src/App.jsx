import { Routes, Route } from "react-router-dom"

import Navbar from "./components/Navbar"
import Footer from "./pages/Footer"
import Booking from "./pages/Booking"

import Home from "./pages/Home"
import Destinations from "./pages/Destinations"
import Tours from "./pages/Tours"
import TourDetails from "./pages/TourDetails"
import About from "./pages/About"
import Contact from "./pages/Contact"

import Paris from "./pages/Paris"
import Tokyo from "./pages/Tokyo"
import Santorini from "./pages/Santorini"
import ScrollToTop from "./pages/ScrollToTop"

function App() {
  return (
    <div
      className="min-h-screen bg-cover bg-center bg-fixed"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=2000&q=90')",
      }}
    >
      <Navbar />

      <ScrollToTop />


      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/destinations" element={<Destinations />} />
        <Route path="/destinations/paris" element={<Paris />} />
        <Route path="/destinations/tokyo" element={<Tokyo />} />
        <Route path="/destinations/santorini" element={<Santorini />} />

        <Route path="/tours" element={<Tours />} />
        <Route path="/tours/:id" element={<TourDetails />} />

        <Route path="/about" element={<About />} />

        <Route path="/contact" element={<Contact />} />
        <Route path="/booking" element={<Booking />} />
      </Routes>

<Footer />
    </div>
  )
}

export default App