import React from "react";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative py-40 bg-gradient-to-b from-[#0f172a] via-[#111827] to-[#0f172a] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10 px-6 relative z-10">

        {/* ========== TEKS ========== */}
        <motion.div
          className="flex-1 text-center md:text-left"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl font-extrabold mb-4 leading-tight text-white">
            Halo, Saya{" "}
            <span
              className="text-transparent bg-clip-text bg-gradient-to-r
                         from-cyan-400 to-blue-500
                         transition-all duration-500 
                         hover:from-purple-500 hover:to-pink-500
                         drop-shadow-[0_0_15px_rgba(34,211,238,0.8)]
              "
            >
              Mustafid Ilmi
            </span>
          </h2>

          <p className="text-lg text-gray-300 mb-6 leading-relaxed">
            Nge-code itu seni. Setiap baris yang gue tulis tujuannya bikin
            pengalaman lebih hidup. Mau lihat hasilnya?
          </p>

          {/* === SOSMED === */}
          <div className="flex justify-center md:justify-start gap-6 mb-8">

            {/* IG */}
            <motion.a
              href="https://www.instagram.com/muh_afidd/"
              target="_blank"
              whileHover={{ scale: 1.2, rotate: 10 }}
              className="p-3 bg-gray-800 rounded-full border border-cyan-500/40
                         hover:shadow-[0_0_25px_5px_rgba(6,182,212,0.7)]
                         transition-all duration-500"
            >
              <svg fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6">
                <path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9A5.5 5.5 0 0 1 16.5 22h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Z" />
              </svg>
            </motion.a>

            {/* LinkedIn */}
            <motion.a
              href="https://www.linkedin.com/in/muhammad-mustafid-ilmi-b8a627377/"
              target="_blank"
              whileHover={{ scale: 1.2, rotate: -10 }}
              className="p-3 bg-gray-800 rounded-full border border-blue-500/40
                         hover:shadow-[0_0_25px_5px_rgba(59,130,246,0.7)]
                         transition-all duration-500"
            >
              <svg fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6">
                <path d="M4.98 3.5c0 1.38-1.12 2.5-2.49 2.5..." />
              </svg>
            </motion.a>
          </div>

          {/* BUTTON SMOOTH SCROLL */}
          <a
            href="#projects"
            className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 
                       text-white font-semibold rounded-lg shadow-lg 
                       transition-all duration-500 hover:scale-110
                       hover:shadow-[0_0_25px_rgba(6,182,212,0.9)]"
          >
            Lihat Projects
          </a>
        </motion.div>

        {/* ========== FOTO ========== */}
        <motion.div
          className="flex-1 flex justify-center"
          initial={{ opacity: 0, scale: 0.7 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <img
            src="afiddd.png"
            alt="Foto Mustafid Ilmi"
            className="w-64 h-64 object-cover rounded-full 
                       border-4 border-cyan-400 shadow-lg 
                       transition duration-500 transform
                       hover:scale-125 hover:rotate-6 
                       hover:shadow-[0_0_40px_10px_rgba(34,211,238,0.9)]
                       hover:border-transparent"
          />
        </motion.div>
      </div>

      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-tr
                      from-cyan-500/10 via-transparent to-purple-500/10
                      animate-pulse"></div>
    </section>
  );
}
