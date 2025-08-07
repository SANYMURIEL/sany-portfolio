// components/Home.jsx
"use client"; // <--- Ajout de la directive client

import React from "react";
import Hero from "./Hero/Hero";
import AboutComponent from "../about/AboutComponent";
import ContactComponent from "../contact/ContactComponent";
import ProjectsComponent from "../projects/ProjectsComponent";
import { useTheme } from "../../app/ThemeProvider"; // <--- Assurez-vous d'avoir le bon chemin d'import

const Home = () => {
  const { isDarkMode } = useTheme();

  return (
    <div className={`overflow-hidden ${isDarkMode ? "bg-[#0d0d1f]" : "bg-white"}`}>
      <Hero />
      <AboutComponent />
      <ProjectsComponent />
      <ContactComponent />
    </div>
  );
};

export default Home;