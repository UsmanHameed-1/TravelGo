import { useState } from "react"
import React from "react"
import { NavLink } from "react-router-dom"
import { Link } from "react-router-dom"

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Destinations", path: "/destinations" },
    { name: "Tours", path: "/tours" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ]

  return (
      <nav className="w-full py-5">
      {/* Navbar Box */}
      <div className="w-[90%] mx-auto px-6 py-4 bg-white rounded-2xl shadow-lg">

        {/* Top Navbar */}
        <div className="flex items-center justify-between">

          {/* Logo */}
          <NavLink to="/">
            <h1 className="text-2xl font-bold text-blue-600 cursor-pointer hover:scale-105 transition-all duration-300">
              TravelGo
            </h1>
          </NavLink>


          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-5">

            {navItems.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `px-5 py-2 rounded-full text-lg font-semibold transition-all duration-300 ${
                    isActive
                      ? "bg-blue-600 text-white shadow-md"
                      : "text-gray-700 hover:bg-blue-100 hover:text-blue-600 hover:scale-105"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}

          </div>


          {/* Desktop Book Now Button */}
          <Link to="/booking">
          <button
            className="hidden lg:block bg-blue-600 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-blue-700 hover:scale-105 hover:shadow-lg transition-all duration-300"
          >
            Book Now
          </button>
          </Link>


          {/* Mobile / Tablet Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden text-2xl text-gray-700 hover:text-blue-600 hover:scale-110 transition-all duration-300"
          >
            {isMenuOpen ? "✕" : "☰"}
          </button>

        </div>


        {/* Mobile / Tablet Menu */}
        {isMenuOpen && (
          <div className="lg:hidden mt-5 pt-5 border-t border-gray-200">

            <div className="flex flex-col gap-3">

              {navItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={({ isActive }) =>
                    `px-5 py-3 rounded-xl text-lg font-semibold transition-all duration-300 ${
                      isActive
                        ? "bg-blue-600 text-white shadow-md"
                        : "text-gray-700 hover:bg-blue-100 hover:text-blue-600"
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              ))}


              {/* Mobile / Tablet Book Button */}
              <button
                className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 hover:shadow-lg transition-all duration-300"
              >
                Book Now
              </button>

            </div>

          </div>
        )}

      </div>

    </nav>
  )
}

export default Navbar