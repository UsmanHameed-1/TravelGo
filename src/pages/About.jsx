import { NavLink } from "react-router-dom"

function About() {
  return (
    <section className="min-h-screen bg-gray-50">

      {/* ================= HERO ================= */}
      <div
        className="relative h-[450px] bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=2000&q=90')",
        }}
      >

        <div className="absolute inset-0 bg-black/50"></div>

        <div className="relative z-10 h-full flex items-center justify-center text-center px-6">

          <div className="text-white max-w-3xl">

            <p className="text-blue-300 text-lg font-semibold mb-3">
              ✈️ About TravelGo
            </p>

            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              We Help You Explore The World
            </h1>

            <p className="text-lg md:text-xl text-gray-200">
              We believe that every journey creates a story worth
              remembering. Let us help you discover yours.
            </p>

          </div>

        </div>

      </div>


      {/* ================= ABOUT CONTENT ================= */}
      <div className="max-w-7xl mx-auto px-6 py-20">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Image */}
          <div className="overflow-hidden rounded-3xl shadow-xl">

            <img
              src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=90"
              alt="Travel Adventure"
              className="w-full h-[450px] object-cover hover:scale-105 transition-transform duration-500"
            />

          </div>


          {/* Text */}
          <div>

            <p className="text-blue-600 font-semibold text-lg mb-2">
              Who We Are
            </p>

            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Your Journey, Our Passion
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mb-5">
              TravelGo is a travel and tour platform created for people
              who love exploring new places and experiencing different
              cultures.
            </p>

            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              From beautiful beaches to breathtaking mountains and
              exciting cities, we help travellers discover amazing
              destinations and create unforgettable memories.
            </p>

            <NavLink
              to="/tours"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 hover:scale-105 transition-all duration-300"
            >
              Explore Our Tours
            </NavLink>

          </div>

        </div>


        {/* ================= MISSION ================= */}
        <div className="text-center max-w-3xl mx-auto mt-24">

          <p className="text-blue-600 font-semibold text-lg mb-2">
            Our Mission
          </p>

          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Making Travel Simple & Memorable
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed">
            Our mission is to make discovering the world simple,
            enjoyable and accessible. We want every traveller to find
            the perfect destination and experience moments that last
            a lifetime.
          </p>

        </div>


        {/* ================= WHY CHOOSE US ================= */}
        <div className="mt-24">

          <div className="text-center mb-12">

            <p className="text-blue-600 font-semibold text-lg mb-2">
              Why Travel With Us?
            </p>

            <h2 className="text-4xl font-bold text-gray-900">
              Why Choose TravelGo
            </h2>

          </div>


          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* Card 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">

              <div className="text-5xl mb-5">
                🌍
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Amazing Destinations
              </h3>

              <p className="text-gray-600">
                Discover beautiful destinations and explore the most
                incredible places around the world.
              </p>

            </div>


            {/* Card 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">

              <div className="text-5xl mb-5">
                ⭐
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Quality Experiences
              </h3>

              <p className="text-gray-600">
                We focus on creating memorable experiences that make
                every journey special.
              </p>

            </div>


            {/* Card 3 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">

              <div className="text-5xl mb-5">
                ❤️
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Travel With Passion
              </h3>

              <p className="text-gray-600">
                We love travel just as much as you do and are passionate
                about helping you explore the world.
              </p>

            </div>

          </div>

        </div>


        {/* ================= STATS ================= */}
        <div className="mt-24 bg-blue-600 rounded-3xl p-10 md:p-14">

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">

            <div>
              <h3 className="text-4xl font-bold">
                50+
              </h3>

              <p className="mt-2 text-blue-100">
                Destinations
              </p>
            </div>


            <div>
              <h3 className="text-4xl font-bold">
                100+
              </h3>

              <p className="mt-2 text-blue-100">
                Tour Packages
              </p>
            </div>


            <div>
              <h3 className="text-4xl font-bold">
                5K+
              </h3>

              <p className="mt-2 text-blue-100">
                Happy Travellers
              </p>
            </div>


            <div>
              <h3 className="text-4xl font-bold">
                10+
              </h3>

              <p className="mt-2 text-blue-100">
                Years Experience
              </p>
            </div>

          </div>

        </div>

      </div>

    </section>
  )
}

export default About