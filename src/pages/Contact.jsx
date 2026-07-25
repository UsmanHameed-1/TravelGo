import { useState } from "react"

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData({
      ...formData,
      [name]: value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    alert("Message sent successfully!")

    setFormData({
      name: "",
      email: "",
      message: "",
    })
  }

  return (
    <section className="min-h-screen py-20 px-6">

      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-12">

          <h1 className="text-4xl md:text-5xl font-bold text-white">
            Contact Us
          </h1>

          <p className="text-white/80 mt-4">
            Have any questions? We'd love to hear from you.
          </p>

        </div>


        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Contact Info */}
          <div className="bg-blue-600 text-white rounded-3xl p-8 shadow-xl">

            <h2 className="text-3xl font-bold mb-6">
              Let's Talk
            </h2>

            <p className="text-blue-100 mb-8">
              Feel free to contact us if you have any questions
              about our tours and destinations.
            </p>

            <div className="space-y-6">

              <div>
                <p className="font-bold">📧 Email</p>
                <p className="text-blue-100">
                  usmanhameed1525@gmail.com
                </p>
              </div>

              <div>
                <p className="font-bold">📞 Phone</p>
                <p className="text-blue-100">
                  +923417462985
                </p>
              </div>

              <div>
                <p className="font-bold">📍 Location</p>
                <p className="text-blue-100">
                  Chunian, Pakistan
                </p>
              </div>

            </div>

          </div>


          {/* Form */}
          <div className="bg-white rounded-3xl p-8 shadow-xl">

            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Send Us A Message
            </h2>

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                required
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
              />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your Email"
                required
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-blue-500"
              />

              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your Message"
                rows="6"
                required
                className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none resize-none focus:border-blue-500"
              ></textarea>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
              >
                Send Message 🚀
              </button>

            </form>

          </div>

        </div>

      </div>

    </section>
  )
}

export default Contact