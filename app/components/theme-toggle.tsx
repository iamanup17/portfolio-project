"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "./theme-provider";
import { motion } from "framer-motion";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.button
      onClick={toggleTheme}
      whileHover={{ scale: 1.1, rotate: 180 }}
      whileTap={{ scale: 0.9 }}
      className="p-2 rounded-full bg-slate-200/10 hover:bg-slate-200/20 transition-colors"
      aria-label="Toggle theme"
    >
      {theme === "dark" ? <Sun size={20}  /> : <Moon size={20} />}
    </motion.button>
  );
}