import { NavLink } from "react-router-dom"

function Destinations() {
  const destinations = [
    {
      id: 1,
      name: "Paris",
      country: "France",
      description:
        "Experience the beauty, romance and culture of the city of lights.",
      image:
        "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=80",
      path: "/destinations/paris",
    },
    {
      id: 2,
      name: "Tokyo",
      country: "Japan",
      description:
        "Discover the perfect blend of modern technology and traditional Japanese culture.",
      image:
        "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1000&q=80",
      path: "/destinations/tokyo",
    },
    {
      id: 3,
      name: "Santorini",
      country: "Greece",
      description:
        "Relax by the beautiful blue waters and enjoy stunning Mediterranean sunsets.",
      image:
        "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1000&q=80",
      path: "/destinations/santorini",
    },
  ]

  return (
      <section
        className="min-h-screen bg-cover bg-center bg-fixed py-20 px-6"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=2000&q=90')",
}}
      >
      {/* Heading */}
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-14">

          <p className="text-blue-600 font-semibold text-lg mb-2">
            🌍 Explore The World
          </p>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            Popular Destinations
          </h1>

          <p className="text-black text-md max-w-2xl mx-auto mt-4">
            Explore some of the world's most beautiful destinations
            and discover your next unforgettable adventure.
          </p>

        </div>


        {/* Destination Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {destinations.map((destination) => (

            <div
              key={destination.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >

              {/* Image */}
              <div className="h-72 overflow-hidden">

                <img
                  src={destination.image}
                  alt={destination.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

              </div>


              {/* Card Content */}
              <div className="p-6">

                <p className="text-blue-600 font-semibold mb-2">
                  📍 {destination.country}
                </p>

                <h2 className="text-2xl font-bold text-gray-900 mb-3">
                  {destination.name}
                </h2>

                <p className="text-gray-600 mb-5">
                  {destination.description}
                </p>

                {/* Details Link */}
                <NavLink
                  to={destination.path}
                  className="inline-block bg-blue-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-700 hover:scale-105 transition-all duration-300"
                >
                  Explore Destination →
                </NavLink>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}

export default Destinations