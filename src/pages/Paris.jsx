import { NavLink } from "react-router-dom"

function Paris() {
  return (
    <section className="min-h-screen bg-gray-50 py-16 px-6">

      <div className="max-w-6xl mx-auto bg-white rounded-3xl overflow-hidden shadow-xl">

        {/* Hero Image */}
        <div className="relative h-[400px] md:h-[550px]">

          <img
            src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=2000&q=90"
            alt="Paris"
            className="w-full h-full object-cover"
          />

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/30"></div>

          {/* Title */}
          <div className="absolute bottom-8 left-8 md:left-12 text-white">

            <p className="text-lg md:text-xl font-medium">
              📍 France
            </p>

            <h1 className="text-4xl md:text-6xl font-bold mt-2">
              Paris
            </h1>

          </div>

        </div>


        {/* Content */}
        <div className="p-8 md:p-12">

          {/* Info */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">

            <div className="bg-gray-50 rounded-xl p-5">
              <p className="text-gray-500">
                Best Time
              </p>

              <p className="font-bold text-lg mt-1">
                April - October
              </p>
            </div>


            <div className="bg-gray-50 rounded-xl p-5">
              <p className="text-gray-500">
                Language
              </p>

              <p className="font-bold text-lg mt-1">
                French
              </p>
            </div>


            <div className="bg-gray-50 rounded-xl p-5">
              <p className="text-gray-500">
                Currency
              </p>

              <p className="font-bold text-lg mt-1">
                Euro (€)
              </p>
            </div>

          </div>


          {/* About */}
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Discover Paris
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed max-w-4xl">
            Paris, the city of lights, is one of the world's most
            beautiful travel destinations. Explore iconic landmarks,
            enjoy delicious French cuisine, walk through charming
            streets and experience the romantic atmosphere of this
            incredible city.
          </p>


          {/* Popular Places */}
          <h2 className="text-3xl font-bold text-gray-900 mt-12 mb-6">
            Popular Places To Visit
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">

            <div className="bg-gray-50 rounded-xl p-5 hover:shadow-md transition">
              <h3 className="font-bold text-xl">
                🗼 Eiffel Tower
              </h3>

              <p className="text-gray-600 mt-2">
                One of the most famous landmarks in the world.
              </p>
            </div>


            <div className="bg-gray-50 rounded-xl p-5 hover:shadow-md transition">
              <h3 className="font-bold text-xl">
                🖼️ Louvre Museum
              </h3>

              <p className="text-gray-600 mt-2">
                Discover incredible art and historical treasures.
              </p>
            </div>


            <div className="bg-gray-50 rounded-xl p-5 hover:shadow-md transition">
              <h3 className="font-bold text-xl">
                ⛪ Notre-Dame
              </h3>

              <p className="text-gray-600 mt-2">
                Visit the iconic historic cathedral of Paris.
              </p>
            </div>

          </div>


          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-12">

            <NavLink
              to="/tours"
              className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold text-center hover:bg-blue-700 hover:scale-105 transition-all duration-300"
            >
              Explore Tours
            </NavLink>

            <NavLink
              to="/destinations"
              className="border border-gray-300 text-gray-700 px-8 py-3 rounded-full font-semibold text-center hover:bg-gray-100 transition-all duration-300"
            >
              ← Back To Destinations
            </NavLink>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Paris