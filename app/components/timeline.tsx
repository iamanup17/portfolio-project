"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Calendar, MapPin, Award } from "lucide-react";

export function Timeline() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const timelineProgress = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", "100%"]
  );

  const experiences = [
    {
      type: "work",
      title: "Senior Developer",
      company: "Pinnacle Teleservices Pvt Ltd.",
      location: "Nagpur, India",
      period: "2026 - Present",
      description:
        "Working on enterprise communication and telecom solutions, contributing to the development of scalable web applications and dashboards used in customer engagement and call management systems. Collaborating with cross-functional teams to enhance system performance, usability, and real-time data handling.",
      achievements: [
        "Optimized critical pages, improving performance by 40% through code-splitting and lazy loading",
        "Developed a shared component library adopted across multiple projects",
        "Improved real-time data rendering for communication dashboards, enhancing user experience",
      ],
    },
    {
      type: "work",
      title: "Senior Frontend Developer",
      company: "Brainvire Infotech.",
      location: "Mumbai, India",
      period: "2022 - 2025",
      description:
        "Contributed to building and scaling large-scale React applications, collaborating closely with designers and backend teams to deliver performant, maintainable front-end solutions.",
      achievements: [
        "Optimized critical pages, improving performance by 40% through code-splitting and lazy loading",
        "Developed a shared component library adopted across multiple projects",
        "Actively contributed to UI/UX consistency and accessibility improvements",
      ],
    },
    {
      type: "work",
      title: "Frontend Developer",
      company: "WP Web Infotech",
      location: "Ahmedabad, India",
      period: "2021 - 2022",
      description:
        "Developed responsive web applications using React, TypeScript, and modern CSS frameworks.",
      achievements: [
        "Reduced bundle size by 60% through optimization techniques",
        "Implemented comprehensive testing strategy",
      ],
    },
    {
      type: "work",
      title: "Customer Service Representative",
      company: "Squadstack",
      location: "Remote",
      period: "2018 - 2021",
      description:
        "Handled customer interactions and support operations to ensure high satisfaction and retention across digital platforms.",
      achievements: [
        "Resolved 1000+ customer queries with 95% satisfaction rating",
        "Streamlined support workflows, reducing response time by 30%",
        "Collaborated with product and engineering teams to improve user experience based on customer feedback",
      ],
    },
    {
      type: "education",
      title: "Bachelor of Electronic Engg.",
      company: "Nagpur University",
      location: "Nagpur, India",
      period: "2011 - 2017",
      description:
        "Graduated with a degree in Electronics Engineering,with a strong focus on upskilling in front-end development and UI/UX to transition into web engineering.",
      achievements: ["GPA: 7.2/10.0"],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="timeline" className="py-12 md:py-16 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div
            variants={itemVariants}
            className="text-center mb-12 md:mb-20"
          >
            <motion.h2
              className="text-3xl xs:text-3xl sm:text-4xl md:text-6xl font-bold mb-6 inline"
              whileInView={{ opacity: 1, y: 0 }}
              initial={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.5 }}
            >
              My{" "}
              <span className="bg-gradient-to-r from-cyan-500 to-purple-500 bg-clip-text text-transparent">
                Journey
              </span>
            </motion.h2>
            <motion.p
              className="text-sm sm:text-base md:text-lg text-slate-600 dark:text-slate-400 max-w-3xl mx-auto mt-2"
              variants={itemVariants}
            >
              A timeline of my professional growth, education, and key
              milestones that shaped my career in frontend development.
            </motion.p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-5 sm:left-7 md:left-8 top-0 bottom-0 w-0.5 bg-slate-200 dark:bg-slate-700">
              <motion.div
                style={{ height: timelineProgress }}
                className="w-full bg-gradient-to-b from-blue-500 to-purple-500"
              />
            </div>

            <div className="space-y-8 sm:space-y-10 md:space-y-12">
              {experiences.map((experience, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="relative flex items-start gap-4 sm:gap-6 md:gap-8"
                >
                  {/* Timeline dot - responsive sizing */}
                  <motion.div
                    whileInView={{ scale: [0, 1.1, 1] }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className={`
                      relative z-10 w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center
                      ${
                        experience.type === "work"
                          ? "bg-gradient-to-r from-blue-500 to-purple-500"
                          : "bg-gradient-to-r from-green-500 to-emerald-500"
                      }
                      shadow-lg flex-shrink-0
                    `}
                  >
                    {experience.type === "work" ? (
                      <Award className="text-white w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
                    ) : (
                      <Calendar className="text-white w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
                    )}
                  </motion.div>

                  {/* Content card - responsive padding */}
                  <motion.div
                    whileHover={{
                      scale: 1.02,
                      boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
                    }}
                    className="flex-1 p-4 sm:p-6 md:p-8 rounded-xl md:rounded-2xl bg-white/10 dark:bg-white/5 backdrop-blur-md border border-white/20 dark:border-white/10 shadow-sm hover:shadow-md transition-all duration-300"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3 sm:mb-4 gap-2">
                      <h3 className="text-lg sm:text-xl md:text-2xl font-bold">
                        {experience.title}
                      </h3>
                      <div className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm text-slate-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                          <span>{experience.period}</span>
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
                          <span>{experience.location}</span>
                        </span>
                      </div>
                    </div>

                    <h4 className="text-sm sm:text-base md:text-lg font-semibold text-blue-600 dark:text-blue-400 mb-2 sm:mb-3 md:mb-4">
                      {experience.company}
                    </h4>

                    <p className="text-xs sm:text-sm md:text-base text-slate-700 dark:text-slate-200 mb-3 sm:mb-4 md:mb-6 leading-relaxed">
                      {experience.description}
                    </p>

                    <div className="space-y-1 sm:space-y-2">
                      <h5 className="font-semibold text-xs sm:text-sm uppercase tracking-wide text-slate-500 mb-1 sm:mb-2 md:mb-3">
                        Key Achievements
                      </h5>
                      {experience.achievements.map(
                        (achievement, achievementIndex) => (
                          <div
                            key={achievementIndex}
                            className="flex items-start gap-2 sm:gap-3"
                          >
                            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mt-1 sm:mt-1.5 flex-shrink-0" />
                            <span className="text-xs sm:text-sm md:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                              {achievement}
                            </span>
                          </div>
                        )
                      )}
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Background decoration */}
      <motion.div
        animate={{
          rotate: -360,
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 30,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
        className="absolute top-1/4 -left-32 w-64 h-64 bg-gradient-to-r from-green-500/5 to-emerald-500/5 rounded-full blur-3xl"
      />
    </section>
  );
}
