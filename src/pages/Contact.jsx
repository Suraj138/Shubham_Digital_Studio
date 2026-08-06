import React from 'react'
import { motion } from 'framer-motion'

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-20 bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] text-white"
    >
      <div className="max-w-6xl mx-auto px-4">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-center mb-12"
        >
          Get in Touch
        </motion.h2>

        {/* Contact Form (Full Width) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white/10 backdrop-blur-xl p-8 rounded-2xl border border-white/20 shadow-xl"
        >
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="col-span-1">
              <label className="block text-sm mb-1">Full Name</label>
              <input
                type="text"
                placeholder="Your name"
                className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30"
              />
            </div>
            <div className="col-span-1">
              <label className="block text-sm mb-1">Email</label>
              <input
                type="email"
                placeholder="Your email"
                className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30"
              />
            </div>
            <div className="col-span-1">
              <label className="block text-sm mb-1">Phone</label>
              <input
                type="tel"
                placeholder="Your phone number"
                className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm mb-1">Message</label>
              <textarea
                rows="5"
                placeholder="Your message..."
                className="w-full px-4 py-3 rounded-lg bg-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30"
              ></textarea>
            </div>
            <div className="md:col-span-2 text-center mt-2">
              <button
                type="submit"
                className="bg-white text-gray-800 font-semibold px-8 py-2 rounded-full hover:bg-gray-100 transition duration-300 shadow-lg"
              >
                Send Message
              </button>
            </div>
          </form>
        </motion.div>

        {/* Address & Map Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {/* Address Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20 shadow-lg space-y-4"
          >
            <h3 className="text-2xl font-semibold">Our Address</h3>
            <p className="text-white/90">
              👤 Owner: <span className="font-semibold">Rocky Kumar</span>
            </p>
            <p className="text-white/90">
              📍 VIP Chowk, Court Rd, Williams Town, Deoghar, Jharkhand 814112
            </p>
            <p className="text-white/90">📞 +91 70508 40846 / +9190973 01924</p>
            <p className="text-white/90">✉️ shubhamstudio@example.com</p>
            <p className="text-white/90">
              🕒 Open: 9:00 AM - 8:00 PM 🌞 ALL DAY
            </p>
          </motion.div>

          {/* Map Right */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden shadow-xl border border-white/20"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d226.92523691788585!2d86.68683048337697!3d24.492254328740678!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f11626c6904979%3A0x7540429be580abce!2sShubham%20Digital%20Studio!5e0!3m2!1sen!2sin!4v1752064947913!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ minHeight: '300px', border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Shubham Digital Studio Map"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
