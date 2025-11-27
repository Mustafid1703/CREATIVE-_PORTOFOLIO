import { motion } from "framer-motion";

export default function Projects() {
  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.25, duration: 0.6, ease: "easeOut" }
    })
  };

  const projects = [
    {
      title: "Project Pertama",
      img: "data manager.png",
      desc: "Website kece badai, full animasi interaktif + Tailwind, bikin tampilan makin glow up! ✨",
      link: "project1.html",
    },
    {
      title: "Project Kedua",
      img: "must travel.png",
      desc: "To-do list simple tapi gokil 🤟, data aman tersimpan pake local storage. Anti lupa-lupa club!",
      link: "project2.html",
    },
    {
      title: "Project Ketiga",
      img: "kalkulator.png",
      desc: "Codinggan kalkulator santuy buat belajar logika coding. Seru, interaktif, dan bikin nagih!",
      link: "kalkulator.png",
    },
  ];

  return (
    <section id="projects" className="py-20 bg-gray-900">
      <div className="max-w-6xl mx-auto text-center px-6">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-3xl font-bold text-cyan-400 mb-12"
        >
          My Projects
        </motion.h2>

        {/* PROJECT GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {projects.map((p, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="group bg-gray-800 rounded-xl shadow-lg overflow-hidden
                         transform transition duration-500
                         hover:-translate-y-3 hover:scale-105
                         hover:shadow-[0_0_35px_5px_rgba(34,211,238,0.6)]"
            >
              {/* IMAGE */}
              <div className="relative overflow-hidden">
                <img
                  src={p.img}
                  alt={p.title}
                  className="w-full h-48 object-cover transition duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition" />
              </div>

              {/* TEXT CONTENT */}
              <div className="p-6 text-left">
                <h3 className="text-xl font-bold mb-3 group-hover:text-cyan-400 transition">
                  {p.title}
                </h3>
                <p className="text-gray-400 mb-4">{p.desc}</p>

                <a
                  href={p.link}
                  className="inline-block px-4 py-2 bg-cyan-500 rounded-lg font-medium
                             hover:bg-cyan-600 hover:shadow-[0_0_15px_3px_rgba(34,211,238,0.8)]
                             transition duration-300"
                >
                  ⚡ Lihat Detail
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
