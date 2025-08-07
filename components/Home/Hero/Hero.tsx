"use client";

import React, { useState, useCallback } from "react";
import Image from "next/image";
import { FiChevronDown } from "react-icons/fi";
import { FaGithub, FaEnvelope, FaPhone, FaPaperPlane } from "react-icons/fa";
import Typewriter from "typewriter-effect";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../app/ThemeProvider"; // Assurez-vous que ce chemin est correct

// Import du composant d'arrière-plan de particules
import ParticlesBackground from "./ParticlesBackground";

const variants = {
  container: {
    // Augmentation de l'offset Y initial pour un effet de "glissement vers le haut" plus prononcé (parallax à l'apparition)
    // Ajout d'une légère mise à l'échelle pour un effet de "zoom" subtil
    hidden: { opacity: 0, y: 150, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { staggerChildren: 0.2, duration: 1.2, ease: "easeOut" } }, // Durée ajustée pour une animation plus fluide
  },
  text: { hidden: { opacity: 0, x: -50 }, visible: { opacity: 1, x: 0 } },
  image: {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.8, type: "spring", stiffness: 100 } },
    hover: { scale: 1.05, transition: { duration: 0.3 } },
  },
  button: {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { delay: 0.8, duration: 0.6 } },
    hover: { scale: 1.1, transition: { duration: 0.3, yoyo: Infinity } },
  },
  socialIcon: {
    hidden: { opacity: 0, x: -20, rotate: -45 },
    visible: { x: 0, rotate: 0, opacity: 1, transition: { type: "spring", stiffness: 120 } },
  },
  socialIconHover: {
    scale: 1.2,
    rotate: [0, 15, -15, 0],
    transition: { duration: 0.5 },
  },
  tooltip: {
    hidden: { opacity: 0, y: 5 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 5 },
  },
};

