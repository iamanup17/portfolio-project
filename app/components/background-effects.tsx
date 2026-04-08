// "use client";

// import { motion } from "framer-motion";
// import { useTheme } from "./theme-provider";

// export function BackgroundEffects() {
//   const { theme } = useTheme();

//   return (
//     <div className="fixed inset-0 overflow-hidden pointer-events-none">
//       {/* Animated grid */}
//       <motion.div
//         animate={{
//           backgroundPosition: ["0% 0%", "100% 100%"],
//         }}
//         transition={{
//           duration: 20,
//           repeat: Number.POSITIVE_INFINITY,
//           ease: "linear",
//         }}
//         className={`
//           absolute inset-0 opacity-30
//           ${
//             theme === "dark"
//               ? "bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.15)_1px,transparent_0)]"
//               : "bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.1)_1px,transparent_0)]"
//           }
//         `}
//         style={{ backgroundSize: "50px 50px" }}
//       />

//       {/* Floating particles */}
//       {[...Array(10)].map((_, i) => (
//         <motion.div
//           key={i}
//           animate={{
//             y: [0, -60, 0],
//             x: [0, Math.sin(i) * 30, 0],
//             opacity: [0, 0.8, 0],
//             scale: [0, 0.8, 0],
//           }}
//           transition={{
//             duration: 4 + i,
//             repeat: Number.POSITIVE_INFINITY,
//             delay: i * 0.2,
//             ease: "easeInOut",
//           }}
//           style={{
//             willChange: "transform",
//             left: `${Math.random() * 100}%`,
//             top: `${100 + Math.random() * 100}%`,
//           }}
//           className="absolute w-1 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
//         />
//       ))}

//       {/* Gradient orbs */}
//       <motion.div
//         animate={{
//           scale: [1, 1.1, 1],
//           opacity: [0.2, 0.4, 0.2],
//         }}
//         transition={{
//           duration: 8,
//           repeat: Number.POSITIVE_INFINITY,
//           ease: "easeInOut",
//         }}
//         style={{ willChange: "transform" }}
//         className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-500/8 to-purple-500/8 rounded-full blur-3xl"
//       />

//       <motion.div
//         animate={{
//           scale: [1.2, 1, 1.2],
//           opacity: [0.2, 0.5, 0.2],
//         }}
//         transition={{
//           duration: 8,
//           repeat: Number.POSITIVE_INFINITY,
//           ease: "easeInOut",
//         }}
//         className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl"
//       />
//     </div>
//   );
// }

"use client";

import { motion } from "framer-motion";
import { useTheme } from "./theme-provider";

export function BackgroundEffects() {
  const { theme } = useTheme();

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
      {/* Static grid - replaced animated version */}
      <div
        className={`
          absolute inset-0 opacity-[0.15]
          ${
            theme === "dark"
              ? "bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.15)_1px,transparent_0)]"
              : "bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.1)_1px,transparent_0)]"
          }
        `}
        style={{
          backgroundSize: "50px 50px",
          willChange: "transform",
        }}
      />

      {/* Optimized particles - reduced count and simplified animation */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          initial={{
            y: 0,
            x: 0,
            opacity: 0,
          }}
          animate={{
            y: -60,
            x: Math.sin(i) * 30,
            opacity: [0, 0.8, 0],
          }}
          transition={{
            duration: 6 + i,
            repeat: Number.POSITIVE_INFINITY,
            delay: i * 0.5,
            ease: "easeInOut",
          }}
          style={{
            willChange: "transform",
            left: `${10 + i * 15}%`,
            top: "100%",
          }}
          className="absolute w-1 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
        />
      ))}

      {/* Static gradient orbs with subtle pulsing */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-500/8 to-purple-500/8 rounded-full blur-3xl opacity-20" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl opacity-20" />
    </div>
  );
}
