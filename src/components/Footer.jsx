import React from 'react'
import { motion } from 'framer-motion'
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaWhatsapp,
  FaEnvelope,
} from 'react-icons/fa'

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="bg-gradient-to-r from-[#0f2027] via-[#203a43] to-[#2c5364] text-white pt-12 pb-6"
    >
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-3 tracking-wide">
          Shubham Digital Studio
        </h2>
        <p className="text-gray-300 mb-6 text-sm sm:text-base">
          Capturing memories with creativity, emotion, and professionalism ✨
        </p>

        {/* Social Links */}
        <div className="flex justify-center space-x-6 text-xl sm:text-2xl mb-6">
          <a href="#" className="hover:text-blue-400 transition duration-300">
            <FaFacebookF />
          </a>
          <a href="#" className="hover:text-pink-500 transition duration-300">
            <FaInstagram />
          </a>
          <a href="#" className="hover:text-blue-300 transition duration-300">
            <FaLinkedinIn />
          </a>
          <a href="#" className="hover:text-red-500 transition duration-300">
            <FaYoutube />
          </a>
          <a
            href="https://wa.me/917050840846" // Replace with correct WhatsApp number
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-green-400 transition duration-300"
          >
            <FaWhatsapp />
          </a>
          <a
            href="mailto:shubhamstudio@example.com" // Replace with your email
            className="hover:text-yellow-400 transition duration-300"
          >
            <FaEnvelope />
          </a>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-white/20 mb-6"></div>

        {/* Footer Bottom */}
        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-gray-400">
          <p>
            &copy; {new Date().getFullYear()}{' '}
            <span className="font-medium text-white">Shubham Digit Studio</span>
            . All rights reserved.
          </p>
          <p>
            Designed by{' '}
            <a
              href="https://portfolioweb-suraj138s-projects.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white font-medium hover:underline hover:text-purple-400 transition"
            >
              SURAJ
            </a>
          </p>
        </div>
      </div>
    </motion.footer>
  )
}

export default Footer
