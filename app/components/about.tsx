"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Code, Palette, Zap, Heart } from "lucide-react";

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05, // Reduced
        delayChildren: 0.02, // Reduced
      },
    },
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4, // Reduced from 0.5
        ease: "easeOut",
      },
    },
  };

  const values = [
    {
      icon: Code,
      title: "Clean Code",
      description:
        "Writing maintainable, scalable code that stands the test of time",
    },
    {
      icon: Palette,
      title: "Design First",
      description:
        "Every pixel matters. Design drives development, not the other way around",
    },
    {
      icon: Zap,
      title: "Performance",
      description:
        "Optimized experiences that load fast and feel smooth on every device",
    },
    {
      icon: Heart,
      title: "User Focused",
      description:
        "Building with empathy, creating interfaces that users love to interact with",
    },
  ];

  return (
    <section id="about" className="py-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid lg:grid-cols-2 gap-16 items-center"
        >
          <div className="space-y-8">
            <motion.div variants={itemVariants}>
              <motion.h2
                className="text-5xl md:text-6xl font-bold leading-tight"
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 30 }}
                transition={{ duration: 0.5 }}
              >
                Passionate about
                <span className="block bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                  Digital Craft
                </span>
              </motion.h2>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-6">
              <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                I'm a front-end developer who believes that great user
                experiences are born from the perfect marriage of beautiful
                design and flawless functionality. Every line of code I write is
                crafted with intention, every animation serves a purpose.
              </p>
              <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                With over 3 years of experience in React and modern web
                technologies, I specialize in creating interfaces that don't
                just work—they delight, inspire, and leave lasting impressions.
              </p>
            </motion.div>

            <motion.div variants={itemVariants}>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  // Create a temporary anchor element
                  const link = document.createElement("a");
                  link.href = "/Resume-June-2025.pdf"; // Make sure this path matches your resume file location
                  link.download = "Anup_Resume.pdf"; // Customize the downloaded filename
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                }}
                className="px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full font-medium shadow-lg hover:shadow-xl transition-shadow"
              >
                Download Resume
              </motion.button>
            </motion.div>
          </div>

          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.2 }}
                whileHover={{
                  y: -5, // Reduced from -10
                  scale: 1.02, // Reduced from 1.05
                }}
                className="p-6 rounded-2xl bg-white/10 dark:bg-white/5 backdrop-blur-md border border-white/20 dark:border-white/10 shadow-lg hover:shadow-xl hover:bg-white/20 dark:hover:bg-white/10 transition-all duration-300 group cursor-pointer relative overflow-hidden"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mb-4 group-hover:shadow-lg transition-shadow"
                >
                  <value.icon size={24} className="text-white" />
                </motion.div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-blue-500 transition-colors">
                  {value.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Background decoration */}
      <motion.div
        animate={{
          rotate: 360,
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 30,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
        className="absolute -top-32 -right-32 w-64 h-64 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-full blur-3xl"
      />
    </section>
  );
}
