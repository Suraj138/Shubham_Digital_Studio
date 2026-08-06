import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSwipeable } from 'react-swipeable'

// ✅ Dynamic Image Imports
const weddingImages = import.meta.glob('../assets/portfolio/*.webp', {
  eager: true,
  import: 'default',
})
const preewedingImages = import.meta.glob('../assets/prewedding/*.webp', {
  eager: true,
  import: 'default',
})
const fashionImages = import.meta.glob('../assets/fashion/*.webp', {
  eager: true,
  import: 'default',
})
const productImages = import.meta.glob('../assets/product/*.webp', {
  eager: true,
  import: 'default',
})
const eventImages = import.meta.glob('../assets/event/*.webp', {
  eager: true,
  import: 'default',
})
const maternityBabyImages = import.meta.glob('../assets/maternityBaby/*.webp', {
  eager: true,
  import: 'default',
})

const sortImages = (imagesObj) =>
  Object.values(imagesObj).sort((a, b) =>
    a.localeCompare(b, undefined, { numeric: true })
  )

const wedding = sortImages(weddingImages)
const prewedding = sortImages(preewedingImages)
const fashion = sortImages(fashionImages)
const product = sortImages(productImages)
const event = sortImages(eventImages)
const maternityBaby = sortImages(maternityBabyImages)

const categories = [
  { id: 1, title: 'Wedding Shoot', cover: wedding[0], images: wedding },
  {
    id: 2,
    title: 'Pre-Wedding Shoot',
    cover: prewedding[0],
    images: prewedding,
  },
  { id: 3, title: 'Fashion Shoot', cover: fashion[0], images: fashion },
  { id: 4, title: 'Product Photography', cover: product[0], images: product },
  { id: 5, title: 'Event Coverage', cover: event[0], images: event },
  {
    id: 6,
    title: 'Maternity / Baby Shoot',
    cover: maternityBaby[0],
    images: maternityBaby,
  },
]

