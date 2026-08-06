import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import { motion } from 'framer-motion'

// ⭐ Star Rating Component
const StarRating = ({ count }) => (
  <div className="flex justify-center mb-2">
    {Array.from({ length: count }, (_, i) => (
      <svg
        key={i}
        className="w-5 h-5 text-yellow-400"
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.09 3.356a1 1 0 00.95.69h3.522c.969 0 1.371 1.24.588 1.81l-2.85 2.073a1 1 0 00-.364 1.118l1.09 3.356c.3.921-.755 1.688-1.54 1.118l-2.85-2.073a1 1 0 00-1.175 0l-2.85 2.073c-.784.57-1.838-.197-1.539-1.118l1.09-3.356a1 1 0 00-.364-1.118L2.32 8.783c-.783-.57-.38-1.81.588-1.81h3.522a1 1 0 00.95-.69l1.09-3.356z" />
      </svg>
    ))}
  </div>
)

// 🧾 Testimonials Data
const testimonials = [
  {
    name: 'Aman Verma',
    rating: 5,
    image: 'https://i.pravatar.cc/100?img=1',
    feedback:
      'Shubham Digit Studio ने हमारी शादी के हर एक emotion को beautifully capture किया। उनका काम इतना शानदार था कि पूरे परिवार ने बार-बार photos देखीं और तारीफें कीं। They are truly passionate and professional.',
  },
  {
    name: 'Nidhi Sharma',
    rating: 5,
    image: 'https://i.pravatar.cc/100?img=5',
    feedback:
      'My e-commerce fashion brand needed top-notch product photos and Shubham bhai delivered it like magic. Clean backgrounds, detailed shots, and perfect lighting. Humare website ka pura look hi change ho gaya.',
  },
  {
    name: 'Rahul Gupta',
    rating: 4,
    image: 'https://i.pravatar.cc/100?img=10',
    feedback:
      'हमने सगाई के लिए इनसे contact किया था और इन्होंने हर छोटी-बड़ी detail ko perfectly capture किया। Camera ke peeche jo professionalism थी, वो clearly photos में दिखा। Very polite and creative team.',
  },
  {
    name: 'Simran Kaur',
    rating: 5,
    image: 'https://i.pravatar.cc/100?img=15',
    feedback:
      'Pre-wedding shoot with them felt like a movie! Location suggestions, pose ideas, and final edit — सब कुछ dreamy था. Photos देखने के बाद वो feel आया जैसे हम kisi romantic film के main lead हों!',
  },
  {
    name: 'Anushka Sharma',
    rating: 5,
    image: 'https://i.pravatar.cc/100?img=20',
    feedback:
      'Birthday event ke liye humne inhe hire kiya tha aur unhone har ek candid moment capture किया। बच्चों की हंसी, décor shots — सब कुछ इतना vibrant tha ki pura event album amazing lag raha hai.',
  },
  {
    name: 'Deepak Sinha',
    rating: 4,
    image: 'https://i.pravatar.cc/100?img=25',
    feedback:
      'Being in real estate, mujhe chahiye tha impactful visuals for marketing. Inhone drone shots, wide angles, aur crisp editing ke through project ko ek premium look diya. Sales response improve ho gaya after using their content.',
  },
  {
    name: 'Ritika Malhotra',
    rating: 5,
    image: 'https://i.pravatar.cc/100?img=28',
    feedback:
      'Salon shoot ke liye team ne pura concept samjha aur har ek service ko beautifully dikhाया. Hair styling, facials, interiors — sab kuch professional aur elegant dikh रहा था final images mein.',
  },
  {
    name: 'Manish Rawat',
    rating: 5,
    image: 'https://i.pravatar.cc/100?img=33',
    feedback:
      'Live concert coverage was tricky but inhone bina stage disturb kiye amazing shots liye. High energy moments, crowd ke expressions — sab kuch perfectly frame किया गया tha. I use those photos in my music reels now!',
  },
  {
    name: 'Priya Desai',
    rating: 5,
    image: 'https://i.pravatar.cc/100?img=38',
    feedback:
      'Udaipur destination wedding thi aur Shubham bhai ki team ने pura 3-day event ka ek royal cinematic touch diya. हर function की vibe capture की गई — अब तक guests humse poochhte hai ki aapka photographer kaun tha!',
  },
  {
    name: 'Harshit Mehta',
    rating: 5,
    image: 'https://i.pravatar.cc/100?img=40',
    feedback:
      'Food photography ke liye jo detailing chahiye hoti hai, वो yahan perfectly mila. Steam, texture, plating sab kuch clean tha. Mere blog ke visuals itne strong ho gaye ki views double ho gaye!',
  },
]

// 🖼️ Background images for hero
const imageModules = import.meta.glob('../assets/logo/*.webp', { eager: true })
let images = Object.values(imageModules).map((mod) => mod.default)
images = images.sort(() => Math.random() - 0.5)

const Home = () => {
  return (
    <>
      {/* ✅ Hero Section */}
      <section className="relative w-full h-screen overflow-hidden font-sans">
        <Swiper
          modules={[Autoplay]}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          loop={true}
          className="absolute top-0 left-0 w-full h-full z-0"
        >
          {images.map((img, index) => (
            <SwiperSlide key={index}>
              <div className="w-full h-screen">
                <img
                  src={img}
                  alt={`slide-${index}`}
                  className="w-full h-full object-cover"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="absolute inset-0 bg-black/60 z-10" />
        <div className="relative z-20 flex flex-col justify-center items-center h-full text-white text-center px-6">
          <motion.h1
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-extrabold mb-4 leading-[1.2] bg-gradient-to-r from-pink-500 via-purple-500 to-yellow-400 bg-clip-text text-transparent"
            style={{ WebkitTextStroke: '0.2px transparent' }}
          >
            Shubham Digital Studio
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-lg md:text-2xl max-w-2xl text-white/80 mb-6"
          >
            Capturing your life’s best moments — from weddings to portraits to
            events.
          </motion.p>
          <motion.a
            href="/services"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white/20 border border-white/30 px-8 py-3 rounded-full font-medium text-white backdrop-blur-md hover:bg-white/30 transition duration-300"
          >
            Explore Our Services
          </motion.a>
        </div>
      </section>

      {/* ✅ Testimonials Section with Swiper */}
      <section className="bg-gray-50 py-16 px-4" id="testimonials">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            हमारे Clients क्या कहते हैं
          </h2>
          <p className="text-gray-500 mt-2">
            Real feedback from real clients — captured in their own words.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <Swiper
            modules={[Autoplay, Pagination]}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            loop={true}
            className="rounded-2xl"
          >
            {testimonials.map((item, index) => (
              <SwiperSlide key={index}>
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className="bg-white p-8 rounded-xl shadow-xl text-center"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="mx-auto w-16 h-16 rounded-full object-cover mb-4"
                  />
                  <StarRating count={item.rating} />
                  <p className="text-gray-700 my-4 text-base leading-relaxed italic">
                    “{item.feedback}”
                  </p>
                  <h4 className="font-semibold text-gray-900">{item.name}</h4>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </section>
    </>
  )
}

export default Home
