import { NavLink } from "react-router-dom"

function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-20">

      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Logo & About */}
          <div>

            <NavLink to="/">
              <h2 className="text-3xl font-bold text-blue-500">
                TravelGo
              </h2>
            </NavLink>

            <p className="text-gray-400 mt-4 leading-relaxed">
              Explore the world, discover amazing destinations and
              create unforgettable memories with TravelGo.
            </p>

          </div>


          {/* Quick Links */}
          <div>

            <h3 className="text-xl font-bold mb-5">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3">

              <NavLink
                to="/"
                className="text-gray-400 hover:text-blue-400 transition"
              >
                Home
              </NavLink>

              <NavLink
                to="/destinations"
                className="text-gray-400 hover:text-blue-400 transition"
              >
                Destinations
              </NavLink>

              <NavLink
                to="/tours"
                className="text-gray-400 hover:text-blue-400 transition"
              >
                Tours
              </NavLink>

              <NavLink
                to="/about"
                className="text-gray-400 hover:text-blue-400 transition"
              >
                About Us
              </NavLink>

              <NavLink
                to="/contact"
                className="text-gray-400 hover:text-blue-400 transition"
              >
                Contact
              </NavLink>

            </div>

          </div>


          {/* Popular Destinations */}
          <div>

            <h3 className="text-xl font-bold mb-5">
              Popular Destinations
            </h3>

            <div className="flex flex-col gap-3">

              <NavLink
                to="/destinations/paris"
                className="text-gray-400 hover:text-blue-400 transition"
              >
                🇫🇷 Paris
              </NavLink>

              <NavLink
                to="/destinations/tokyo"
                className="text-gray-400 hover:text-blue-400 transition"
              >
                🇯🇵 Tokyo
              </NavLink>

              <NavLink
                to="/destinations/santorini"
                className="text-gray-400 hover:text-blue-400 transition"
              >
                🇬🇷 Santorini
              </NavLink>

            </div>

          </div>


          {/* Contact */}
          <div>

            <h3 className="text-xl font-bold mb-5">
              Contact Us
            </h3>

            <div className="space-y-4 text-gray-400">

              <p>
                📧 usmanhameed1525@gmail.com
              </p>

              <p>
                📞 +923417462985
              </p>

              <p>
                📍 Chunian, Pakistan
              </p>

            </div>

          </div>

        </div>


        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-12 pt-8">

          <div className="flex flex-col md:flex-row items-center justify-between gap-4">

            <p className="text-gray-500 text-sm">
              © 2026 TravelGo. All rights reserved.
            </p>

            <div className="flex gap-5">

              <a
                href="#"
                className="text-gray-400 hover:text-blue-400 transition"
              >
                Facebook
              </a>

              <a
                href="#"
                className="text-gray-400 hover:text-blue-400 transition"
              >
                Instagram
              </a>

              <a
                href="#"
                className="text-gray-400 hover:text-blue-400 transition"
              >
                Twitter
              </a>

            </div>

          </div>

        </div>

      </div>

    </footer>
  )
}

export default Footer