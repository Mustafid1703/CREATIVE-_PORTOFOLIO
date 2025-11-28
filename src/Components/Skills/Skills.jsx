import { motion } from "framer-motion";

const skills = [
  {
    name: "HTML",
    img: "/html-removebg-preview.png",
    color: "shadow-[0_0_35px_10px_rgba(255,90,50,0.8)]",
    text: "text-orange-400",
    border: "border-orange-500/70",
  },
  {
    name: "CSS",
    img: "/css-removebg-preview.png",
    color: "shadow-[0_0_35px_10px_rgba(0,170,255,0.8)]",
    text: "text-cyan-300",
    border: "border-cyan-400/70",
  },
  {
    name: "JavaScript",
    img: "/js-removebg-preview.png",
    color: "shadow-[0_0_35px_10px_rgba(255,200,0,0.8)]",
    text: "text-yellow-300",
    border: "border-yellow-400/70",
  },
  {
    name: "Scratch",
    img: "/scratch-removebg-preview.png",
    color: "shadow-[0_0_35px_10px_rgba(255,150,60,0.8)]",
    text: "text-orange-300",
    border: "border-orange-400/70",
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-40 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900"
    >
      <div className="max-w-6xl mx-auto text-center px-6">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-extrabold text-cyan-400 mb-20 drop-shadow-[0_0_20px_rgba(0,255,255,0.6)]"
        >
          My Skills
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-16">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: index * 0.15,
                type: "spring",
              }}
              className="group flex flex-col items-center"
            >
              <motion.img
                src={skill.img}
                alt={skill.name}
                className={`w-40 h-40 mb-6 rounded-2xl p-3 bg-white/5 backdrop-blur-md 
                border ${skill.border} transition-all duration-500`}
                whileHover={{
                  scale: 1.25,
                  rotate: 8,
                  boxShadow: "0 0 40px rgba(0,255,255,0.6)",
                }}
              />

              <p
                className={`text-xl font-semibold transition-all duration-300 group-hover:${skill.text}`}
              >
                {skill.name}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
