"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronLeft, FaChevronRight, FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import Image from "next/image";
import { useTheme } from "../../app/ThemeProvider";

interface Project {
  title: string;
  description: string;
  technologies: string[];
  imageUrl: string;
  githubUrl: string;
  liveUrl: string;
}

const projectsData: Project[] = [
  {
    title: "Common Factor",
    description: "Plateforme web collaborative et moderne développée pour la gestion de solutions d'entreprise et l'affacturage.",
    technologies: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
    imageUrl: "/images/commonsite.png",
    githubUrl: "https://common-factor.vercel.app/",
    liveUrl: "https://common-factor.vercel.app/",
  },
  {
    title: "Praesentia",
    description: "Application intuitive de gestion et suivi de présence en temps réel pour l'émargement et la gestion d'effectifs.",
    technologies: ["Next.js", "React", "Tailwind CSS", "TypeScript", "Node.js"],
    imageUrl: "/images/praesentia.png",
    githubUrl: "https://praesentia-three.vercel.app/",
    liveUrl: "https://praesentia-three.vercel.app/",
  },
  {
    title: "StylConnect",
    description: "Plateforme de recrutement et d'interconnexion professionnelle liant candidats et recruteurs en toute simplicité.",
    technologies: ["Next.js", "React", "Tailwind CSS", "TypeScript", "MongoDB"],
    imageUrl: "/images/stylconnect.png",
    githubUrl: "https://stylconnect.vercel.app/",
    liveUrl: "https://stylconnect.vercel.app/",
  },
];

const sectionVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
      when: "beforeChildren",
      staggerChildren: 0.2,
    },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const ProjectsComponent: React.FC = () => {
  const { isDarkMode } = useTheme();
  const [startIndex, setStartIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [projectsPerPage, setProjectsPerPage] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setProjectsPerPage(1);
      } else if (window.innerWidth < 1024) {
        setProjectsPerPage(2);
      } else {
        setProjectsPerPage(3);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const totalPages = Math.max(1, Math.ceil(projectsData.length / projectsPerPage));

  useEffect(() => {
    if (startIndex >= totalPages) {
      setStartIndex(0);
    }
  }, [startIndex, totalPages]);

  useEffect(() => {
    let timer: NodeJS.Timeout | null = null;
    if (!isHovered && totalPages > 1) {
      timer = setInterval(() => {
        setStartIndex((prevIndex) => (prevIndex + 1) % totalPages);
      }, 5000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isHovered, totalPages]);

  const nextSlide = () => {
    setStartIndex((prevIndex) => (prevIndex + 1) % totalPages);
  };

  const prevSlide = () => {
    setStartIndex((prevIndex) => (prevIndex - 1 + totalPages) % totalPages);
  };

  const currentProjects = projectsData.slice(
    startIndex * projectsPerPage,
    startIndex * projectsPerPage + projectsPerPage
  );

  return (
    <motion.section
      id="projects"
      className={`py-16 px-4 sm:px-6 lg:px-8 transition-colors duration-500 ${
        isDarkMode ? "bg-[#0d0d1f] text-white" : "bg-white text-[#2D2D2D]"
      }`}
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      <motion.div className="max-w-6xl mx-auto flex flex-col items-center" variants={childVariants}>
        <motion.div className="text-center mb-10" variants={childVariants}>
          <h2 className={`text-3xl sm:text-4xl font-bold mb-3 ${isDarkMode ? "text-white" : "text-[#2D2D2D]"}`}>
            Mes <span className="text-[#5b49d1]">Projets</span>
          </h2>
          <p className={`max-w-xl mx-auto text-sm sm:text-base ${isDarkMode ? "text-gray-400" : "text-[#666666]"}`}>
            Découvrez mes projets récents. Chaque application a été conçue avec soin pour allier performance, design moderne et meilleure expérience utilisateur.
          </p>
        </motion.div>

        <motion.div
          className="relative w-full"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          variants={childVariants}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={startIndex}
              className={`grid gap-8 mx-auto ${
                projectsPerPage === 1
                  ? "grid-cols-1"
                  : projectsPerPage === 2
                  ? "grid-cols-1 md:grid-cols-2"
                  : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
              }`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
            >
              {currentProjects.map((project, index) => (
                <motion.div
                  key={index}
                  className={`flex flex-col rounded-2xl shadow-lg border overflow-hidden transition-all duration-300 ${
                    isDarkMode
                      ? "bg-[#111129] border-gray-700/80 hover:border-[#5b49d1]"
                      : "bg-gray-50 border-gray-200 hover:border-[#5b49d1]"
                  }`}
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="relative w-full h-48 sm:h-52 overflow-hidden bg-gray-900 group">
                    <Image
                      src={project.imageUrl}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 bg-[#5b49d1] text-white rounded-full hover:bg-[#6a5acd] transition-colors shadow-lg"
                        title="Visiter le site"
                      >
                        <FaExternalLinkAlt size={18} />
                      </a>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col flex-grow justify-between">
                    <div>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {project.technologies.map((tech, techIndex) => (
                          <span
                            key={techIndex}
                            className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                              isDarkMode
                                ? "bg-[#1f1f3a] text-[#a594f9]"
                                : "bg-[#F0E0FF] text-[#5b49d1]"
                            }`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <h3 className={`text-xl font-bold mb-2 ${isDarkMode ? "text-white" : "text-[#2D2D2D]"}`}>
                        {project.title}
                      </h3>

                      <p className={`text-sm mb-4 line-clamp-3 leading-relaxed ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}>
                        {project.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-gray-700/30 flex items-center justify-between">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-2 text-sm font-semibold text-[#5b49d1] hover:text-[#7663e6] transition-colors"
                      >
                        <span>Visiter le site</span>
                        <FaExternalLinkAlt size={14} />
                      </a>

                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`p-2 rounded-full transition-colors ${
                          isDarkMode
                            ? "text-gray-400 hover:text-[#5b49d1] hover:bg-gray-800"
                            : "text-gray-600 hover:text-[#5b49d1] hover:bg-gray-200"
                        }`}
                        aria-label="Lien direct du projet"
                      >
                        <FaExternalLinkAlt size={18} />
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {totalPages > 1 && (
            <>
              <motion.button
                onClick={prevSlide}
                className={`absolute -left-12 top-1/2 -translate-y-1/2 p-3 rounded-full transition-colors duration-300 z-10 hidden lg:block ${
                  isDarkMode
                    ? "bg-[#1f1f3a]/80 text-white hover:bg-[#5b49d1]"
                    : "bg-gray-200 text-gray-800 hover:bg-[#5b49d1] hover:text-white"
                }`}
                aria-label="Projets précédents"
              >
                <FaChevronLeft size={18} />
              </motion.button>

              <motion.button
                onClick={nextSlide}
                className={`absolute -right-12 top-1/2 -translate-y-1/2 p-3 rounded-full transition-colors duration-300 z-10 hidden lg:block ${
                  isDarkMode
                    ? "bg-[#1f1f3a]/80 text-white hover:bg-[#5b49d1]"
                    : "bg-gray-200 text-gray-800 hover:bg-[#5b49d1] hover:text-white"
                }`}
                aria-label="Projets suivants"
              >
                <FaChevronRight size={18} />
              </motion.button>
            </>
          )}
        </motion.div>

        {totalPages > 1 && (
          <motion.div className="flex justify-center mt-8 gap-2" variants={childVariants}>
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setStartIndex(i)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  startIndex === i
                    ? "bg-[#5b49d1] w-6"
                    : isDarkMode
                    ? "bg-gray-700 hover:bg-gray-600"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Aller à la page ${i + 1}`}
              />
            ))}
          </motion.div>
        )}

        <motion.div className="text-center mt-12" variants={childVariants}>
          <a
            href="https://github.com/SANYMURIEL"
            target="_blank"
            rel="noopener noreferrer"
          >
            <motion.button
              className="px-6 py-3 bg-[#5b49d1] text-white font-bold rounded-xl shadow-lg hover:bg-[#6a5acd] transition-colors flex items-center justify-center space-x-2 mx-auto"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>Voir mon GitHub</span>
              <FaGithub size={20} />
            </motion.button>
          </a>
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

export default ProjectsComponent;