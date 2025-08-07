"use client";

import { useEffect, useMemo, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import {
  type Container,
  type ISourceOptions,
  MoveDirection,
  OutMode,
} from "@tsparticles/engine";
import { loadSlim } from "@tsparticles/slim"; // Correction: 'from' au lieu de '='

// Ce composant gère l'arrière-plan animé avec des particules et des icônes de code qui tombent.
// Il utilise des formes géométriques simples et des caractères de code pour un look professionnel et dynamique.

interface ParticlesBackgroundProps {
  isDarkMode: boolean; // Prop pour déterminer si le mode sombre est activé
}

export default function ParticlesBackground({ isDarkMode }: ParticlesBackgroundProps) {
  const [init, setInit] = useState(false);

  // Initialisation du moteur tsparticles
  useEffect(() => {
    initParticlesEngine(async (engine) => {
      // Charge le preset "slim" pour des performances optimisées
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  const particlesLoaded = async (container?: Container): Promise<void> => {
    console.log("Particles container chargé :", container);
  };

  // Définition des options des particules, optimisées pour un portfolio de développeur
  const options: ISourceOptions = useMemo(
    () => ({
      // Le fond est transparent pour laisser transparaître le fond du composant parent
      background: {
        color: { value: "transparent" },
      },
      // Désactive le mode plein écran par default pour un positionnement flexible
      fullScreen: {
        enable: false,
      },
      // Limite le taux de rafraîchissement pour une fluidité optimale
      fpsLimit: 60,
      interactivity: {
        events: {
          // Interaction au clic: "push" pour ajouter des particules
          onClick: {
            enable: true,
            mode: "push",
          },
          // Interaction au survol: "grab" pour connecter et "repulse" pour repousser les particules
          onHover: {
            enable: true,
            mode: ["grab", "repulse"],
            parallax: {
              enable: true, // Active l'effet de parallaxe
              smooth: 10, // Douceur du mouvement de parallaxe
              force: 60, // Force de l'effet de parallaxe
            },
          },
          resize: true, // Redimensionne les particules avec la fenêtre
        },
        modes: {
          // Configuration du mode "push" (clic)
          push: { quantity: 2 }, // Ajoute 2 particules au clic
          // Configuration du mode "grab" (survol)
          grab: {
            distance: 140, // Distance à laquelle les liens sont créés
            links: {
              opacity: isDarkMode ? 0.2 : 0.5, // Opacité des liens, s'adapte au thème
            },
          },
          // Configuration du mode "repulse" (survol)
          repulse: {
            distance: 100, // Distance de répulsion
            duration: 0.4, // Durée de la répulsion
          },
        },
      },
      particles: {
        // Couleurs des particules: nuances de gris/blanc et la couleur d'accentuation violette
        color: {
          value: isDarkMode ? ["#5b49d1", "#ffffff", "#aaaaaa"] : ["#5b49d1", "#4a4a4a", "#888888"],
        },
        links: {
          color: isDarkMode ? "#ffffff" : "#4a4a4a", // Couleur des liens, s'adapte au thème
          distance: 150, // Distance maximale pour les liens entre particules
          enable: true, // Active les liens
          opacity: isDarkMode ? 0.15 : 0.3, // Opacité des liens, légèrement plus subtile
          width: 1, // Largeur des liens
        },
        move: {
          enable: true,
          direction: MoveDirection.bottom, // Toutes les particules se dirigent vers le bas
          outModes: {
            default: OutMode.out, // Disparaissent en bas et réapparaissent en haut
          },
          random: true, // Ajoute un mouvement aléatoire (dérive latérale)
          speed: { min: 0.8, max: 3 }, // Vitesse de chute variable, plus rapide pour un effet "pluie de code"
          straight: false, // Mouvement non linéaire, plus naturel
        },
        number: {
          density: {
            enable: true,
            area: 800,
          },
          value: 150, // Augmente le nombre total de particules pour un effet plus dense
        },
        opacity: {
          value: { min: 0.1, max: 0.5 }, // Opacité plus faible pour un effet plus subtil
          animation: {
            enable: true,
            speed: 1,
            sync: false,
            startValue: "random",
            destroy: "none",
          },
        },
        shape: {
          type: ["circle", "square", "char"], // Inclut les cercles, carrés et caractères
          options: {
            char: {
              // Caractères de code et binaires pour un look "développeur"
              // Inclut des symboles qui ressemblent à des icônes de code ou des éléments de syntaxe
              value: ["<", ">", "{", "}", "[", "]", "(", ")", "/", ";", "=", "&", "|", "~", "0", "1", "#"],
              font: "monospace", // Police de caractères pour un look code
              style: "",
              weight: "400",
            },
          },
        },
        size: {
          value: { min: 1, max: 6 }, // Taille variable des particules, y compris les caractères, légèrement plus grandes
          animation: {
            enable: true,
            speed: 4,
            sync: false,
            startValue: "random",
            destroy: "none",
          },
        },
        // Ajout d'une rotation aux particules pour un effet plus dynamique et élégant
        rotate: {
          value: 0,
          animation: {
            enable: true,
            speed: 5, // Vitesse de rotation
            sync: false,
          },
        },
      },
      detectRetina: true,
    }),
    [isDarkMode] // Les options sont recalculées si le mode sombre change
  );

  // Affiche les particules uniquement après l'initialisation du moteur
  if (!init) return null;

  return (
    <Particles
      id="tsparticles"
      particlesLoaded={particlesLoaded}
      options={options}
      // Positionne le composant en arrière-plan, couvrant toute la zone
      className="absolute inset-0 w-full h-full z-0"
    />
  );
}
