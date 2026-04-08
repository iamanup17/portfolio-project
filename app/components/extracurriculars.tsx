"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Music,
  Camera,
  Gamepad2,
  Mountain,
  Book,
  Trophy,
  Coffee,
  ExternalLink,
} from "lucide-react";

export function Extracurriculars() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const activities = [
    {
      icon: Music,
      title: "Aspiring Guitarist",
      description:
        // "Creating electronic music and beats in my spare time. Love experimenting with synthesizers and digital audio workstations.",
        "Music is a way to express creativity, and playing the guitar hasbeen my personal outlet. While I consider myself an averageguitarist, I continually work on improving my skills.",
      emoji: "🎵",
      color: "from-purple-500 to-pink-500",
      url: "https://www.youtube.com/channel/UCwU5KzDcMlDsl89TDoEikkQ",
      action: "Youtube channel",
    },
    // {

    {
      icon: Trophy,
      title: "Cricket Enthusiast",
      description:
        "I have a deep passion for cricket, excelling as a top-orderbatsman. Over the years, I have honed my skills both on the fieldand in strategy, focusing on consistent performance and team contribution.",
      emoji: "🏏",
      color: "from-orange-500 to-red-500",
      url: "https://cricheroes.in/player-profile/15048802/Anup-Manwatkar",
      action: "Career stats",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      className="py-8 relative overflow-hidden"
    >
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
              Beyond{" "}
              <span className="bg-gradient-to-r from-cyan-500 to-purple-500 bg-clip-text text-transparent">
                Code
              </span>
            </motion.h2>

            <motion.p
              className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto mt-2"
              variants={itemVariants}
            >
              When I'm not crafting digital experiences, you'll find me
              exploring creative pursuits that fuel my passion and inspire my
              work.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {activities.map((activity, index) => (
              <motion.div
                key={activity.title}
                variants={itemVariants}
                whileHover={{
                  y: -5,
                  scale: 1.02,
                  transition: { duration: 0.2 },
                }}
                whileTap={{ scale: 0.95 }}
                className="group relative p-8 rounded-2xl bg-white/10 dark:bg-white/5 backdrop-blur-md border border-white/20 dark:border-white/10 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden"
              >
                {/* Background gradient on hover */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileHover={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className={`absolute inset-0 bg-gradient-to-br ${activity.color} opacity-10 rounded-2xl -z-10`}
                />

                <div className="relative z-10">
                  {/* Icon with floating animation */}
                  <motion.div
                    animate={{
                      y: [0, -3, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut",
                      delay: index * 0.1,
                    }}
                    className={`w-16 h-16 bg-gradient-to-r ${activity.color} rounded-2xl flex items-center justify-center mb-6 group-hover:shadow-lg transition-shadow`}
                  >
                    <activity.icon size={28} className="text-white" />
                  </motion.div>

                  {/* Emoji floating beside title */}
                  <div className="flex items-center space-x-3 mb-4">
                    <motion.h3
                      className="text-xl font-bold group-hover:text-blue-500 transition-colors"
                      whileHover={{ scale: 1.05 }}
                    >
                      {activity.title}
                    </motion.h3>
                    <motion.span
                      animate={{
                        rotate: [0, 10, -10, 0],
                        scale: [1, 1.1, 1],
                      }}
                      transition={{
                        duration: 3,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut",
                        delay: index * 0.3,
                      }}
                      className="text-2xl"
                    >
                      {activity.emoji}
                    </motion.span>
                  </div>

                  <motion.p
                    className="text-slate-700 dark:text-slate-200 leading-relaxed"
                    whileHover={{ color: "#64748b" }}
                  >
                    {activity.description}
                  </motion.p>

                  <div
                    className="space-x-3 pt-2"
                    style={{ width: "fit-content" }}
                  >
                    <motion.a
                      href={activity.url}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex-1 flex items-center justify-center space-x-2 px-4 py-2.5 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-shadow text-sm"
                      target="_blank"
                    >
                      <ExternalLink size={16} />
                      <span>{activity?.action}</span>
                    </motion.a>
                  </div>

                  {/* Decorative elements */}
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: "100%" }}
                    transition={{ delay: index * 0.1 + 0.5, duration: 0.8 }}
                    className={`h-1 bg-gradient-to-r ${activity.color} rounded-full mt-6 opacity-50`}
                  />
                </div>

                {/* Hover effect particles */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute top-4 right-4"
                >
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{
                        y: [0, -20, 0],
                        opacity: [0, 1, 0],
                        scale: [0, 1, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Number.POSITIVE_INFINITY,
                        delay: i * 0.2,
                        ease: "easeInOut",
                      }}
                      className={`absolute w-2 h-2 bg-gradient-to-r ${activity.color} rounded-full`}
                      style={{ left: `${i * 8}px` }}
                    />
                  ))}
                </motion.div>
              </motion.div>
            ))}
          </div>

          {/* Fun stats section */}
        </motion.div>
      </div>

      {/* Background decorations */}
      <motion.div
        animate={{
          rotate: 360,
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 25,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
        className="absolute top-1/4 -right-32 w-96 h-96 bg-gradient-to-r from-pink-500/5 to-purple-500/5 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          rotate: -360,
          scale: [1.2, 1, 1.2],
        }}
        transition={{
          duration: 20,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
        className="absolute bottom-1/4 -left-32 w-64 h-64 bg-gradient-to-r from-blue-500/5 to-cyan-500/5 rounded-full blur-3xl"
      />
    </section>
  );
}
