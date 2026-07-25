import { useState } from "react"

function Booking() {
const [formData, setFormData] = useState({
name: "",
email: "",
phone: "",
destination: "",
date: "",
travellers: "",
message: "",
})

const [submitted, setSubmitted] = useState(false)

const handleChange = (e) => {
const { name, value } = e.target

```
setFormData({
  ...formData,
  [name]: value,
})
```

}

const handleSubmit = (e) => {
e.preventDefault()

```
setSubmitted(true)

setFormData({
  name: "",
  email: "",
  phone: "",
  destination: "",
  date: "",
  travellers: "",
  message: "",
})
```

}

return ( <div className="min-h-screen flex items-center justify-center px-6 py-16">

```
  <div className="w-full max-w-3xl bg-white/95 rounded-2xl shadow-2xl p-8 md:p-12">

    <h1 className="text-4xl font-bold text-center text-gray-800">
      Book Your Trip ✈️
    </h1>

    <p className="text-center text-gray-500 mt-3 mb-8">
      Fill in the details below to book your dream trip with TravelGo.
    </p>

    {submitted && (
      <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg mb-6 text-center">
        🎉 Your booking request has been submitted successfully!
      </div>
    )}

    <form onSubmit={handleSubmit} className="space-y-6">

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        <div>
          <label className="block text-gray-700 font-semibold mb-2">
            Full Name
          </label>

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>


        <div>
          <label className="block text-gray-700 font-semibold mb-2">
            Email
          </label>

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>


        <div>
          <label className="block text-gray-700 font-semibold mb-2">
            Phone Number
          </label>

          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter your phone number"
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>


        <div>
          <label className="block text-gray-700 font-semibold mb-2">
            Destination
          </label>

          <select
            name="destination"
            value={formData.destination}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select Destination</option>
            <option value="Paris">🇫🇷 Paris</option>
            <option value="Tokyo">🇯🇵 Tokyo</option>
            <option value="Santorini">🇬🇷 Santorini</option>
          </select>
        </div>


        <div>
          <label className="block text-gray-700 font-semibold mb-2">
            Travel Date
          </label>

          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>


        <div>
          <label className="block text-gray-700 font-semibold mb-2">
            Number of Travellers
          </label>

          <input
            type="number"
            name="travellers"
            value={formData.travellers}
            onChange={handleChange}
            min="1"
            placeholder="e.g. 2"
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

      </div>


      <div>
        <label className="block text-gray-700 font-semibold mb-2">
          Special Request
        </label>

        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Any special request?"
          rows="4"
          className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        ></textarea>
      </div>


      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition duration-300"
      >
        Confirm Booking ✈️
      </button>

    </form>

  </div>

</div>

)
}

export default Booking
