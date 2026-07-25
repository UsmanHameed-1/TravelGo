import { NavLink } from "react-router-dom"

function Home() {
  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <section
        className="relative min-h-[calc(100vh-100px)] bg-cover bg-center bg-no-repeat"
        style={{
         backgroundImage:
            "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=2000&q=90')",
        }}
       
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Hero Content */}
        <div className="relative z-10 min-h-[calc(100vh-100px)] flex items-center justify-center text-center px-6">
          <div className="max-w-4xl text-white">

            <p className="text-blue-300 text-lg md:text-xl font-semibold mb-5">
              ✈️ Discover The World With Us
            </p>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
              Explore The World,
              <span className="block text-blue-400">
                Create Beautiful Memories
              </span>
            </h1>

            <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto mb-10">
              Discover breathtaking destinations, exciting adventures,
              and unforgettable experiences with TravelGo.
            </p>

            {/* Hero Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5">

              <NavLink
                to="/tours"
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-9 py-3.5 rounded-full font-semibold hover:scale-105 transition-all duration-300 shadow-lg"
              >
                Explore Tours
              </NavLink>

              <NavLink
                to="/destinations"
                className="w-full sm:w-auto bg-white/10 backdrop-blur-md border border-white/50 text-white hover:bg-white hover:text-gray-900 px-9 py-3.5 rounded-full font-semibold hover:scale-105 transition-all duration-300"
              >
                Discover Destinations
              </NavLink>

            </div>

          </div>
        </div>
      </section>


      {/* ================= POPULAR DESTINATIONS ================= */}
      <section className="bg-white py-20 px-6">

        <div className="max-w-7xl mx-auto">

          {/* Section Heading */}
          <div className="text-center mb-12">

            <p className="text-blue-600 font-semibold text-lg mb-2">
              Explore The World
            </p>

            <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
              Popular Destinations
            </h2>

            <p className="text-gray-600 max-w-2xl mx-auto mt-4">
              Discover some of the most beautiful places around the world
              and start planning your next unforgettable adventure.
            </p>

          </div>


          {/* Destination Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">


            {/* ================= PARIS CARD ================= */}
            <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">

              <div className="h-64 overflow-hidden">

                <img
                  src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=80"
                  alt="Paris"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

              </div>

              <div className="p-6">

                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Paris, France
                </h3>

                <p className="text-gray-600 mb-4">
                  Experience the beauty, romance and culture of the city
                  of lights.
                </p>

                <NavLink
                  to="/destinations/paris"
                  className="text-blue-600 font-semibold hover:text-blue-800 transition"
                >
                  Explore Destination →
                </NavLink>

              </div>

            </div>


            {/* ================= TOKYO CARD ================= */}
            <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">

              <div className="h-64 overflow-hidden">

                <img
                  src="https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1000&q=80"
                  alt="Tokyo"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

              </div>

              <div className="p-6">

                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Tokyo, Japan
                </h3>

                <p className="text-gray-600 mb-4">
                  Discover the perfect blend of modern technology and
                  traditional Japanese culture.
                </p>

                <NavLink
                  to="/destinations/tokyo"
                  className="text-blue-600 font-semibold hover:text-blue-800 transition"
                >
                  Explore Destination →
                </NavLink>

              </div>

            </div>


            {/* ================= SANTORINI CARD ================= */}
            <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">

              <div className="h-64 overflow-hidden">

                <img
                  src="https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1000&q=80"
                  alt="Santorini"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

              </div>

              <div className="p-6">

                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Santorini, Greece
                </h3>

                <p className="text-gray-600 mb-4">
                  Relax by the beautiful blue waters and enjoy stunning
                  Mediterranean sunsets.
                </p>

                <NavLink
                  to="/destinations/santorini"
                  className="text-blue-600 font-semibold hover:text-blue-800 transition"
                >
                  Explore Destination →
                </NavLink>

              </div>

            </div>

          </div>

        </div>

      </section>
    </>
  )
}

export default Home