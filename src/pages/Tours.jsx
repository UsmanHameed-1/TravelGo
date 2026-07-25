import { NavLink } from "react-router-dom"

function Tours() {
  const tours = [
    {
      id: 1,
      title: "Bali Adventure",
      location: "Bali, Indonesia",
      duration: "7 Days / 6 Nights",
      rating: "4.9",
      price: "£899",
      image:
        "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=80",
    },
    {
      id: 2,
      title: "Paris Escape",
      location: "Paris, France",
      duration: "5 Days / 4 Nights",
      rating: "4.8",
      price: "£1,099",
      image:
        "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=80",
    },
    {
      id: 3,
      title: "Swiss Alps Adventure",
      location: "Swiss Alps, Switzerland",
      duration: "8 Days / 7 Nights",
      rating: "5.0",
      price: "£1,499",
      image:
        "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1000&q=80",
    },
  ]

  return (
      <section
        className="min-h-screen bg-cover bg-center bg-fixed py-20 px-6"
        style={{
          backgroundImage:
  "url('https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=2000&q=90')",}}
      >
      {/* Page Heading */}
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-14">

          <p className="text-blue-600 font-semibold text-lg mb-2">
            ✈️ Explore Our Tours
          </p>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
            Find Your Perfect Adventure
          </h1>

          <p className="text-gray-600 max-w-2xl mx-auto mt-4">
            Choose from our carefully selected tour packages and
            discover unforgettable experiences around the world.
          </p>

        </div>


        {/* Tour Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {tours.map((tour) => (

            <div
              key={tour.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >

              {/* Tour Image */}
              <div className="relative h-64 overflow-hidden">

                <img
                  src={tour.image}
                  alt={tour.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {/* Rating */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                  <span className="text-yellow-500">★</span>
                  <span className="font-semibold text-gray-800 ml-1">
                    {tour.rating}
                  </span>
                </div>

              </div>


              {/* Tour Information */}
              <div className="p-6">

                <p className="text-blue-600 font-medium mb-2">
                  📍 {tour.location}
                </p>

                <h2 className="text-2xl font-bold text-gray-900 mb-3">
                  {tour.title}
                </h2>

                <p className="text-gray-500 mb-5">
                  🗓️ {tour.duration}
                </p>


                {/* Price + Button */}
                <div className="flex items-center justify-between">

                  <div>
                    <p className="text-sm text-gray-500">
                      Starting from
                    </p>

                    <p className="text-2xl font-bold text-blue-600">
                      {tour.price}
                    </p>
                  </div>


                  <NavLink
                    to={`/tours/${tour.id}`}
                    className="bg-blue-600 text-white px-5 py-2.5 rounded-full font-semibold hover:bg-blue-700 hover:scale-105 transition-all duration-300"
                  >
                    View Details
                  </NavLink>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  )
}

export default Tours