import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function IntroSplash({ onFinish }) {
  const greetings = [
    "Halo!",        // Indonesia
    "Hello!",       // English
    "こんにちは!",   // Japanese
    "مرحبا!",       // Arabic
    "안녕하세요!",    // Korean
    "Hola!",        // Spanish
    "Bonjour!",     // French
    "Ciao!",        // Italian
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    // Ganti bahasa setiap 700ms
    const interval = setInterval(() => {
      setIndex((prev) => prev + 1);
    }, 800);

    // Setelah semua selesai → panggil onFinish()
    if (index === greetings.length) {
      clearInterval(interval);
      setTimeout(() => onFinish(), 500);
    }

    return () => clearInterval(interval);
  }, [index]);

  // Jika sudah selesai, jangan tampilkan intro
  if (index >= greetings.length) return null;

  return (
    <div className="fixed inset-0 bg-black flex items-center justify-center z-50">
      <motion.h1
        key={index}
        initial={{ opacity: 0, scale: 0.5, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
        className="text-5xl md:text-7xl font-bold text-cyan-400 drop-shadow-[0_0_20px_rgba(34,211,238,0.9)]"
      >
        {greetings[index]}
      </motion.h1>
    </div>
  );
}