const Hero = () => {
  const [hoveredIcon, setHoveredIcon] = useState(null);
  const { isDarkMode } = useTheme(); // Utilisation du hook useTheme pour le mode sombre

  const handleScrollToContact = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const tooltipContent = {
    mail: "sanymuriel17@gmail.com",
    phone: "+237 658 134 089",
  };

  // Composant Tooltip pour afficher les informations au survol des icônes
  const Tooltip = ({ content }: { content: string }) => (
    <motion.div
      className="absolute z-20 px-1.5 py-0.5 rounded-lg bg-gray-700/80 text-white text-[0.6rem] whitespace-nowrap shadow-lg -top-8 left-1/2 -translate-x-1/2"
      variants={variants.tooltip}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      {content}
      <div className="absolute left-1/2 -translate-x-1/2 -bottom-1 w-2 h-2 bg-gray-700/80 rotate-45" />
    </motion.div>
  );

  // Classe de fond pour le Hero, dépend du mode sombre
  const heroBgClass = isDarkMode
    ? "bg-[#0d0d1f] text-white"
    : "bg-gradient-to-br from-[#F0E0FF] to-[#FFFFFF] text-[#2D2D2D]";

  return (
    <>
      <div
        id="home"
        // La classe heroBgClass définit la couleur/dégradé de fond.
        // Le composant ParticlesBackground se superposera avec des particules transparentes.
        // min-h-screen assure qu'il prend toute la hauteur de la fenêtre visible.
        // relative est crucial pour le positionnement absolu de ParticlesBackground.
        className={`relative min-h-screen flex flex-col items-center justify-center ${heroBgClass} overflow-hidden pt-[12vh] md:p-8`}
      >
        {/* ParticlesBackground couvre maintenant toute la section Hero */}
        <ParticlesBackground isDarkMode={isDarkMode} />

        <motion.div
          className="relative z-10 flex flex-col md:flex-row items-center justify-center w-full max-w-4xl gap-8 md:gap-16 mt-8"
          variants={variants.container}
          initial="hidden"
          animate="visible"
        >
          {/* Contenu textuel du Hero */}
          <div className="flex-1 text-center md:text-left">
            <motion.h2 variants={variants.text} className={`text-4xl sm:text-6xl font-medium ${isDarkMode ? "text-white" : "text-[#2D2D2D]"}`}>
              Hi! I'm <span className="font-bold text-[#5b49d1]">SANY Muriel</span>
            </motion.h2>
            <motion.div className="text-[#5b49d1] font-bold text-lg mt-2">
              <Typewriter options={{ strings: ["Designer", "Developer", "UX/UI Expert"], autoStart: true, loop: true }} />
            </motion.div>
            <motion.p variants={variants.text} className={`mt-3 text-lg sm:text-xl font-light max-w-lg ${isDarkMode ? "text-white" : "text-[#666666]"}`}>
              I am a passionate and creative developer, specializing in the creation of digital solutions that combine aesthetics with functionality. My approach is centered on problem-solving and designing intuitive user interfaces.
            </motion.p>

            {/* Bouton de contact et icônes sociales */}
            <div className="mt-8 flex flex-col items-center md:items-start md:flex-row md:space-x-8">
              <motion.div
                className="w-40 md:w-auto"
                variants={variants.button}
                initial="hidden"
                animate="visible"
                whileHover="hover"
              >
                <motion.a
                  href="#contact"
                  onClick={handleScrollToContact}
                  className="relative inline-flex items-center justify-center w-full px-8 py-3 text-sm font-medium text-[#5b49d1] rounded-full transition-colors duration-300 group overflow-hidden border border-[#5b49d1] hover:text-white group-active:translate-y-0.5 group-active:shadow-inner"
                >
                  <span className="absolute inset-0 w-full h-full bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
                  <span className="absolute inset-0 w-full h-full bg-[#5b49d1] opacity-0 -translate-x-full group-hover:translate-x-0 group-hover:opacity-100 transition-transform duration-300 ease-in-out" />
                  <span className="relative flex items-center space-x-2 z-10 transition-colors duration-300 group-hover:text-white">
                    <FaPaperPlane className="w-5 h-5" />
                    <span>Contact Me</span>
                  </span>
                </motion.a>
              </motion.div>
              <div className="flex flex-row space-x-6 mt-4 md:mt-0 items-center justify-center md:justify-start">
                {/* Icône GitHub */}
                <motion.div
                  variants={variants.socialIcon}
                  initial="hidden"
                  animate="visible"
                  whileHover="socialIconHover"
                  className={`relative p-2 rounded-full border ${isDarkMode ? "border-gray-600/50" : "border-gray-300"} ${isDarkMode ? "bg-gray-700/50" : "hover:bg-gray-200"} transition-colors cursor-pointer`}
                >
                  <a href="https://github.com/SANYMURIEL" target="_blank" rel="noopener noreferrer">
                    <FaGithub className={`h-5 w-5 ${isDarkMode ? "text-[#5b49d1]" : "text-[#5b49d1]"}`} />
                  </a>
                </motion.div>

                {/* Icône Mail */}
                <motion.div
                  variants={variants.socialIcon}
                  initial="hidden"
                  animate="visible"
                  whileHover="socialIconHover"
                  className={`relative p-2 rounded-full border ${isDarkMode ? "border-gray-600/50" : "border-gray-300"} ${isDarkMode ? "bg-gray-700/50" : "hover:bg-gray-200"} transition-colors cursor-pointer`}
                  onMouseEnter={() => setHoveredIcon('mail')}
                  onMouseLeave={() => setHoveredIcon(null)}
                >
                  <FaEnvelope className={`h-5 w-5 ${isDarkMode ? "text-[#5b49d1]" : "text-[#5b49d1]"}`} />
                  <AnimatePresence>
                    {hoveredIcon === 'mail' && <Tooltip content={tooltipContent.mail} />}
                  </AnimatePresence>
                </motion.div>

                {/* Icône Téléphone */}
                <motion.div
                  variants={variants.socialIcon}
                  initial="hidden"
                  animate="visible"
                  whileHover="socialIconHover"
                  className={`relative p-2 rounded-full border ${isDarkMode ? "border-gray-600/50" : "border-gray-300"} ${isDarkMode ? "bg-gray-700/50" : "hover:bg-gray-200"} transition-colors cursor-pointer`}
                  onMouseEnter={() => setHoveredIcon('phone')}
                  onMouseLeave={() => setHoveredIcon(null)}
                >
                  <FaPhone className={`h-5 w-5 ${isDarkMode ? "text-[#5b49d1]" : "text-[#5b49d1]"}`} />
                  <AnimatePresence>
                    {hoveredIcon === 'phone' && <Tooltip content={tooltipContent.phone} />}
                  </AnimatePresence>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Image du Hero avec bordure SVG animée */}
          <div className="flex-shrink-0 mt-8 md:mt-0 relative w-[260px] h-[260px] flex items-center justify-center">
            <motion.div
              variants={variants.image}
              initial="hidden"
              animate="visible"
              whileHover="hover"
              className="relative w-[220px] h-[220px] z-10"
            >
              <Image
                src="/images/moi-violet2.png"
                alt="heroimage"
                width={220}
                height={220}
                className="rounded-full object-cover w-full h-full"
              />
            </motion.div>
            <motion.svg
              width="260"
              height="260"
              viewBox="0 0 260 260"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="absolute inset-0 z-0"
              initial={{ rotate: 0 }}
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            >
              <motion.circle
                cx="130"
                cy="130"
                r="120"
                stroke="#5b49d1"
                strokeWidth="4"
                strokeLinecap="round"
                initial={{ strokeDasharray: "24 18 0 0" }}
                animate={{ strokeDasharray: ["40 20", "15 45", "60 10", "40 20"] }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut",
                }}
              />
            </motion.svg>
          </div>
        </motion.div>

        {/* Animation de défilement vers le bas */}
        <motion.div
          className="absolute bottom-10 cursor-pointer hidden md:block"
          onClick={() => window.scrollTo({ top: window.innerHeight, behavior: "smooth" })}
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: [0, 10, 0], opacity: 1 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <FiChevronDown className="h-10 w-10 text-[#5b49d1]" />
        </motion.div>
      </div>
    </>
  );
};

export default Hero;
