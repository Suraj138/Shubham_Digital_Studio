import { Link } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [showNavbar, setShowNavbar] = useState(true)
  const lastScrollY = useRef(0)

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Contact', path: '/contact' },
  ]

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY
      setIsScrolled(currentY > 10)

      if (currentY > lastScrollY.current && currentY > 100) {
        setShowNavbar(false)
      } else {
        setShowNavbar(true)
      }

      lastScrollY.current = currentY
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      {/* Spacer */}
      <div className="h-[60px] bg-gradient-to-r from-gray-900 via-black to-purple-800"></div>

      {/* Main Navbar */}
      <motion.nav
        initial={{ y: 0, opacity: 1 }}
        animate={{ y: showNavbar ? 0 : -100, opacity: showNavbar ? 1 : 0 }}
        transition={{ duration: 0.5, ease: 'easeInOut' }}
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-gradient-to-r from-purple-800 via-black to-gray-900 shadow-lg backdrop-blur-md'
            : 'bg-gradient-to-r from-gray-900 via-black to-purple-800 bg-opacity-90 backdrop-blur-md'
        }`}
      >
        <div className="max-w-6xl mx-auto flex justify-between items-center px-4 py-3">
          <div className="text-xl font-extrabold text-white tracking-wide">
            Shubham Digital Studio
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-6">
            {navLinks.map((link, index) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.2, duration: 0.5 }}
              >
                <Link
                  to={link.path}
                  className="group relative text-white font-semibold tracking-wide transition duration-500"
                >
                  {link.name}
                  <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-white group-hover:w-full transition-all duration-500 ease-in-out"></span>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Mobile Toggle with animation */}
          <div className="md:hidden">
            <motion.button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-white"
              initial={false}
              animate={{
                rotate: menuOpen ? 180 : 0,
                scale: menuOpen ? 1.1 : 1,
              }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              {menuOpen ? <X size={28} /> : <Menu size={28} />}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Backdrop Overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 100, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden fixed top-[60px] right-0 w-[40vw] max-w-sm h-[calc(100vh-60px)] bg-gradient-to-b from-black via-gray-900 to-purple-800 z-40 flex flex-col items-start px-6 py-6 space-y-5 shadow-2xl rounded-l-2xl backdrop-blur-sm"
          >
            {navLinks.map((link, index) => (
              <motion.div
                key={link.name}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <Link
                  to={link.path}
                  onClick={() => setMenuOpen(false)}
                  className="text-white text-base font-medium hover:text-purple-300 transition duration-300"
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
