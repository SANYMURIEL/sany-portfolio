"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaUser,
} from "react-icons/fa";
import { useTheme } from "../../app/ThemeProvider";

const contactData = {
  email: "sanymuriel17@gmail.com",
  phone: "+237 658 134 089",
  location: "Douala, Littoral Region, Cameroon",
};

// Variantes pour l'animation d'apparition de l'ensemble de la section
const sectionVariants = {
  hidden: { opacity: 0, y: 100, scale: 0.95, rotateX: 5, transformPerspective: 1000 }, // Commence plus bas, légèrement incliné et plus petit
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotateX: 0, // Revient à la position normale
    transition: {
      duration: 1.2, // Durée de l'animation d'entrée
      ease: "easeOut",
      when: "beforeChildren", // Anime le conteneur avant ses enfants
      staggerChildren: 0.1, // Délai entre les animations des enfants
    },
  },
};

// Variantes pour l'animation d'apparition des éléments individuels
const itemVariants = {
  hidden: { y: 30, opacity: 0 }, // Commence légèrement plus bas et invisible
  visible: { y: 0, opacity: 1, transition: { duration: 0.7, ease: "easeOut" } }, // Glisse vers le haut et devient visible
};

const ContactComponent = () => {
  const { isDarkMode } = useTheme();

  // Couleurs pour les "nœuds" lumineux de l'arrière-plan
  const nodeColor1 = isDarkMode ? "#5b49d1" : "#8a2be2"; // Violet principal
  const nodeColor2 = isDarkMode ? "#3a2d80" : "#d1c4e9"; // Nuance de violet/lavande
  const nodeColor3 = isDarkMode ? "#1f1f3a" : "#e0e0e0"; // Couleur de fond plus foncée/claire pour le troisième nœud

  return (
    <>
      {/* Styles pour la scrollbar du textarea, adaptés au thème */}
      <style jsx>{`
        textarea::-webkit-scrollbar {
          width: 8px;
        }

        textarea::-webkit-scrollbar-track {
          background: ${isDarkMode ? '#1f1f3a' : '#E5E7EB'};
          border-radius: 10px;
        }

        textarea::-webkit-scrollbar-thumb {
          background-color: #5b49d1;
          border-radius: 10px;
          border: 2px solid ${isDarkMode ? '#1f1f3a' : '#E5E7EB'};
        }

        textarea:hover::-webkit-scrollbar-thumb {
          background-color: #6a5acd;
        }
      `}</style>
      <section
        id="contact"
        // La couleur de fond est maintenant gérée par les éléments d'arrière-plan
        className={`relative py-16 px-4 sm:px-6 lg:px-8 overflow-hidden ${
          isDarkMode ? "bg-[#0d0d1f] text-white" : "bg-white text-[#2D2D2D]"
        }`}
      >
        {/* Arrière-plan amélioré : grille animée et nœuds lumineux */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          {/* Effet de grille/circuit board subtil */}
          <motion.div
            className={`absolute inset-0 opacity-10`}
            style={{
              backgroundSize: '40px 40px',
              backgroundImage: `linear-gradient(to right, ${isDarkMode ? '#1a1a3a' : '#e0e0e0'} 1px, transparent 1px), linear-gradient(to bottom, ${isDarkMode ? '#1a1a3a' : '#e0e0e0'} 1px, transparent 1px)`,
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.1 }}
            transition={{ duration: 2, ease: "easeOut" }}
          />

          {/* Nœud lumineux 1 */}
          <motion.div
            className="absolute w-[350px] h-[350px] rounded-full mix-blend-screen filter blur-3xl opacity-40"
            style={{ backgroundColor: nodeColor1, left: "10%", top: "15%" }}
            animate={{
              x: ["10%", "20%", "10%"],
              y: ["15%", "25%", "15%"],
              scale: [1, 1.1, 1],
              opacity: [0.4, 0.5, 0.4],
            }}
            transition={{
              duration: 30,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
          />

          {/* Nœud lumineux 2 */}
          <motion.div
            className="absolute w-[450px] h-[450px] rounded-full mix-blend-screen filter blur-3xl opacity-35"
            style={{ backgroundColor: nodeColor2, right: "5%", bottom: "20%" }}
            animate={{
              x: ["5%", "-5%", "5%"],
              y: ["20%", "30%", "20%"],
              scale: [1, 1.05, 1],
              opacity: [0.35, 0.45, 0.35],
            }}
            transition={{
              duration: 35,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
          />

          {/* Nœud lumineux 3 (plus petit et subtil) */}
          <motion.div
            className="absolute w-[250px] h-[250px] rounded-full mix-blend-screen filter blur-3xl opacity-30"
            style={{ backgroundColor: nodeColor3, left: "30%", bottom: "10%" }}
            animate={{
              x: ["30%", "40%", "30%"],
              y: ["10%", "0%", "10%"],
              scale: [1, 1.15, 1],
              opacity: [0.3, 0.4, 0.3],
            }}
            transition={{
              duration: 28,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
          />

          {/* Dégradé radial subtil pour lier les couleurs et créer une ambiance */}
          <div
            className="absolute inset-0"
            style={{
              background: isDarkMode
                ? "radial-gradient(circle at 50% 50%, rgba(13, 13, 31, 0.8) 0%, rgba(13, 13, 31, 0) 70%)"
                : "radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0) 70%)",
            }}
          />
        </div>

        {/* Contenu principal de la section Contact, avec un z-index élevé */}
        <motion.div
          className="max-w-4xl mx-auto relative z-10" // Ajout de relative z-10 pour superposer le contenu
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          <motion.div className="text-center mb-12" variants={itemVariants}>
            <h2 className={`text-4xl font-bold mb-4 ${isDarkMode ? "text-white" : "text-[#2D2D2D]"}`}>
              Get <span className="text-[#5b49d1]">In Touch</span>
            </h2>
            <p className={`${isDarkMode ? "text-gray-400" : "text-[#666666]"} max-w-xl mx-auto`}>
              Have a project in mind or want to collaborate? Feel free to reach out. I'm always open to discussing new opportunities.
            </p>
          </motion.div>

          <div className="flex flex-col md:flex-row gap-8 md:gap-16">
            {/* Contact Information (Left side) */}
            <motion.div
              className="md:w-1/2"
              variants={itemVariants}
            >
              <h3 className={`text-2xl font-semibold mb-6 ${isDarkMode ? "text-white" : "text-[#2D2D2D]"}`}>Contact Information</h3>
              <div className="space-y-6">
                <motion.div className="flex items-start space-x-4" variants={itemVariants}>
                  <FaEnvelope className="text-[#5b49d1] text-2xl mt-1" />
                  <div>
                    <p className={`font-semibold text-lg ${isDarkMode ? "text-white" : "text-[#2D2D2D]"}`}>Email</p>
                    <a href={`mailto:${contactData.email}`} className={`hover:text-[#5b49d1] transition-colors ${isDarkMode ? "text-gray-400" : "text-[#666666]"}`}>
                      {contactData.email}
                    </a>
                  </div>
                </motion.div>

                <motion.div className="flex items-start space-x-4" variants={itemVariants}>
                  <FaPhoneAlt className="text-[#5b49d1] text-2xl mt-1" />
                  <div>
                    <p className={`font-semibold text-lg ${isDarkMode ? "text-white" : "text-[#2D2D2D]"}`}>Phone</p>
                    <a href={`tel:${contactData.phone}`} className={`hover:text-[#5b49d1] transition-colors ${isDarkMode ? "text-gray-400" : "text-[#666666]"}`}>
                      {contactData.phone}
                    </a>
                  </div>
                </motion.div>

                <motion.div className="flex items-start space-x-4" variants={itemVariants}>
                  <FaMapMarkerAlt className="text-[#5b49d1] text-2xl mt-1" />
                  <div>
                    <p className={`font-semibold text-lg ${isDarkMode ? "text-white" : "text-[#2D2D2D]"}`}>Location</p>
                    <p className={`${isDarkMode ? "text-gray-400" : "text-[#666666]"}`}>{contactData.location}</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Send a Message Form (Right side) */}
            <motion.div
              className={`md:w-1/2 p-4 rounded-xl shadow-lg border ${
                isDarkMode ? "bg-[#111129] border-gray-700" : "bg-gray-100 border-gray-300"
              }`}
              variants={itemVariants}
            >
              <h3 className={`text-2xl font-semibold mb-6 ${isDarkMode ? "text-white" : "text-[#2D2D2D]"}`}>Send a Message</h3>
              <form className="space-y-4">
                <motion.div variants={itemVariants} className="relative">
                  <FaUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500" />
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Your Name"
                    className={`w-full pl-12 pr-4 py-2 rounded-lg border-2 focus:outline-none focus:ring-2 focus:ring-[#5b49d1] transition-all duration-300 text-sm ${
                      isDarkMode ? "bg-gray-800 text-white border-gray-700 placeholder-gray-500" : "bg-white text-gray-800 border-gray-300 placeholder-gray-400"
                    }`}
                  />
                </motion.div>

                <motion.div variants={itemVariants} className="relative">
                  <FaEnvelope className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500" />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="your.email@example.com"
                    className={`w-full pl-12 pr-4 py-2 rounded-lg border-2 focus:outline-none focus:ring-2 focus:ring-[#5b49d1] transition-all duration-300 text-sm ${
                      isDarkMode ? "bg-gray-800 text-white border-gray-700 placeholder-gray-500" : "bg-white text-gray-800 border-gray-300 placeholder-gray-400"
                    }`}
                  />
                </motion.div>

                <motion.div variants={itemVariants}>
                  <label htmlFor="message" className={`block text-sm font-medium mb-2 ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}>
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    placeholder="Hello, I'd like to talk about..."
                    className={`w-full px-4 py-2 rounded-lg border-2 focus:outline-none focus:ring-2 focus:ring-[#5b49d1] transition-all duration-300 text-sm ${
                      isDarkMode ? "bg-gray-800 text-white border-gray-700 placeholder-gray-500" : "bg-white text-gray-800 border-gray-300 placeholder-gray-400"
                    }`}
                  ></textarea>
                </motion.div>

                <motion.button
                  type="submit"
                  className="w-full py-2 bg-[#5b49d1] text-white font-bold rounded-lg shadow-md hover:bg-[#6a5acd] transition-colors duration-300 flex items-center justify-center space-x-2 text-sm"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span>Send Message</span>
                  <FaPaperPlane />
                </motion.button>
              </form>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </>
  );
};

export default ContactComponent;
