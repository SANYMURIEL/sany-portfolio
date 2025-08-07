"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { FaChevronUp } from 'react-icons/fa';
import { useTheme } from '../../../app/ThemeProvider';

const Footer = () => {
  const { isDarkMode } = useTheme();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer 
      className={`w-full py-4 text-center ${
        isDarkMode ? "bg-[#111129] text-gray-400" : "bg-gray-200 text-gray-700"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Footer text, centered */}
        <div className="text-sm">
          <p className="mb-1 sm:mb-0">
            Sany Muriel - Personal Portfolio Website
          </p>
        </div>

        {/* Scroll-to-top button, positioned on the right */}
        <motion.button
          onClick={scrollToTop}
          className={`absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full shadow-lg border text-[#5b49d1] transition-colors duration-300 ${
            isDarkMode 
              ? "bg-gray-800 border-gray-700 hover:bg-gray-700" 
              : "bg-gray-300 border-gray-400 hover:bg-gray-400"
          }`}
          whileHover={{ scale: 1.1, y: -5 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Scroll to top"
        >
          <FaChevronUp size={18} />
        </motion.button>
      </div>
    </footer>
  );
};

export default Footer;