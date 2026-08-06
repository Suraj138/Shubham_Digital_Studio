import { motion } from 'framer-motion'

// 🏁 Milestones Timeline
const milestones = [
  {
    year: '2015',
    title: 'Studio Founded',
    description:
      'We started our journey capturing weddings and building dreams.',
  },
  {
    year: '2017',
    title: 'Expanded to Events',
    description: 'We began covering large-scale events and corporate gigs.',
  },
  {
    year: '2019',
    title: 'Introduced Product Shoots',
    description:
      'We launched product and fashion photography as part of our services.',
  },
  {
    year: '2022',
    title: 'Digital Expansion',
    description: 'We expanded into graphic design and full digital branding.',
  },
]

// 🏆 Awards Section
const awards = [
  {
    title: 'Best Wedding Photographer',
    issuer: 'Wedding Wire India',
    year: '2020',
    icon: '🏆',
  },
  {
    title: 'Creative Excellence Award',
    issuer: 'Canon India',
    year: '2021',
    icon: '📸',
  },
  {
    title: 'Top Vendor Award',
    issuer: 'ShaadiSaga',
    year: '2022',
    icon: '🎖️',
  },
  {
    title: 'Certified Drone Operator',
    issuer: 'DGCA India',
    year: '2023',
    icon: '🚁',
  },
]

const About = () => {
  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
      },
    }),
  }

  return (
    <motion.section
      className="py-20 px-6 md:px-20 bg-gradient-to-br from-indigo-50 via-blue-100 to-purple-50 min-h-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* 🔹 Main Heading */}
      <motion.h2
        className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        About Us
      </motion.h2>

      {/* 🔹 Description */}
      <motion.p
        className="text-center max-w-3xl mx-auto text-gray-700 mb-14 text-lg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        Shubham Digit Studio is your one-stop solution for creative and digital
        excellence. From photography and videography to graphic design and web
        development, we help bring your vision to life.
      </motion.p>

      {/* 🔹 Cards Section */}
      <div className="grid md:grid-cols-3 gap-8">
        {[
          {
            title: 'Our Mission',
            desc: 'Deliver creative and tech-driven services to empower brands and individuals.',
          },
          {
            title: 'Our Vision',
            desc: 'To be a trusted partner for digital transformation and creative storytelling.',
          },
          {
            title: 'Why Choose Us',
            desc: 'Passion, quality, and innovation define our work and client relationships.',
          },
        ].map((item, i) => (
          <motion.div
            key={i}
            className="bg-white shadow-xl rounded-2xl p-6 hover:shadow-2xl transition-all"
            custom={i}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={cardVariants}
          >
            <h3 className="text-xl font-semibold text-indigo-700 mb-2">
              {item.title}
            </h3>
            <p className="text-gray-600 text-sm">{item.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* 🔹 Timeline Section */}
      <div className="relative mt-24">
        <h3 className="text-3xl font-bold text-center text-gray-800 mb-12">
          Our Journey
        </h3>
        <div className="relative border-l-4 border-indigo-500 pl-6 ml-3 space-y-10">
          {milestones.map((milestone, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white shadow-lg rounded-xl p-6 relative"
            >
              <div className="absolute -left-[38px] top-6 w-6 h-6 bg-indigo-500 rounded-full border-4 border-white shadow-md" />
              <h4 className="text-xl font-semibold text-indigo-700">
                {milestone.year} - {milestone.title}
              </h4>
              <p className="text-gray-600 mt-1">{milestone.description}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 🔹 Awards & Certifications */}
      <div className="mt-24">
        <h3 className="text-3xl font-bold text-center text-gray-800 mb-10">
          Awards & Certifications
        </h3>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
          {awards.map((award, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl text-center"
            >
              <div className="text-5xl mb-3">{award.icon}</div>
              <h4 className="text-lg font-semibold text-indigo-700">
                {award.title}
              </h4>
              <p className="text-sm text-gray-500 mt-1">{award.issuer}</p>
              <p className="text-xs text-gray-400">{award.year}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 🔹 Trusted Clients Section */}
      <div className="mt-24">
        <h3 className="text-3xl font-bold text-center text-gray-800 mb-10">
          Trusted By Top Clients
        </h3>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 place-items-center"
        >
          {[
            {
              name: 'Google',
              logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg',
            },
            {
              name: 'Apple',
              logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg',
            },
            {
              name: 'Microsoft',
              logo: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg',
            },
            {
              name: 'Adobe',
              logo: 'https://upload.wikimedia.org/wikipedia/commons/4/4c/Adobe_Corporate_Logo.png',
            },
            {
              name: 'Amazon',
              logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg',
            },
            {
              name: 'Sony',
              logo: 'https://upload.wikimedia.org/wikipedia/commons/5/5a/Sony_Logo.svg',
            },
            {
              name: 'Samsung',
              logo: 'https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg',
            },
            {
              name: 'Netflix',
              logo: 'https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg',
            },
            {
              name: 'Nikon',
              logo: 'https://upload.wikimedia.org/wikipedia/commons/1/1d/Nikon_Logo.svg',
            },
            {
              name: 'Paytm',
              logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2e/Paytm_logo.png',
            },
          ].map((client, i) => (
            <motion.div
              key={i}
              className="p-4 bg-white rounded-xl shadow hover:shadow-lg transition duration-300 w-full h-full flex items-center justify-center"
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <img
                src={client.logo}
                alt={client.name}
                title={client.name}
                className="max-h-14 object-contain grayscale hover:grayscale-0 transition duration-300"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* 🔹 Final CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mt-24 rounded-2xl p-10 text-center shadow-2xl bg-gradient-to-r from-[#6366F1] via-[#7C3AED] to-[#9333EA] text-white relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-white/10 backdrop-blur-lg rounded-2xl z-0" />
        <div className="relative z-10">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Capture Your Special Moments?
          </h3>
          <p className="text-lg max-w-2xl mx-auto mb-8">
            Let’s turn your memories into timeless stories. Book Shubham Digit
            Studio today and make every moment unforgettable!
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="https://wa.me/919097301924"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-full font-semibold transition duration-300 shadow-md"
            >
              💬 Chat on WhatsApp
            </a>
            <a
              href="tel:+919097301924"
              className="bg-white hover:bg-gray-100 text-purple-700 px-6 py-3 rounded-full font-semibold transition duration-300 shadow-md"
            >
              📞 Call Now
            </a>
          </div>
        </div>
      </motion.div>
    </motion.section>
  )
}

export default About
