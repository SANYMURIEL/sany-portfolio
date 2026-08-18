"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaGraduationCap,
  FaFileAlt,
  FaUniversity,
  FaCertificate,
  FaBook,
  FaUser,
  FaPhone,
  FaEnvelope,
  FaGlobeAmericas,
  FaCode,
} from "react-icons/fa";
import { useTheme } from "../../app/ThemeProvider";
import MySkills from '../../components/skills/MySkills';

interface EducationItem {
  year: string;
  degree: string;
  school: string;
}

interface AboutMeContent {
  name: string;
  phone: string;
  email: string;
  languages: string;
  profile: string;
  skills: string;
  interests: string;
}

interface TabContent {
  title: string;
  content: (EducationItem)[];
}

interface AboutData {
  aboutMe: AboutMeContent;
  education: TabContent;
}

const aboutData: AboutData = {
  aboutMe: {
    name: "Sany Muriel",
    phone: "+237 658 134 089",
    email: "sanymuriel17@gmail.com",
    languages: "French, English",
    profile: "I am a dynamic and motivated Software Engineering student. I have good skills, I am also proficient in Git/GitHub, and I demonstrate strong teamwork abilities. My goal is to create robust software solutions, while continuously developing my technical and interpersonal skills.",
    skills: "Sprachen & Frameworks: HTML&CSS, JavaScript, Python, C++, Java, C#, PHP, React.js, Next.js, NestJS, Tailwind CSS, FastAPI, Expo, C, VB.NET; Datenbanken: PostgreSQL, MySQL, MongoDB, Supabase, Firebase; Architektur & Tools: Git, GitHub, GitLab, UML-Modellierung, MERISE, Software-Architektur",
    interests: "Reading, Basketball, Dance, New Technologies",
  },
  education: {
    title: "My Education",
    content: [
      {
        year: "2025",
        degree: "Bachelor in Software Engineering",
        school: "UNIVERSITY INSTITUTE OF THE COAST",
      },
      {
        year: "2024",
        degree: "Higher Technician's Certificate",
        school: "UNIVERSITY INSTITUTE OF THE COAST",
      },
      {
        year: "2022",
        degree: "Baccalauréat",
        school: "LYCÉE BILINGUE DE BONABÉRIE",
      },
    ],
  },
};

const newSectionVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
      when: "beforeChildren",
      staggerChildren: 0.15,
    },
  },
};

const newChildVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const AboutComponent = () => {
  const { isDarkMode } = useTheme();
  const [activeTab, setActiveTab] = useState<"skills" | "resume" | "education">("skills");

  const handleTabClick = (tab: "skills" | "resume" | "education") => {
    setActiveTab(tab);
  };

  const tabs = ["skills", "resume", "education"] as const;

  return (
    <motion.div
      id="about"
      className={`py-16 px-4 sm:px-6 lg:px-8`}
      variants={newSectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      animate={{
        backgroundColor: isDarkMode ? "#0d0d1f" : "#ffffff",
        color: isDarkMode ? "#ffffff" : "#2D2D2D",
        transition: { duration: 0.5 }
      }}
    >
      <motion.div
        className="flex flex-col items-center w-full max-w-full mx-auto"
      >
        <motion.div
          className="flex justify-center space-x-8 mb-8"
          variants={newChildVariants}
        >
          {tabs.map((tab) => (
            <motion.button
              key={tab}
              onClick={() => handleTabClick(tab)}
              className={`flex items-center space-x-2 pb-2 font-medium text-lg relative transition-colors duration-300
                ${
                  activeTab === tab
                    ? "text-[#5b49d1]"
                    : isDarkMode
                    ? "text-gray-400 hover:text-white"
                    : "text-gray-500 hover:text-gray-800"
                }`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {tab === "skills" && <FaCode className="text-xl" />}
              {tab === "resume" && <FaFileAlt className="text-xl" />}
              {tab === "education" && <FaGraduationCap className="text-xl" />}
              <span>{tab === "skills" ? "Skills" : tab === "resume" ? "Resume" : "Education"}</span>
              {activeTab === tab && (
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#5b49d1]"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />
              )}
            </motion.button>
          ))}
        </motion.div>

        <motion.div
          className="w-full mt-6"
          variants={newChildVariants}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            >
              {activeTab === "skills" ? (
                <MySkills />
              ) : activeTab === "education" ? (
                <>
                  <h2 className={`text-2xl font-bold text-center mb-4 ${isDarkMode ? "text-white" : "text-[#2D2D2D]"}`}>{aboutData.education.title}</h2>
                  <div className="relative max-w-4xl mx-auto">
                    <div className={`absolute h-full w-0.5 left-1/2 -translate-x-1/2 top-0 ${isDarkMode ? "bg-gray-700" : "bg-gray-300"}`} />
                    {aboutData.education.content.map((item, index) => (
                      <motion.div
                        key={index}
                        className={`relative pb-6 grid grid-cols-2 gap-4 items-center ${index % 2 !== 0 ? 'text-left' : 'text-right'}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: index * 0.2 }}
                      >
                        <div className={`${index % 2 !== 0 ? 'col-start-2' : 'col-start-1'}`}>
                          <div className={`p-3 rounded-lg shadow-xl border transition-all duration-300 ${isDarkMode ? "bg-gray-800 border-gray-700" : "bg-gray-100 border-gray-200"}`}>
                            <h3 className={`text-sm font-semibold text-[#5b49d1]`}>{item.degree}</h3>
                            <p className={`text-xs mt-1 ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}>{item.school}</p>
                            <p className={`text-xs mt-2 ${isDarkMode ? "text-gray-500" : "text-gray-500"}`}>{item.year}</p>
                          </div>
                        </div>
                        <div className={`absolute left-1/2 -translate-x-1/2 top-0 h-3 w-3 rounded-full bg-[#5b49d1] border-2 flex items-center justify-center z-10 ${isDarkMode ? "border-gray-700" : "border-gray-300"}`}>
                          {index === 0 && <FaUniversity size={10} className="text-white" />}
                          {index === 1 && <FaCertificate size={10} className="text-white" />}
                          {index === 2 && <FaBook size={10} className="text-white" />}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center">
                  <h2 className={`text-3xl font-bold mb-2 ${isDarkMode ? "text-white" : "text-[#2D2D2D]"}`}>About me</h2>
                  <p className={`mb-8 max-w-lg text-center ${isDarkMode ? "text-gray-400" : "text-[#666666]"}`}>
                    {aboutData.aboutMe.profile}
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 gap-x-12 max-w-2xl text-left mx-auto">
                    <div className="flex flex-col space-y-4">
                      <div className="flex items-center space-x-2">
                        <FaUser className="text-[#5b49d1]" />
                        <span className="text-[#5b49d1]">Name:</span>
                        <span className={isDarkMode ? "text-white" : "text-[#2D2D2D]"}>{aboutData.aboutMe.name}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <FaPhone className="text-[#5b49d1]" />
                        <span className="text-[#5b49d1]">Phone:</span>
                        <span className={isDarkMode ? "text-white" : "text-[#2D2D2D]"}>{aboutData.aboutMe.phone}</span>
                      </div>
                    </div>
                    <div className="flex flex-col space-y-4">
                      <div className="flex items-center space-x-2">
                        <FaEnvelope className="text-[#5b49d1]" />
                        <span className="text-[#5b49d1]">Email:</span>
                        <span className={isDarkMode ? "text-white" : "text-[#2D2D2D]"}>{aboutData.aboutMe.email}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <FaGlobeAmericas className="text-[#5b49d1]" />
                        <span className="text-[#5b49d1]">Languages:</span>
                        <span className={isDarkMode ? "text-white" : "text-[#2D2D2D]"}>{aboutData.aboutMe.languages}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default AboutComponent;