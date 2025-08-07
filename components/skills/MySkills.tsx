"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaReact,
  FaJs,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaDatabase,
  FaGitAlt,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import { TbBrandNextjs, TbBrandTailwind } from "react-icons/tb";
import { useTheme } from "../../app/ThemeProvider";

// J'ai ajouté un id unique pour chaque compétence pour une meilleure gestion des clés
const skillsData = [
  { id: 1, name: "HTML & CSS", icon: FaHtml5, category: "Frontend" },
  { id: 2, name: "JavaScript", icon: FaJs, category: "Frontend" },
  { id: 3, name: "React.js", icon: FaReact, category: "Frontend" },
  { id: 4, name: "Next.js", icon: TbBrandNextjs, category: "Frontend" },
  { id: 5, name: "Node.js", icon: FaNodeJs, category: "Backend" },
  { id: 6, name: "Express", icon: FaNodeJs, category: "Backend" },
  { id: 7, name: "MySQL", icon: FaDatabase, category: "Backend" },
  { id: 8, name: "MongoDB", icon: FaDatabase, category: "Backend" },
  { id: 9, name: "Tailwind CSS", icon: TbBrandTailwind, category: "Outils" },
  { id: 10, name: "Git", icon: FaGitAlt, category: "Outils" },
  { id: 11, name: "Webpack", icon: FaReact, category: "Outils" },
  { id: 12, name: "TypeScript", icon: FaJs, category: "Frontend" },
];

const categories = ["All", "Frontend", "Backend", "Outils"];

const SkillCard = ({ name, icon: Icon }) => {
  const { isDarkMode } = useTheme();

  return (
    <motion.div
      className={`group relative w-28 h-28 sm:w-36 sm:h-36 p-2 rounded-lg shadow-md border flex items-center justify-center cursor-pointer text-center focus-within:z-10 ${
        isDarkMode
          ? "bg-gray-800 border-gray-700"
          : "bg-white border-gray-300"
      }`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
      tabIndex="0"
    >
      <motion.div
        className="text-[#5b49d1]"
        initial={{ rotate: 0 }}
        whileHover={{ rotate: 360, transition: { duration: 0.5 } }}
      >
        <Icon size={56} />
      </motion.div>

      <div
        className={`absolute bottom-full mb-2 hidden group-hover:block group-focus-within:block px-3 py-1 text-xs rounded-md shadow-lg transform -translate-x-1/2 left-1/2 whitespace-nowrap ${
          isDarkMode
            ? "bg-gray-700 text-white"
            : "bg-gray-200 text-gray-800"
        }`}
      >
        {name}
        <div
          className={`absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-t-4 border-x-4 border-x-transparent ${
            isDarkMode ? "border-t-gray-700" : "border-t-gray-200"
          }`}
        ></div>
      </div>
    </motion.div>
  );
};

const MySkills = () => {
  const { isDarkMode } = useTheme();
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerPage, setCardsPerPage] = useState(4);

  // Fonction pour mettre à jour le nombre de cartes par page en fonction de la taille de l'écran
  const updateCardsPerPage = () => {
    if (window.innerWidth < 640) { // On utilise 640px (sm) pour la cohérence Tailwind
      setCardsPerPage(2);
    } else if (window.innerWidth < 1024) { // Entre sm et lg, on peut mettre 3 cartes
        setCardsPerPage(3);
    } else {
      setCardsPerPage(4);
    }
  };

  useEffect(() => {
    updateCardsPerPage();
    window.addEventListener("resize", updateCardsPerPage);

    return () => window.removeEventListener("resize", updateCardsPerPage);
  }, []); // L'array de dépendances vide assure que l'effet ne s'exécute qu'une seule fois après le montage

  const filteredSkills =
    activeCategory === "All"
      ? skillsData
      : skillsData.filter((skill) => skill.category === activeCategory);

  const totalPages = Math.ceil(filteredSkills.length / cardsPerPage);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % totalPages);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + totalPages) % totalPages);
  };

  const displayedSkills = filteredSkills.slice(
    currentIndex * cardsPerPage,
    (currentIndex + 1) * cardsPerPage
  );

  return (
    <div className="w-full max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <h2
          className={`text-3xl sm:text-4xl font-bold mb-4 ${
            isDarkMode ? "text-white" : "text-[#2D2D2D]"
          }`}
        >
          My <span className="text-[#5b49d1]">skills</span>
        </h2>
        <p
          className={`mb-8 max-w-xl mx-auto h-6 ${
            isDarkMode ? "text-gray-400" : "text-[#666666]"
          }`}
        >
          Explore my technical skills across different development areas.
        </p>
      </div>

      <div className="flex items-center justify-center relative max-w-full lg:max-w-4xl mx-auto">
        <motion.button
          onClick={prevSlide}
          className={`p-2 rounded-full transition-colors duration-300 absolute left-0 z-10 ${
            filteredSkills.length <= cardsPerPage ? "invisible" : "visible"
          } ${
            isDarkMode ? "hover:bg-gray-700" : "hover:bg-gray-200"
          }`}
          disabled={filteredSkills.length <= cardsPerPage || totalPages <= 1}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <FaChevronLeft className="text-[#5b49d1] text-xl" />
        </motion.button>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            className="grid grid-cols-2 lg:grid-cols-4 gap-8 w-full justify-items-center" // Ajustement des grilles et des gaps
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {displayedSkills.map((skill) => (
              <SkillCard key={skill.id} {...skill} />
            ))}
          </motion.div>
        </AnimatePresence>

        <motion.button
          onClick={nextSlide}
          className={`p-2 rounded-full transition-colors duration-300 absolute right-0 z-10 ${
            filteredSkills.length <= cardsPerPage ? "invisible" : "visible"
          } ${
            isDarkMode ? "hover:bg-gray-700" : "hover:bg-gray-200"
          }`}
          disabled={filteredSkills.length <= cardsPerPage || totalPages <= 1}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <FaChevronRight className="text-[#5b49d1] text-xl" />
        </motion.button>
      </div>

      <div className="flex flex-wrap justify-center space-x-2 sm:space-x-4 mt-8">
        {categories.map((category) => (
          <motion.button
            key={category}
            onClick={() => {
              setActiveCategory(category);
              setCurrentIndex(0);
            }}
            className={`px-3 py-1 sm:px-4 sm:py-2 rounded-full font-semibold transition-colors duration-300 mb-2 text-xs sm:text-sm
              ${
                activeCategory === category
                  ? "bg-[#5b49d1] text-white"
                  : isDarkMode
                  ? "bg-gray-700 text-gray-300 hover:text-white hover:bg-gray-600"
                  : "bg-gray-200 text-gray-600 hover:bg-gray-300 hover:text-gray-800"
              }`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            {category}
          </motion.button>
        ))}
      </div>
    </div>
  );
};

export default MySkills;