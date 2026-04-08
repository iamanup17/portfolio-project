"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const skillCategories = [
    {
      title: "Frontend",
      skills: [
        { name: "React", level: 95, color: "from-blue-500 to-cyan-500" },
        { name: "TypeScript", level: 90, color: "from-blue-600 to-blue-400" },
        { name: "Next.js", level: 88, color: "from-gray-800 to-gray-600" },
        {
          name: "Framer Motion",
          level: 85,
          color: "from-purple-500 to-pink-500",
        },
      ],
    },
    {
      title: "Styling",
      skills: [
        { name: "Tailwind CSS", level: 92, color: "from-teal-500 to-cyan-500" },
        {
          name: "Styled Components",
          level: 88,
          color: "from-pink-500 to-rose-500",
        },
        { name: "SASS/SCSS", level: 85, color: "from-pink-600 to-purple-600" },
        {
          name: "CSS Grid/Flexbox",
          level: 95,
          color: "from-blue-500 to-purple-500",
        },
      ],
    },
    {
      title: "Tools & Others",
      skills: [
        { name: "Git", level: 90, color: "from-orange-500 to-red-500" },
        { name: "Webpack", level: 80, color: "from-blue-600 to-teal-600" },
        { name: "Figma", level: 85, color: "from-purple-500 to-indigo-500" },
        {
          name: "Performance Optimization",
          level: 88,
          color: "from-green-500 to-emerald-500",
        },
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08, // Reduced
        delayChildren: 0.05, // Reduced
      },
    },
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4, // Reduced
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div variants={itemVariants} className="text-center mb-20">
            <motion.h2
              className="text-3xl xs:text-3xl sm:text-4xl md:text-6xl font-bold mb-6 inline"
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.5 }}
            >
              Technical{" "}
              <span className="bg-gradient-to-r from-cyan-500 to-purple-500 bg-clip-text text-transparent">
                Expertise
              </span>
            </motion.h2>

            <motion.p
              className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto mt-2"
              variants={itemVariants}
            >
              A comprehensive toolkit of modern technologies and frameworks that
              I use to bring ideas to life.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.title}
                variants={itemVariants}
                whileHover={{ y: -5 }} // Reduced from -10
                className="p-8 rounded-2xl bg-white/10 dark:bg-white/5 backdrop-blur-md border border-white/20 dark:border-white/10 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <motion.h3
                  className="text-2xl font-bold mb-8 text-center"
                  whileHover={{ scale: 1.05 }}
                >
                  {category.title}
                </motion.h3>

                <div className="space-y-6">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: categoryIndex * 0.05 + skillIndex * 0.02, // Reduced delays
                        duration: 0.8, // Reduced from 1
                        ease: "easeOut",
                      }}
                      className="group"
                    >
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium group-hover:text-blue-500 transition-colors">
                          {skill.name}
                        </span>
                        <span className="text-sm text-slate-500">
                          {skill.level}%
                        </span>
                      </div>

                      <div className="relative h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{
                            delay:
                              categoryIndex * 0.1 + skillIndex * 0.05 + 0.3,
                            duration: 1,
                            ease: "easeOut",
                          }}
                          className={`h-full bg-gradient-to-r ${skill.color} rounded-full relative`}
                        >
                          <motion.div
                            animate={{ x: [0, 10, 0] }}
                            transition={{
                              duration: 2,
                              repeat: Number.POSITIVE_INFINITY,
                              ease: "easeInOut",
                            }}
                            className="absolute right-0 top-0 h-full w-4 bg-white/30 rounded-full"
                          />
                        </motion.div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Floating skill badges */}
          <motion.div
            variants={itemVariants}
            className="mt-16 flex flex-wrap justify-center gap-4"
          >
            {[
              "React",
              "TypeScript",
              "Framer Motion",
              "Tailwind",
              "Next.js",
              "Node.js",
            ].map((tech, index) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{
                  scale: 1.1,
                  rotate: [0, -5, 5, 0],
                  transition: { duration: 0.3 },
                }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="px-6 py-3 bg-gradient-to-r from-blue-500/10 to-purple-500/10 backdrop-blur-sm border border-blue-500/20 rounded-full text-blue-600 dark:text-blue-400 font-medium cursor-pointer"
              >
                {tech}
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
          duration: 20,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
        className="absolute top-1/2 -right-32 w-64 h-64 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-full blur-3xl"
      />
    </section>
  );
}
