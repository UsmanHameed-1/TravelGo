import { useParams, NavLink } from "react-router-dom"

function TourDetails() {

  const { id } = useParams()

  const tours = {
    1: {
      title: "Bali Adventure",
      location: "Bali, Indonesia",
      duration: "7 Days / 6 Nights",
      price: "£899",
      rating: "4.9",
      image:
        "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=2000&q=80",
      description:
        "Experience the magic of Bali with beautiful beaches, tropical landscapes, ancient temples and unforgettable adventures.",
    },

    2: {
      title: "Paris Escape",
      location: "Paris, France",
      duration: "5 Days / 4 Nights",
      price: "£1,099",
      rating: "4.8",
      image:
        "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=2000&q=80",
      description:
        "Explore the romantic streets of Paris, visit iconic landmarks and enjoy the incredible culture and food of France.",
    },

    3: {
      title: "Swiss Alps Adventure",
      location: "Swiss Alps, Switzerland",
      duration: "8 Days / 7 Nights",
      price: "£1,499",
      rating: "5.0",
      image:
        "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=2000&q=80",
      description:
        "Discover breathtaking mountain views, peaceful villages and exciting adventures in the beautiful Swiss Alps.",
    },
  }

  const tour = tours[id]

  if (!tour) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900">
            Tour Not Found
          </h1>

          <NavLink
            to="/tours"
            className="inline-block mt-6 bg-blue-600 text-white px-6 py-3 rounded-full"
          >
            Back To Tours
          </NavLink>
        </div>
      </div>
    )
  }

  return (
    <section className="min-h-screen bg-gray-50 py-16 px-6">

      <div className="max-w-6xl mx-auto bg-white rounded-3xl overflow-hidden shadow-xl">

        {/* Tour Image */}
        <div className="h-[400px] md:h-[500px] relative">

          <img
            src={tour.image}
            alt={tour.title}
            className="w-full h-full object-cover"
          />

          {/* Image Overlay */}
          <div className="absolute inset-0 bg-black/30"></div>

          {/* Title */}
          <div className="absolute bottom-8 left-8 text-white">

            <p className="text-lg font-medium">
              📍 {tour.location}
            </p>

            <h1 className="text-4xl md:text-6xl font-bold mt-2">
              {tour.title}
            </h1>

          </div>

        </div>


        {/* Tour Details */}
        <div className="p-8 md:p-12">

          <div className="flex flex-wrap gap-6 mb-8">

            <div>
              <p className="text-gray-500">
                Duration
              </p>

              <p className="font-bold text-lg">
                🗓️ {tour.duration}
              </p>
            </div>


            <div>
              <p className="text-gray-500">
                Rating
              </p>

              <p className="font-bold text-lg">
                ⭐ {tour.rating}
              </p>
            </div>


            <div>
              <p className="text-gray-500">
                Starting From
              </p>

              <p className="font-bold text-xl text-blue-600">
                {tour.price}
              </p>
            </div>

          </div>


          {/* Description */}
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            About This Tour
          </h2>

          <p className="text-gray-600 text-lg leading-relaxed max-w-3xl">
            {tour.description}
          </p>


          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-10">

            <button className="bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 hover:scale-105 transition-all duration-300">
              Book This Tour
            </button>

            <NavLink
              to="/tours"
              className="border border-gray-300 text-gray-700 px-8 py-3 rounded-full font-semibold text-center hover:bg-gray-100 transition-all duration-300"
            >
              ← Back To Tours
            </NavLink>

          </div>

        </div>

      </div>

    </section>
  )
}

export default TourDetails