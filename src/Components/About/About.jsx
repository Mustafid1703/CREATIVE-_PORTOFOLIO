import React from "react";
import { motion } from "framer-motion";
import "./About.css";

export default function About() {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, type: "spring" }}
      className="about-container"
    >
      {/* JUDUL */}
      <motion.h2
        whileHover={{ scale: 1.05, textShadow: "0 0 20px rgba(0,255,255,0.7)" }}
        className="about-title"
      >
        Tentang Saya
      </motion.h2>

      {/* PARAGRAF */}
      <motion.p
        whileHover={{ scale: 1.01 }}
        transition={{ duration: 0.3 }}
        className="about-text"
      >
        Yo! Gue{" "}
        <span className="highlight-text">
          Muhammad Mustafid Ilmi
        </span>{" "}
        , bukan sekadar ngoding, tapi ngegubah baris kode jadi karya.  
        Buat gue, coding itu kayak bikin lagu—harus punya vibe, flow, dan bikin
        orang yang liat langsung bilang:{" "}
        <span className="highlight-text italic">
          "anjay keren!"
        </span>{" "}
        😎
      </motion.p>
    </motion.section>
  );
}
