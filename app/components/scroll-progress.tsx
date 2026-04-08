// "use client"

// import { motion, useScroll, useSpring } from "framer-motion"

// export function ScrollProgress() {
//   const { scrollYProgress } = useScroll()
//   const scaleX = useSpring(scrollYProgress, {
//     stiffness: 100,
//     damping: 30,
//     restDelta: 0.001,
//   })

//   return (
//     <motion.div
//       className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transform-gpu z-50"
//       style={{ scaleX, transformOrigin: "0%" }}
//     />
//   )
// }

"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 150, // Slightly stiffer for more responsive feeling
    damping: 30,
    restDelta: 0.001,
  });

  // Optional: Color change based on scroll position
  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    ["#3b82f6", "#8b5cf6", "#ec4899"] // blue -> purple -> pink
  );

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1.5 transform-gpu z-50"
      style={{
        scaleX,
        transformOrigin: "0%",
        backgroundColor, // Using solid color instead of gradient
        willChange: "transform", // Explicit will-change
      }}
    />
  );
}
