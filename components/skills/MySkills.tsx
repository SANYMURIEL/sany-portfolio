"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  SiHtml5,
  SiJavascript,
  SiPython,
  SiCplusplus,
  SiPhp,
  SiReact,
  SiNextdotjs,
  SiNestjs,
  SiTailwindcss,
  SiFastapi,
  SiExpo,
  SiC,
  SiDotnet,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiSupabase,
  SiFirebase,
  SiGit,
  SiGithub,
  SiGitlab,
} from "react-icons/si";
import {
  FaJava,
  FaProjectDiagram,
  FaNetworkWired,
  FaCubes,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import { TbBrandCSharp } from "react-icons/tb";
import { useTheme } from "../../app/ThemeProvider";

interface Skill {
  id: number;
  name: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  category: string;
}

const skillsData: Skill[] = [
  // Sprachen & Frameworks
  { id: 1, name: "HTML & CSS", icon: SiHtml5, category: "Sprachen & Frameworks" },
  { id: 2, name: "JavaScript", icon: SiJavascript, category: "Sprachen & Frameworks" },
  { id: 3, name: "Python", icon: SiPython, category: "Sprachen & Frameworks" },
  { id: 4, name: "C++", icon: SiCplusplus, category: "Sprachen & Frameworks" },
  { id: 5, name: "Java", icon: FaJava, category: "Sprachen & Frameworks" },
  { id: 6, name: "C#", icon: TbBrandCSharp, category: "Sprachen & Frameworks" },
  { id: 7, name: "PHP", icon: SiPhp, category: "Sprachen & Frameworks" },
  { id: 8, name: "React.js", icon: SiReact, category: "Sprachen & Frameworks" },
  { id: 9, name: "Next.js", icon: SiNextdotjs, category: "Sprachen & Frameworks" },
  { id: 10, name: "NestJS", icon: SiNestjs, category: "Sprachen & Frameworks" },
  { id: 11, name: "Tailwind CSS", icon: SiTailwindcss, category: "Sprachen & Frameworks" },
  { id: 12, name: "FastAPI", icon: SiFastapi, category: "Sprachen & Frameworks" },
  { id: 13, name: "Expo", icon: SiExpo, category: "Sprachen & Frameworks" },
  { id: 14, name: "C", icon: SiC, category: "Sprachen & Frameworks" },
  { id: 15, name: "VB.NET", icon: SiDotnet, category: "Sprachen & Frameworks" },

  // Datenbanken
  { id: 16, name: "PostgreSQL", icon: SiPostgresql, category: "Datenbanken" },
  { id: 17, name: "MySQL", icon: SiMysql, category: "Datenbanken" },
  { id: 18, name: "MongoDB", icon: SiMongodb, category: "Datenbanken" },
  { id: 19, name: "Supabase", icon: SiSupabase, category: "Datenbanken" },
  { id: 20, name: "Firebase", icon: SiFirebase, category: "Datenbanken" },

  // Architektur & Tools
  { id: 21, name: "Git", icon: SiGit, category: "Architektur & Tools" },
  { id: 22, name: "GitHub", icon: SiGithub, category: "Architektur & Tools" },
  { id: 23, name: "GitLab", icon: SiGitlab, category: "Architektur & Tools" },
  { id: 24, name: "UML-Modellierung", icon: FaProjectDiagram, category: "Architektur & Tools" },
  { id: 25, name: "MERISE", icon: FaNetworkWired, category: "Architektur & Tools" },
  { id: 26, name: "Software-Architektur", icon: FaCubes, category: "Architektur & Tools" },
];

const categories = [
  "All",
  "Sprachen & Frameworks",
  "Datenbanken",
  "Architektur & Tools",
];

interface SkillCardProps {
  name: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const SkillCard: React.FC<SkillCardProps> = ({ name, icon: Icon }) => {
  const { isDarkMode } = useTheme();

  return (
    <motion.div
      className={`group relative w-28 h-28 sm:w-36 sm:h-36 p-3 rounded-xl shadow-md border flex flex-col items-center justify-center cursor-pointer text-center transition-colors duration-300 focus-within:z-10 ${
        isDarkMode
          ? "bg-[#111129] border-gray-700/80 hover:border-[#5b49d1]"
          : "bg-white border-gray-200 hover:border-[#5b49d1]"
      }`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.05, y: -4 }}
      tabIndex={0}
    >
      <motion.div
        className="text-[#5b49d1] transition-transform duration-300 group-hover:scale-110"
      >
        <Icon size={44} />
      </motion.div>

      <span
        className={`mt-2 text-xs font-semibold max-w-full truncate px-1 ${
          isDarkMode ? "text-gray-200" : "text-gray-700"
        }`}
      >
        {name}
      </span>

      <div
        className={`absolute bottom-full mb-2 hidden group-hover:block group-focus-within:block px-3 py-1 text-xs font-medium rounded-md shadow-lg transform -translate-x-1/2 left-1/2 whitespace-nowrap z-20 pointer-events-none ${
          isDarkMode ? "bg-gray-800 text-white border border-gray-700" : "bg-gray-900 text-white"
        }`}
      >
        {name}
        <div
          className={`absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-t-4 border-x-4 border-x-transparent ${
            isDarkMode ? "border-t-gray-800" : "border-t-gray-900"
          }`}
        ></div>
      </div>
    </motion.div>
  );
};

const MySkills: React.FC = () => {
  const { isDarkMode } = useTheme();
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsPerPage, setCardsPerPage] = useState(4);

  const updateCardsPerPage = () => {
    if (window.innerWidth < 640) {
      setCardsPerPage(2);
    } else if (window.innerWidth < 1024) {
      setCardsPerPage(3);
    } else {
      setCardsPerPage(4);
    }
  };

  useEffect(() => {
    updateCardsPerPage();
    window.addEventListener("resize", updateCardsPerPage);
    return () => window.removeEventListener("resize", updateCardsPerPage);
  }, []);

  const filteredSkills =
    activeCategory === "All"
      ? skillsData
      : skillsData.filter((skill) => skill.category === activeCategory);

  const totalPages = Math.max(1, Math.ceil(filteredSkills.length / cardsPerPage));

  useEffect(() => {
    if (currentIndex >= totalPages) {
      setCurrentIndex(0);
    }
  }, [currentIndex, totalPages]);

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
    <div className="w-full max-w-6xl mx-auto px-2 sm:px-4">
      <div className="text-center mb-8">
        <h2
          className={`text-3xl sm:text-4xl font-bold mb-3 ${
            isDarkMode ? "text-white" : "text-[#2D2D2D]"
          }`}
        >
          Mes <span className="text-[#5b49d1]">compétences</span>
        </h2>
        <p
          className={`max-w-xl mx-auto text-sm sm:text-base ${
            isDarkMode ? "text-gray-400" : "text-[#666666]"
          }`}
        >
          Découvrez mon savoir-faire technique à travers les différents langages, frameworks, bases de données et outils d&apos;architecture.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8">
        {categories.map((category) => (
          <motion.button
            key={category}
            onClick={() => {
              setActiveCategory(category);
              setCurrentIndex(0);
            }}
            className={`px-4 py-2 rounded-full font-semibold transition-colors duration-300 text-xs sm:text-sm ${
              activeCategory === category
                ? "bg-[#5b49d1] text-white shadow-md"
                : isDarkMode
                ? "bg-gray-800 text-gray-300 hover:text-white hover:bg-gray-700"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300 hover:text-gray-900"
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {category}
          </motion.button>
        ))}
      </div>

      <div className="flex items-center justify-between relative max-w-4xl mx-auto px-6 sm:px-12">
        {totalPages > 1 && (
          <motion.button
            onClick={prevSlide}
            className={`p-3 rounded-full transition-colors duration-300 z-10 ${
              isDarkMode
                ? "bg-gray-800 text-white hover:bg-[#5b49d1]"
                : "bg-gray-200 text-gray-800 hover:bg-[#5b49d1] hover:text-white"
            }`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Previous page"
          >
            <FaChevronLeft className="text-base sm:text-lg" />
          </motion.button>
        )}

        <div className="w-full flex-1 mx-2 sm:mx-4 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeCategory}-${currentIndex}`}
              className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 justify-items-center py-2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {displayedSkills.map((skill) => (
                <SkillCard key={skill.id} name={skill.name} icon={skill.icon} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {totalPages > 1 && (
          <motion.button
            onClick={nextSlide}
            className={`p-3 rounded-full transition-colors duration-300 z-10 ${
              isDarkMode
                ? "bg-gray-800 text-white hover:bg-[#5b49d1]"
                : "bg-gray-200 text-gray-800 hover:bg-[#5b49d1] hover:text-white"
            }`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Next page"
          >
            <FaChevronRight className="text-base sm:text-lg" />
          </motion.button>
        )}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center mt-6 gap-2">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                currentIndex === i
                  ? "bg-[#5b49d1] w-6"
                  : isDarkMode
                  ? "bg-gray-700 hover:bg-gray-600"
                  : "bg-gray-300 hover:bg-gray-400"
              }`}
              aria-label={`Go to page ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default MySkills;