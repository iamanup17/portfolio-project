"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useTheme } from "./theme-provider";
import {
  Sun,
  Moon,
  Menu,
  X,
  Volume2,
  VolumeX,
  Play,
  Pause,
  RotateCcw,
} from "lucide-react";
import { useState, useRef, useEffect } from "react";

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const { scrollY } = useScroll();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [audioState, setAudioState] = useState<"idle" | "playing" | "paused">(
    "idle"
  );
  const [showAudioControls, setShowAudioControls] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Audio source - replace with your actual audio file path
  const audioSrc = "/test2.mp3";

  // Handle audio play
  const playAudio = () => {
    if (audioRef.current) {
      audioRef.current
        .play()
        .then(() => setAudioState("playing"))
        .catch((error) => {
          console.error("Audio playback failed:", error);
        });
    }
  };

  // Handle audio pause
  const pauseAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      setAudioState("paused");
    }
  };

  // Handle audio reset
  const resetAudio = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      if (audioState === "playing") {
        audioRef.current.play();
      }
    }
  };

  // Toggle between play/pause
  const toggleAudio = () => {
    if (audioState === "playing") {
      pauseAudio();
    } else {
      playAudio();
    }
  };

  // Handle audio end
  const handleAudioEnd = () => {
    setAudioState("idle");
  };

  // Initialize audio event listeners
  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.addEventListener("ended", handleAudioEnd);
      audio.addEventListener("pause", () => setAudioState("paused"));
      audio.addEventListener("play", () => setAudioState("playing"));
    }

    return () => {
      if (audio) {
        audio.removeEventListener("ended", handleAudioEnd);
        audio.removeEventListener("pause", () => setAudioState("paused"));
        audio.removeEventListener("play", () => setAudioState("playing"));
      }
    };
  }, []);

  // Clean up audio on component unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const headerBackground = useTransform(
    scrollY,
    [0, 100],
    [
      theme === "dark" ? "rgba(15, 23, 42, 0)" : "rgba(248, 250, 252, 0)",
      theme === "dark" ? "rgba(15, 23, 42, 0.8)" : "rgba(248, 250, 252, 0.8)",
    ]
  );

  const headerBlur = useTransform(
    scrollY,
    [0, 100],
    ["blur(0px)", "blur(10px)"]
  );

  const navItems = [
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Timeline", href: "#timeline" },
    { name: "Contact", href: "#contact" },
  ];

  // const scrollToSection = (sectionId: string) => {
  //   const element = document.getElementById(sectionId);
  //   if (element) {
  //     element.scrollIntoView({
  //       behavior: "smooth",
  //       block: "start",
  //     });
  //   }
  //   setIsMenuOpen(false);
  // };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      // Close mobile menu first
      setIsMenuOpen(false);

      // Small delay to allow menu to close before scrolling
      setTimeout(() => {
        element.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 300);
    }
  };

  return (
    <motion.header
      style={{ backgroundColor: headerBackground }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b border-slate-200/10"
    >
      {/* Hidden audio element */}
      <audio ref={audioRef} preload="metadata" onEnded={handleAudioEnd}>
        <source src={audioSrc} type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>

      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* ... (keep your existing logo code) */}

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <a
              href="#"
              className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              {`</>`}
            </a>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <motion.a
                key={item.name}
                onClick={() => scrollToSection(item.href.slice(1))}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative font-medium text-lg hover:text-blue-500 transition-colors group cursor-pointer"
              >
                {item.name}
                <motion.div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 group-hover:w-full transition-all duration-300" />
              </motion.a>
            ))}{" "}
          </nav>

          <div className="flex items-center space-x-4">
            {/* Audio Controls */}
            <div className="relative">
              <motion.button
                onClick={() => setShowAudioControls(!showAudioControls)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 rounded-full bg-slate-200/10 hover:bg-slate-200/20 transition-colors"
                aria-label={
                  audioState === "playing" ? "Audio playing" : "Audio controls"
                }
              >
                {audioState === "playing" ? (
                  <Volume2 size={20} />
                ) : (
                  <VolumeX size={20} />
                )}
              </motion.button>

              {/* Expanded Audio Controls */}
              {showAudioControls && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute right-0 top-12 bg-slate-200/10 backdrop-blur-md p-2 rounded-lg shadow-lg flex space-x-2"
                >
                  <motion.button
                    onClick={toggleAudio}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2 rounded-full bg-slate-200/10 hover:bg-slate-200/20 transition-colors"
                    aria-label={audioState === "playing" ? "Pause" : "Play"}
                  >
                    {audioState === "playing" ? (
                      <Pause size={16} />
                    ) : (
                      <Play size={16} />
                    )}
                  </motion.button>
                  <motion.button
                    onClick={resetAudio}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="p-2 rounded-full bg-slate-200/10 hover:bg-slate-200/20 transition-colors"
                    aria-label="Reset audio"
                  >
                    <RotateCcw size={16} />
                  </motion.button>
                </motion.div>
              )}
            </div>

            {/* Theme Toggle Button */}
            <motion.button
              onClick={toggleTheme}
              whileHover={{ scale: 1.1, rotate: 180 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 rounded-full bg-slate-200/10 hover:bg-slate-200/20 transition-colors"
            >
              {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
            </motion.button>

            {/* Mobile Menu Button */}
            <motion.button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="md:hidden p-2 rounded-full bg-slate-200/10 hover:bg-slate-200/20 transition-colors"
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </motion.button>
          </div>
        </div>

        <motion.nav
          initial={false}
          animate={{
            height: isMenuOpen ? "auto" : 0,
            opacity: isMenuOpen ? 1 : 0,
            pointerEvents: isMenuOpen ? "auto" : "none",
          }}
          transition={{ duration: 0.3 }}
          className="md:hidden overflow-hidden"
        >
          <div className="py-4 space-y-4">
            {navItems.map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{
                  opacity: isMenuOpen ? 1 : 0,
                  x: isMenuOpen ? 0 : -20,
                }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <button
                  onClick={() => scrollToSection(item.href.slice(1))}
                  className="w-full text-left text-lg font-medium hover:text-blue-500 transition-colors cursor-pointer py-2"
                >
                  {item.name}
                  <div className="w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 group-hover:w-full transition-all duration-300" />
                </button>
              </motion.div>
            ))}
          </div>
        </motion.nav>
      </div>
    </motion.header>
  );
}
