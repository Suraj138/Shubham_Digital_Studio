// src/pages/Pricing.jsx
import { motion } from 'framer-motion'
import { PhoneCall, MessageCircle } from 'lucide-react' // ✅ Fixed icon import

const pricingPlans = [
  {
    title: 'Silver Package',
    price: '₹7,999',
    features: [
      'Wedding Photography (Basic)',
      'Candid Shots (Standard)',
      'Up to 200 Edited Photos',
      'Basic Video Coverage (HD)',
      'Delivery within 5 Days',
    ],
  },
  {
    title: 'Gold Package',
    price: '₹14,999',
    features: [
      'Pre-Wedding + Wedding Photography',
      'Candid + Cinematic Videography (4K)',
      'Drone Shoot Included',
      'Canvera Album (30 Sheets)',
      'Video Editing + Song Sync',
      'Delivery within 7–10 Days',
    ],
  },
  {
    title: 'Diamond Package',
    price: '₹24,999',
    features: [
      'Full Wedding + Events Coverage (4 Days)',
      'All Types of Photography',
      'Drone + LED Wall Setup',
      'Premium Canvera Album (50 Sheets)',
      'Multiple Shooters / Angles',
      'Full Video Editing + Teaser',
      'Delivery within 12–15 Days',
    ],
  },
]

export default function Pricing() {
  const phone = 'tel:+919097301924'
  const whatsapp =
    'https://wa.me/919097301924?text=Hi%20I%20want%20to%20book%20a%20photo%20studio%20package'

  return (
    <section className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white py-16 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <motion.h2
          className="text-4xl font-extrabold mb-6"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Photography Pricing Packages
        </motion.h2>
        <p className="text-gray-300 mb-12 max-w-2xl mx-auto">
          Choose the package that best fits your occasion. Whether it's a
          wedding, pre-wedding, or a birthday — our professional team will make
          it memorable.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.title}
              className="bg-white/10 p-8 rounded-2xl border border-white/20 shadow-xl hover:shadow-2xl hover:scale-[1.03] transition-all duration-500"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 * index }}
            >
              <h3 className="text-2xl font-bold mb-2">{plan.title}</h3>
              <p className="text-3xl font-extrabold text-yellow-400 mb-6">
                {plan.price}
              </p>
              <ul className="text-left space-y-2 mb-6 text-gray-200 text-sm">
                {plan.features.map((feature, i) => (
                  <li key={i}>✅ {feature}</li>
                ))}
              </ul>

              <div className="flex justify-center gap-4">
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-full transition-all duration-300"
                >
                  <MessageCircle size={20} /> {/* ✅ Fixed icon */}
                  WhatsApp
                </a>
                <a
                  href={phone}
                  className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-full transition-all duration-300"
                >
                  <PhoneCall size={20} />
                  Call Now
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
