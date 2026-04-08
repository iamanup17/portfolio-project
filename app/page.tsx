"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, AnimatePresence } from "framer-motion";
import { ThemeProvider } from "./components/theme-provider";
import { Header } from "./components/header";
import { Hero } from "./components/hero";
import { About } from "./components/about";
import { Projects } from "./components/projects";
import { Skills } from "./components/skills";
import { Timeline } from "./components/timeline";
import { Extracurriculars } from "./components/extracurriculars";
import { Contact } from "./components/contact";
import { BackgroundEffects } from "./components/background-effects";
import { ScrollProgress } from "./components/scroll-progress";
import { Footer } from "./components/footer";

export default function Portfolio() {
  const [isLoading, setIsLoading] = useState(true);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <ThemeProvider>
      <AnimatePresence mode="wait">
        {isLoading ? (
          <LoadingScreen key="loading" />
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="relative"
          >
            <BackgroundEffects />
            {/* <ScrollProgress /> */}
            <Header />
            <main>
              <Hero />
              <About />
              <Projects />
              <Skills />
              <Timeline />
              <Extracurriculars />
              <Contact />
              <Footer />
            </main>
          </motion.div>
        )}
      </AnimatePresence>
    </ThemeProvider>
  );
}

function LoadingScreen() {
  return (
    <motion.div
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.2, ease: "easeInOut" }}
      className="fixed inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center z-50"
    >
      <div className="text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.4, ease: "backOut" }}
          className="w-20 h-20 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-8"
        />
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.4 }}
          className="text-4xl font-bold text-white mb-4"
        >
          Loading Experience
        </motion.h1>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ delay: 1, duration: 0.5 }}
          className="h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full max-w-xs mx-auto"
        />
      </div>
    </motion.div>
  );
}
