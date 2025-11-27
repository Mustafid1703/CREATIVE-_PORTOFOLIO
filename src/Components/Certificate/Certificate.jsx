import React from "react";
import { motion } from "framer-motion";

export default function Certificate() {
  const certificates = [
    {
      title: "Certificate Intro to UI&UX",
      image: "intro.png",
      desc: "Penghargaan menyelesaikan kursus HTML dasar hingga mahir.",
      rotate: "rotate-1",
    },
    {
      title: "Certificate CSS",
      image: "css.png",
      desc: "Sertifikat penyelesaian course CSS modern dengan animasi interaktif.",
      rotate: "-rotate-1",
    },
    {
      title: "Certificate JavaScript",
      image: "js.png",
      desc: "Penghargaan dalam menyelesaikan pembelajaran JavaScript interaktif.",
      rotate: "rotate-2",
    },
    {
      title: "Certificate React JS",
      image: "react.png",
      desc: "Sertifikat penguasaan React untuk membangun UI interaktif.",
      rotate: "-rotate-2",
    },
  ];

  return (
    <section id="certificate" className="py-24 bg-gray-800 text-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* TITLE WITH ANIMATION */}
        <motion.h2
          className="text-4xl font-bold text-cyan-400 mb-16"
          whileHover={{ scale: 1.12, y: -12, rotateY: 12, rotateX: -6, boxShadow: '0 0 45px rgba(34,211,238,0.9)' }}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          My Certificates
        </motion.h2>

        {/* CARD GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          {certificates.map((item, index) => (
            <motion.div
              key={index}
              className="group bg-gray-900 rounded-2xl overflow-hidden shadow-lg border border-gray-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              whileHover={{ scale: 1.07, y: -10, boxShadow: "0 0 35px rgba(34,211,238,0.6)" }}
            >
              {/* IMAGE */}
              <div className="relative overflow-hidden">
                <motion.img
                  src={item.image}
                  alt={item.title}
                  className={`w-full h-48 object-cover transition duration-700 transform group-hover:scale-110 group-hover:${item.rotate}`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition"></div>
              </div>

              {/* CONTENT */}
              <div className="p-5 text-left">
                <motion.h3
                  className="text-lg font-bold mb-2 group-hover:text-cyan-400 transition"
                >
                  {item.title}
                </motion.h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