// ✅ Counter Hook with easing
function useCountUp(targetNumber, duration = 2000) {
  const [count, setCount] = useState(0)
  const frame = useRef()
  const start = useRef(null)
  const elementRef = useRef()
  const hasAnimated = useRef(false)

  const easeOutQuad = (t) => t * (2 - t)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !hasAnimated.current) {
        hasAnimated.current = true
        start.current = null

        const step = (timestamp) => {
          if (!start.current) start.current = timestamp
          const progress = timestamp - start.current
          const progressRatio = Math.min(progress / duration, 1)
          const eased = Math.floor(easeOutQuad(progressRatio) * targetNumber)
          setCount(eased)

          if (progress < duration) {
            frame.current = requestAnimationFrame(step)
          } else {
            setCount(targetNumber)
          }
        }

        frame.current = requestAnimationFrame(step)
      }
    })

    if (elementRef.current) {
      observer.observe(elementRef.current)
    }

    return () => {
      if (frame.current) cancelAnimationFrame(frame.current)
    }
  }, [targetNumber, duration])

  return [count, elementRef]
}

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [selectedImage, setSelectedImage] = useState(null)
  const [selectedImageIndex, setSelectedImageIndex] = useState(null)

  const currentImages = selectedCategory?.images || []

  const handleNext = () => {
    if (selectedImageIndex < currentImages.length - 1) {
      setSelectedImageIndex((prev) => prev + 1)
      setSelectedImage(currentImages[selectedImageIndex + 1])
    }
  }

  const handlePrev = () => {
    if (selectedImageIndex > 0) {
      setSelectedImageIndex((prev) => prev - 1)
      setSelectedImage(currentImages[selectedImageIndex - 1])
    }
  }

  const handlers = useSwipeable({
    onSwipedLeft: handleNext,
    onSwipedRight: handlePrev,
    trackMouse: true,
  })

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#eaf2ff] to-white py-16 px-4 md:px-20 relative">
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl font-bold text-center text-gray-800 mb-4"
      >
        Our Portfolio
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-center text-gray-600 mb-12 max-w-xl mx-auto"
      >
        Dive into the creative world of Shubham Digital Studio. From emotional
        wedding stories to stylish fashion shoots, each image reflects our
        passion for perfection.
      </motion.p>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-center text-gray-600 mb-12 max-w-2xl mx-auto"
      >
        Whether you're looking for timeless wedding memories, elegant product
        photos, or vibrant event coverage, our portfolio showcases the best of
        our creativity, dedication, and storytelling through the lens.
      </motion.p>

      {/* ✅ Stats Section with Icons & Gold Numbers */}
      <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        {/* Experience */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.05 }}
          className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition"
        >
          {(() => {
            const [count, ref] = useCountUp(25, 2000)
            return (
              <div ref={ref}>
                <div className="text-5xl mb-2">🎯</div>
                <h3 className="text-4xl font-extrabold text-yellow-500">
                  {count}+
                </h3>
                <p className="text-gray-700 font-semibold mt-3">
                  Years of delivering excellence in photography. Trusted by
                  countless happy clients!
                </p>
              </div>
            )
          })()}
        </motion.div>

        {/* Shoots */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.05 }}
          className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition"
        >
          {(() => {
            const [count, ref] = useCountUp(500, 2500)
            return (
              <div ref={ref}>
                <div className="text-5xl mb-2">📷</div>
                <h3 className="text-4xl font-extrabold text-yellow-500">
                  {count}+
                </h3>
                <p className="text-gray-700 font-semibold mt-3">
                  Memorable shoots completed, from weddings to fashion and
                  everything in between.
                </p>
              </div>
            )
          })()}
        </motion.div>

        {/* Awards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.05 }}
          className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition"
        >
          {(() => {
            const [count, ref] = useCountUp(20, 2200)
            return (
              <div ref={ref}>
                <div className="text-5xl mb-2">🏆</div>
                <h3 className="text-4xl font-extrabold text-yellow-500">
                  {count}+
                </h3>
                <p className="text-gray-700 font-semibold mt-3">
                  Honoured with prestigious awards for creativity, excellence,
                  and client satisfaction.
                </p>
              </div>
            )
          })()}
        </motion.div>
      </div>

      {/* ✅ Category Grid */}
      {!selectedCategory ? (
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.15 } },
          }}
        >
          {categories.map((cat) => (
            <motion.div
              key={cat.id}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              className="cursor-pointer group overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition"
              onClick={() => setSelectedCategory(cat)}
            >
              <img
                src={cat.cover}
                alt={cat.title}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="p-4 bg-white">
                <h3 className="text-xl font-semibold text-gray-800 text-center">
                  {cat.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </motion.div>
      ) : (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-6 mt-12"
          >
            <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
              {selectedCategory.title}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {selectedCategory.images.map((img, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  viewport={{ once: true }}
                  className="rounded-xl overflow-hidden shadow hover:shadow-xl transition"
                >
                  <img
                    src={img}
                    alt={`${selectedCategory.title} ${i + 1}`}
                    className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300 cursor-pointer"
                    onClick={() => {
                      setSelectedImage(img)
                      setSelectedImageIndex(i)
                    }}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="text-center mt-10">
            <button
              onClick={() => setSelectedCategory(null)}
              className="bg-gray-800 text-white px-6 py-2 rounded-full hover:bg-gray-700 transition"
            >
              ⬅ Back to Categories
            </button>
          </div>
        </>
      )}

      {/* ✅ Fullscreen Image Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <div {...handlers} className="relative max-w-full max-h-full">
              <motion.img
                key={selectedImage}
                src={selectedImage}
                alt="Preview"
                className="w-auto h-auto max-w-[90vw] max-h-[90vh] rounded-lg shadow-xl transition-transform duration-300"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                onClick={(e) => e.stopPropagation()}
              />
              {selectedImageIndex > 0 && (
                <button
                  className="absolute top-1/2 left-4 -translate-y-1/2 bg-white/30 hover:bg-white/50 text-white p-2 rounded-full"
                  onClick={(e) => {
                    e.stopPropagation()
                    handlePrev()
                  }}
                >
                  ⬅
                </button>
              )}
              {selectedImageIndex < currentImages.length - 1 && (
                <button
                  className="absolute top-1/2 right-4 -translate-y-1/2 bg-white/30 hover:bg-white/50 text-white p-2 rounded-full"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleNext()
                  }}
                >
                  ➡
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
