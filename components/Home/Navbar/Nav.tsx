"use client";

import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaLaptopCode,
  FaHome,
  FaUser,
  FaCodeBranch,
  FaEnvelope,
  FaSun,
  FaMoon,
} from "react-icons/fa";
import { BiDownload } from "react-icons/bi";
import { IoCloseSharp, IoMenuSharp } from "react-icons/io5";
import { GiSkills } from "react-icons/gi";
import { useTheme } from "../../../app/ThemeProvider";

const navLinks = [
  { id: 1, url: "#home", label: "Home", icon: FaHome },
  { id: 2, url: "#about", label: "About", icon: FaUser },

  { id: 4, url: "#projects", label: "Projects", icon: FaCodeBranch },
  { id: 5, url: "#contact", label: "Contact", icon: FaEnvelope },
];

const mobileMenuVariants = {
  hidden: { x: "100%" },
  visible: { x: "0", transition: { staggerChildren: 0.1 } },
  exit: { x: "100%", transition: { duration: 0.3 } },
};

const linkVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const Nav = () => {
  const { isDarkMode, toggleTheme } = useTheme();
  const [isNavScrolled, setIsNavScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("Home");

  useEffect(() => {
    const handleScroll = () => {
      setIsNavScrolled(window.scrollY >= 90);

      const sections = navLinks.map((link) =>
        document.querySelector(link.url)
      );

      for (const section of sections) {
        if (section) {
          const rect = section.getBoundingClientRect();
          if (
            rect.top <= window.innerHeight / 2 &&
            rect.bottom >= window.innerHeight / 2
          ) {
            setActiveLink(section.id.charAt(0).toUpperCase() + section.id.slice(1));
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = useCallback(() => setIsMenuOpen((prev) => !prev), []);

  const DesktopNavLinks = () => (
    <div className="hidden lg:flex items-center space-x-10">
      {navLinks.map((link) => (
        <Link
          key={link.id}
          href={link.url}
          onClick={() => setActiveLink(link.label)}
          className={`relative flex items-center space-x-2 font-medium transition-colors group ${
            isDarkMode ? "text-white" : "text-[#4a4a4a]"
          } ${activeLink === link.label ? "text-[#5b49d1]" : ""} hover:text-[#5b49d1]`}
        >
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
            <link.icon
              className={`w-5 h-5 transition-colors ${
                isDarkMode ? "text-white" : "text-[#4a4a4a]"
              } ${activeLink === link.label ? "text-[#5b49d1]" : ""} group-hover:text-[#5b49d1]`}
            />
          </motion.div>
          <span>{link.label}</span>
          {(activeLink === link.label) && (
            <motion.div
              className="absolute -bottom-2 h-0.5 bg-[#5b49d1] rounded-full w-full"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              exit={{ scaleX: 0 }}
              transition={{ duration: 0.3 }}
            />
          )}
        </Link>
      ))}
    </div>
  );

  const MobileMenu = () => (
    <AnimatePresence>
      {isMenuOpen && (
        <motion.div
          variants={mobileMenuVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className={`lg:hidden fixed inset-0 flex flex-col items-center pt-20 px-10 z-[9999] ${isDarkMode ? "bg-[#0f142ed9]" : "bg-[#fbfbffac] backdrop-blur-sm"}`}
        >
          <button
            onClick={toggleMenu}
            className={`absolute top-8 right-8 ${isDarkMode ? "text-white" : "text-[#4a4a4a]"}`}
            aria-label="Close menu"
          >
            <IoCloseSharp className="w-10 h-10 cursor-pointer" />
          </button>
          <motion.div
            className="flex flex-col items-center space-y-8 w-full"
            variants={mobileMenuVariants}
          >
            {navLinks.map((link) => (
              <motion.div key={link.id} variants={linkVariants}>
                <Link
                  href={link.url}
                  onClick={() => {
                    toggleMenu();
                    setActiveLink(link.label);
                  }}
                  className={`flex items-center space-x-4 text-3xl font-bold transition-colors relative ${
                    isDarkMode ? "text-white" : "text-[#4a4a4a]"
                  } hover:text-[#5b49d1] ${
                    activeLink === link.label ? "text-[#5b49d1]" : ""
                  }`}
                >
                  <link.icon className="w-7 h-7" />
                  <span>{link.label}</span>
                  {(activeLink === link.label) && (
                    <motion.div
                      className="absolute -bottom-1 h-0.5 bg-[#5b49d1] rounded-full w-full"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      exit={{ scaleX: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <div
      className={`transition-all duration-200 h-[12vh] z-[10000] fixed top-0 left-0 w-full ${
        isNavScrolled
          ? isDarkMode ? "bg-[#0f142ed9] shadow-md" : "bg-[#fbfbffac] backdrop-blur-sm shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="flex items-center h-full justify-between w-[90%] mx-auto">
        <div className="flex items-center space-x-2 sm:space-x-4">
          <div className="w-10 h-10 bg-[#5b49d1] rounded-full flex items-center justify-center">
            <FaLaptopCode className="w-5 h-5 text-white" />
          </div>
          <div className="hidden sm:flex items-center space-x-1">
            <h1 className={`text-xl md:text-2xl font-bold ${isDarkMode ? "text-white" : "text-[#2D2D2D]"}`}>
              Muriel
            </h1>
            <span className="hidden md:inline-block text-xl md:text-2xl font-bold text-[#5b49d1]">Portfolio</span>
          </div>
          <div className="sm:hidden flex items-center space-x-1">
            <h1 className={`text-2xl font-bold ${isDarkMode ? "text-white" : "text-[#2D2D2D]"}`}>M</h1>
            <div className="w-2 h-2 bg-[#5b49d1] rounded-full" />
          </div>
        </div>

        <DesktopNavLinks />

        <div className="flex items-center space-x-4">
          <a
            href="/cv.pdf"
            download="cv.pdf"
            className="relative inline-flex items-center justify-center px-8 py-3 text-sm font-medium text-[#5b49d1] rounded-full transition-colors duration-300 group overflow-hidden border border-[#5b49d1] hover:text-white group-active:translate-y-0.5 group-active:shadow-inner"
          >
            <span className="absolute inset-0 w-full h-full bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
            <span className="absolute inset-0 w-full h-full bg-[#5b49d1] opacity-0 -translate-x-full group-hover:translate-x-0 group-hover:opacity-100 transition-transform duration-300 ease-in-out" />
            <span className="relative flex items-center space-x-2 z-10 transition-colors duration-300 group-hover:text-white">
              <BiDownload className="w-5 h-5" />
              <span>Download CV</span>
            </span>
          </a>

          <button onClick={toggleTheme} className="text-white">
            <motion.div
              key={isDarkMode ? "dark" : "light"}
              initial={{ scale: 0.8, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.3 }}
              className={`p-2 rounded-full ${isDarkMode ? "bg-gray-700" : "bg-gray-200"} ${isDarkMode ? "text-white" : "text-[#4a4a4a]"}`}
            >
              {isDarkMode ? <FaMoon size={24} /> : <FaSun size={24} />}
            </motion.div>
          </button>

          <button
            onClick={toggleMenu}
            className={`${isDarkMode ? "text-white" : "text-[#4a4a4a]"} lg:hidden`}
            aria-label="Open menu"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={isMenuOpen ? "close" : "menu"}
                initial={{ opacity: 0, rotate: 0 }}
                animate={{ opacity: 1, rotate: isMenuOpen ? 180 : 0 }}
                exit={{ opacity: 0, rotate: isMenuOpen ? 0 : 180 }}
                transition={{ duration: 0.3 }}
              >
                {isMenuOpen ? (
                  <IoCloseSharp className="w-8 h-8" />
                ) : (
                  <IoMenuSharp className="w-8 h-8" />
                )}
              </motion.div>
            </AnimatePresence>
          </button>
        </div>
      </div>
      <MobileMenu />
    </div>
  );
};

export default Nav;