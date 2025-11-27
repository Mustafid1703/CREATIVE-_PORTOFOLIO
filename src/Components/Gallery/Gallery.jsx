import { motion } from "framer-motion";

export default function Gallery() {
  const cards = [
    { id: 1, src: "agustusan.jpg", glow: "rgba(34,211,238,0.6)" },
    { id: 2, src: "Rame.jpg", glow: "rgba(236,72,153,0.6)" },
    { id: 3, src: "mustafid.jpg", glow: "rgba(34,197,94,0.6)" },
    { id: 4, src: "yunus.jpg", glow: "rgba(59,130,246,0.6)" },
    { id: 5, src: "mrbb.jpg", glow: "rgba(168,85,247,0.6)" },
    { id: 6, src: "bch2.jpg", glow: "rgba(251,191,36,0.6)" },
    { id: 7, src: "bch.jpg", glow: "rgba(244,63,94,0.6)" },
    { id: 8, src: "komok fdl.png", glow: "rgba(20,184,166,0.6)" },
    { id: 9, src: "arfa.jpg", glow: "rgba(253,224,71,0.6)" },
    { id: 10, src: "tngkrng.jpg", glow: "rgba(59,130,246,0.6)" }
  ];

  const revealVariant = {
    hidden: { opacity: 0, y: 60 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7 } }
  };

  return (
    <section id="gallery" className="py-24 bg-gray-900">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="text-4xl font-bold text-cyan-400 mb-16 hover:scale-110 transition duration-500 hover:text-cyan-300 drop-shadow-[0_0_20px_cyan]"
        >
          My Gallery
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {cards.map((card) => (
            <motion.div
              key={card.id}
              variants={revealVariant}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="group relative bg-gray-800 rounded-2xl overflow-hidden shadow-lg border border-gray-700 transform transition duration-500 hover:-translate-y-3 hover:scale-105"
              style={{ boxShadow: `0 0 35px 5px transparent` }}
            >
              <img
                src={card.src}
                className="w-full h-48 object-cover transition duration-700 transform group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition duration-500 flex items-end p-4"></div>

              <div
                className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition duration-500"
                style={{ boxShadow: `0 0 35px 5px ${card.glow}` }}
              ></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
