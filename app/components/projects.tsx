"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, Play } from "lucide-react";
import Image from "next/image";
import pImage from "../../public/enduser.png";
import defaultImg from "../../public/default.png";
import connex from "../../public/connex-dashboard-project.png";
import trend from "../../public/Trend (1).png";
import banner from "../../public/Banner2.png";
import reviews from "../../public/reviews.png";
import baba from "../../public/babasaheb.png";

export function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

const projects = [
  {
    id: 1,
    title: "Digital Restaurant Management System",
    description:
      "A full-stack restaurant solution where customers scan a table-specific QR code to browse the menu, place orders, and track status in real-time. Orders are instantly relayed to admins and servers via WebSocket, streamlining the dine-in experience.",
    image: pImage,
    tags: ["React", "Node.js", "MongoDB", "Socket.IO"],
    github: "#",
    live: "https://indian-delights.netlify.app/",
    featured: true,
  },
  {
    id: 2,
    title: "Connex Inventory & Ecommerce Analytics",
    description:
      "A powerful inventory management and analytics platform integrated with Shopify, Amazon, and QuickBooks. Built to help merchants track stock, sync orders, and analyze performance across multiple sales channels.",
    image: connex,
    tags: [
      "React",
      "Next.js",
      "Styled Components",
      "Firebase",
      "Stripe",
      "React Chart.js",
      "MUI",
    ],
    github: "#",
    live: "https://inventory.connexecommerce.com/",
    featured: true,
  },
  {
    id: 3,
    title: "Trend Append",
    description:
      "Instagram-like social media application with real-time messaging, story features, and advanced image filters.",
    image: trend,
    tags: [
      "React",
      "Next JS",
      "Styled Components",
      "Firebase",
      "Stripe",
      "React Chart JS",
      "Ant Design",
    ],
    github: "#",
    live: "https://trend-next.dev.brainvire.net/",
    featured: false,
  },
  {
    id: 4,
    title: "E-commerce Cake Shop",
    description:
      "A static e-commerce website built to practice core front-end concepts using HTML, CSS, and JavaScript. Features a responsive layout, product listings, and interactive UI elements tailored for a fictional cake shop.",
    image: banner,
    tags: ["HTML", "CSS", "SCSS", "JavaScript"],
    github: "#",
    live: "https://cakes-fantasy.web.app",
    featured: false,
  },
  {
    id: 5,
    title: "AI Powered Google Review System",
    description:
      "End-to-end AI solution that automatically generates and posts Google Business reviews tailored to different business categories, boosting local SEO and customer trust.",
    image: reviews, // Replace with your project image variable
    tags: ["React", "AI", "OpenAI API", "Automation"],
    github: "#",
    live: "https://auto-reviews.netlify.app/review/general/2",
    featured: true,
  },
  {
    id: 6,
    title: "Babasaheb AI Chatbot",
    description:
      "A GPT-based conversational chatbot that simulates Dr. Babasaheb Ambedkar's style, tone, and intellect, providing historically-inspired dialogue and information.",
    image: baba, // Replace with your project image variable
    tags: ["React", "OpenAI", "Chatbot", "NLP", "Persona AI"],
    github: "#",
    live: "https://iambabasaheb.netlify.app/",
    featured: true,
  },
];


  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.05,
      },
    },
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: "easeOut",
      },
    },
  };

  const handleLiveDemoClick = (e: React.MouseEvent, url: string) => {
    console.log("clicked");
    e.preventDefault();
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="projects" className="py-8 relative overflow-hidden">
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
              Featured{" "}
              <span className="bg-gradient-to-r from-cyan-500 to-purple-500 bg-clip-text text-transparent">
                Projects
              </span>
            </motion.h2>
            <motion.p
              className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto mt-2"
              variants={itemVariants}
            >
              A showcase of my recent work, where design meets functionality to
              create memorable digital experiences.
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="group relative rounded-2xl overflow-hidden bg-white/10 dark:bg-white/5 backdrop-blur-md border border-white/20 dark:border-white/10 shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                {/* Floating gradient particles */}
                <motion.div
                  className="absolute inset-0 overflow-hidden pointer-events-none"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                >
                  {[...Array(6)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute rounded-full bg-gradient-to-r from-blue-400/20 to-purple-400/20"
                      initial={{
                        width: "8px",
                        height: "8px",
                        x: Math.random() * 100 + "%",
                        y: Math.random() * 100 + "%",
                        opacity: 0,
                      }}
                      whileHover={{
                        x: [null, Math.random() * 100 + "%"],
                        y: [null, Math.random() * 100 + "%"],
                        opacity: [0.8, 0],
                        transition: {
                          duration: 3 + Math.random() * 3,
                          repeat: Infinity,
                          ease: "linear",
                        },
                      }}
                    />
                  ))}
                </motion.div>

                {/* Hover gradient overlay */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/0 via-purple-500/0 to-pink-500/0 group-hover:from-blue-500/10 group-hover:via-purple-500/10 group-hover:to-pink-500/10 transition-all duration-300 pointer-events-none" />

                {/* Project Image + Hover Overlay */}
                <div className="relative aspect-video z-0">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-95"
                  />

                  {/* Action buttons overlay */}
                </div>

                {/* Content Section */}
                <div className="p-6 space-y-4">
                  {/* Title */}
                  <motion.h3
                    className="text-2xl font-bold text-slate-800 dark:text-slate-100 group-hover:text-blue-500 transition-colors duration-300 relative inline-block"
                    layoutId={`title-${project.id}`}
                  >
                    {project.title}
                    <motion.span
                      className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500"
                      whileHover={{ width: "100%" }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                    />
                  </motion.h3>

                  {/* Description */}
                  <motion.p
                    className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm"
                    initial={{ opacity: 0.8 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    {project.description}
                  </motion.p>

                  {/* Tags */}
                  <motion.div
                    className="flex flex-wrap gap-2"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={{
                      hidden: { opacity: 0 },
                      visible: {
                        opacity: 1,
                        transition: {
                          staggerChildren: 0.05,
                          delayChildren: 0.2,
                        },
                      },
                    }}
                  >
                    {project.tags.map((tag) => (
                      <motion.span
                        key={tag}
                        variants={{
                          hidden: { opacity: 0, y: 10 },
                          visible: { opacity: 1, y: 0 },
                        }}
                        className="px-3 py-1 text-xs bg-gradient-to-r from-blue-500/10 to-purple-500/10 text-blue-600 dark:text-blue-400 rounded-full border border-blue-500/20 font-medium"
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </motion.div>

                  {/* Buttons */}
                  <div className="flex space-x-3 pt-2">
                    <motion.a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center space-x-2 px-4 py-2.5 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all text-sm"
                      whileHover={{
                        scale: 1.02,
                        boxShadow: "0 10px 25px -5px rgba(59, 130, 246, 0.4)",
                      }}
                      whileTap={{ scale: 0.98 }}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 10,
                      }}
                    >
                      <motion.span
                        whileHover={{ x: 2 }}
                        transition={{ type: "spring", stiffness: 500 }}
                      >
                        <ExternalLink size={16} />
                      </motion.span>
                      <span>Live Demo</span>
                    </motion.a>
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center space-x-2 px-4 py-2.5 border-2 border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 rounded-xl font-medium hover:border-blue-500 dark:hover:border-blue-400 hover:text-blue-500 dark:hover:text-blue-400 transition-all text-sm"
                      whileHover={{
                        scale: 1.02,
                      }}
                      whileTap={{ scale: 0.98 }}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 10,
                      }}
                    >
                      <motion.span
                        whileHover={{ x: 2 }}
                        transition={{ type: "spring", stiffness: 500 }}
                      >
                        <Github size={16} />
                      </motion.span>
                      <span>Code</span>
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Simplified background decoration */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{
          duration: 40,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
        style={{ willChange: "transform" }}
        className="absolute -bottom-32 -left-32 w-96 h-96 bg-gradient-to-r from-purple-500/3 to-pink-500/3 rounded-full blur-3xl"
      />
    </section>
  );
}
