"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaChevronLeft, FaChevronRight, FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import Image from "next/image";
import { useTheme } from "../../app/ThemeProvider";

const projectsData = [
  {
    title: "SaaS Landing Page",
    description: "A beautiful landing page app using React and Tailwind.",
    technologies: ["React", "TailwindCSS", "Supabase"],
    imageUrl: "/images/stylconnect.png",
    githubUrl: "#",
    liveUrl: "#",
  },
  {
    title: "Orbit Analytics Dashboard",
    description: "Interactive analytics dashboard with data visualization and filtering capabilities.",
    technologies: ["TypeScript", "D3.js", "Next.js"],
    imageUrl: "/images/t.jpg",
    githubUrl: "#",
    liveUrl: "#",
  },
  {
    title: "E-commerce Platform",
    description: "Full-featured e-commerce platform with user authentication and payment processing.",
    technologies: ["React", "Node.js", "Stripe"],
    imageUrl: "/images/v.jpg",
    githubUrl: "#",
    liveUrl: "#",
  },
  {
    title: "Portfolio Website",
    description: "A personal portfolio to showcase projects and skills.",
    technologies: ["Next.js", "TailwindCSS"],
    imageUrl: "/images/project4.png",
    githubUrl: "#",
    liveUrl: "#",
  },
  {
    title: "Chat Application",
    description: "Real-time chat application with user authentication and group chats.",
    technologies: ["React", "Firebase"],
    imageUrl: "/images/project5.png",
    githubUrl: "#",
    liveUrl: "#",
  },
];

// Variantes d'animation pour un fondu avec une légère translation
const sectionVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
      when: "beforeChildren",
      staggerChildren: 0.2, // Délai entre l'apparition des enfants
    },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const ProjectsComponent = () => {
  const { isDarkMode } = useTheme();
  const [startIndex, setStartIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [projectsPerPage, setProjectsPerPage] = useState(1);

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
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const totalPages = Math.ceil(projectsData.length / projectsPerPage);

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
    (startIndex * projectsPerPage) + projectsPerPage
  );

  return (
    <motion.section
      id="projects"
      className={`py-12 px-4 sm:px-6 lg:px-8 ${
        isDarkMode ? "bg-[#0d0d1f] text-white" : "bg-white text-[#2D2D2D]"
      }`}
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.1 }} // `once: false` pour la répétition de l'animation
    >
      <motion.div className="max-w-6xl mx-auto flex flex-col items-center" variants={childVariants}>
        <motion.div className="text-center mb-8" variants={childVariants}>
          <h2 className={`text-3xl font-bold mb-2 ${isDarkMode ? "text-white" : "text-[#2D2D2D]"}`}>
            Featured <span className="text-[#5b49d1]">Projects</span>
          </h2>
          <p className={`max-w-xl mx-auto text-sm mb-4 ${isDarkMode ? "text-gray-400" : "text-[#666666]"}`}>
            Here are some of my recent projects. Each project was carefully crafted with attention to detail, performance, and user experience.
          </p>
        </motion.div>

        <motion.div
          className="relative w-full mt-4 md:mt-0"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          variants={childVariants}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={startIndex}
              className={`grid gap-6 mx-auto ${
                projectsPerPage === 1 ? 'grid-cols-1' :
                projectsPerPage === 2 ? 'md:grid-cols-2' :
                'md:grid-cols-2 lg:grid-cols-3'
              }`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.5 }}
            >
              {currentProjects.map((project, index) => (
                <motion.div
                  key={index}
                  className={`rounded-xl shadow-lg border overflow-hidden ${
                    isDarkMode ? "bg-[#111129] border-gray-700" : "bg-gray-100 border-gray-300"
                  }`}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="relative w-full h-40 md:h-48">
                    <Image
                      src={project.imageUrl}
                      alt={project.title}
                      layout="fill"
                      objectFit="cover"
                      className="rounded-t-xl"
                    />
                  </div>
                  <div className="p-4">
                    <div className="flex flex-wrap gap-2 mb-2">
                      {project.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                            isDarkMode ? "bg-[#1f1f3a] text-[#5b49d1]" : "bg-[#F0E0FF] text-[#5b49d1]"
                          }`}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <h3 className={`text-lg font-semibold mb-1 ${isDarkMode ? "text-white" : "text-[#2D2D2D]"}`}>{project.title}</h3>
                    <p className={`text-sm mb-3 line-clamp-2 ${isDarkMode ? "text-gray-400" : "text-[#666666]"}`}>{project.description}</p>
                    <div className="flex items-center space-x-4">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center transition-colors ${
                          isDarkMode ? "text-gray-400 hover:text-[#5b49d1]" : "text-gray-600 hover:text-[#5b49d1]"
                        }`}
                      >
                        <FaGithub size={20} />
                      </a>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex items-center transition-colors ${
                          isDarkMode ? "text-gray-400 hover:text-[#5b49d1]" : "text-gray-600 hover:text-[#5b49d1]"
                        }`}
                      >
                        <FaExternalLinkAlt size={20} />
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
                className={`absolute -left-10 top-1/2 -translate-y-1/2 p-3 rounded-full transition-colors duration-300 z-10 hidden lg:block ${
                  isDarkMode ? "bg-[#1f1f3a]/50 text-white hover:bg-[#1f1f3a]" : "bg-gray-200/70 text-gray-800 hover:bg-gray-300"
                }`}
              >
                <FaChevronLeft />
              </motion.button>
              <motion.button
                onClick={nextSlide}
                className={`absolute -right-10 top-1/2 -translate-y-1/2 p-3 rounded-full transition-colors duration-300 z-10 hidden lg:block ${
                  isDarkMode ? "bg-[#1f1f3a]/50 text-white hover:bg-[#1f1f3a]" : "bg-gray-200/70 text-gray-800 hover:bg-gray-300"
                }`}
              >
                <FaChevronRight />
              </motion.button>
              <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 flex justify-between px-4 lg:hidden">
                <motion.button
                  onClick={prevSlide}
                  className={`p-3 rounded-full transition-colors duration-300 z-10 ${
                    isDarkMode ? "bg-[#1f1f3a]/50 text-white hover:bg-[#1f1f3a]" : "bg-gray-200/70 text-gray-800 hover:bg-gray-300"
                  }`}
                >
                  <FaChevronLeft />
                </motion.button>
                <motion.button
                  onClick={nextSlide}
                  className={`p-3 rounded-full transition-colors duration-300 z-10 ${
                    isDarkMode ? "bg-[#1f1f3a]/50 text-white hover:bg-[#1f1f3a]" : "bg-gray-200/70 text-gray-800 hover:bg-gray-300"
                  }`}
                >
                  <FaChevronRight />
                </motion.button>
              </div>
            </>
          )}
        </motion.div>

        {totalPages > 1 && (
          <motion.div className="flex justify-center mt-8" variants={childVariants}>
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setStartIndex(i)}
                className={`w-3 h-3 rounded-full mx-1 transition-colors duration-300 ${
                  startIndex === i ? 'bg-[#5b49d1]' : isDarkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </motion.div>
        )}

        <motion.div className="text-center mt-12" variants={childVariants}>
          <a href="#" target="_blank" rel="noopener noreferrer">
            <motion.button
              className="px-6 py-3 bg-[#5b49d1] text-white font-bold rounded-lg shadow-md hover:bg-[#6a5acd] transition-colors flex items-center justify-center space-x-2 mx-auto"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>Check My Github</span>
              <FaGithub />
            </motion.button>
          </a>
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

export default ProjectsComponent;