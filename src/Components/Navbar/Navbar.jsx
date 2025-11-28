import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const menu = ["About", "Projects", "Skills", "Certificate", "Gallery"];
  const [active, setActive] = useState("About");

  const scrollToSection = (id) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="w-full min-h-screen bg-[#0d0f14] flex flex-col items-center justify-center text-white font-sans select-none p-4">

      {/* TITLE WITH CYAN NEON PULSE */}
      <motion.h1
        className="text-6xl md:text-7xl font-extrabold flex gap-1 mb-6"
        animate={{
          textShadow: [
            "0 0 10px #22d3ee",
            "0 0 20px #22d3eeaa",
            "0 0 35px #22d3ee55",
            "0 0 20px #22d3eeaa",
            "0 0 10px #22d3ee"
          ]
        }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        {"PORTOFOLIO".split("").map((char, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, type: "spring", stiffness: 140 }}
            className="hover:cursor-pointer hover:text-cyan-400"
          >
            {char}
          </motion.span>
        ))}
      </motion.h1>

      {/* UNDERLINE ANIMATION */}
      <motion.div
        className="h-[3px] w-40 md:w-52 bg-cyan-400 rounded-full mb-8 shadow-[0_0_15px_#22d3ee]"
        initial={{ width: 0, opacity: 0 }}
        animate={{ width: [0, 80, 160, 200, 0], opacity: 1 }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      {/* SUBTITLE */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="text-xl md:text-3xl font-bold mb-8 tracking-widest opacity-90 text-cyan-300"
      >
        CREATIVE PORTOFOLIO
      </motion.div>

      {/* NAV MENU */}
      <div className="flex flex-wrap border border-cyan-400/30 rounded-full px-3 py-2 gap-3 backdrop-blur bg-cyan-400/5 shadow-[0_0_20px_#22d3ee44] max-w-full justify-center text-sm md:text-base">
        {menu.map((item) => (
          <div key={item} className="relative">
            <motion.button
              onClick={() => {
                setActive(item);
                scrollToSection(item);
              }}
              className={`px-3 md:px-4 py-2 font-medium transition-all duration-300 ${
                active === item ? "text-white" : "text-gray-300"
              } hover:text-cyan-300`}
              whileHover={{ scale: 1.12 }}
            >
              {item}
            </motion.button>

            {active === item && (
              <motion.div
                layoutId="highlight"
                className="absolute inset-0 rounded-full bg-cyan-400/30 shadow-[0_0_15px_#22d3ee] -z-10"
                transition={{ type: "spring", stiffness: 350, damping: 25 }}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
