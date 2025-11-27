export default function Skills() {
  return (
    <section id="skills" className="py-60 bg-gray-800 fade-in delay-2">
      <div className="max-w-6xl mx-auto text-center px-6">
        <h2 className="text-4xl font-bold text-cyan-400 mb-16">My Skills </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-16">
          {/* HTML */}
          <div className="flex flex-col items-center fade-in delay-1 group">
            <img
              src="/html-removebg-preview.png"
              alt="HTML"
              className="w-40 h-40 mb-6 rounded-xl transition duration-500 transform
                         group-hover:scale-125 group-hover:rotate-6 
                         group-hover:shadow-[0_0_30px_10px_rgba(255,100,50,0.7)] 
                         group-hover:border-2 group-hover:border-orange-500/80"
            />
            <p className="text-xl font-semibold group-hover:text-orange-400 transition">
              HTML
            </p>
          </div>

          {/* CSS */}
          <div className="flex flex-col items-center fade-in delay-2 group">
            <img
              src="/css-removebg-preview.png"
              alt="CSS"
              className="w-40 h-40 mb-6 rounded-xl transition duration-500 transform
                         group-hover:scale-125 group-hover:-rotate-6 
                         group-hover:shadow-[0_0_30px_10px_rgba(0,200,255,0.7)] 
                         group-hover:border-2 group-hover:border-cyan-400/80"
            />
            <p className="text-xl font-semibold group-hover:text-cyan-400 transition">
              CSS
            </p>
          </div>

          {/* JavaScript */}
          <div className="flex flex-col items-center fade-in delay-3 group">
            <img
              src="/js-removebg-preview.png"
              alt="JavaScript"
              className="w-40 h-40 mb-6 rounded-xl transition duration-500 transform
                         group-hover:scale-125 group-hover:rotate-3 
                         group-hover:shadow-[0_0_30px_10px_rgba(255,200,0,0.7)] 
                         group-hover:border-2 group-hover:border-yellow-400/80"
            />
            <p className="text-xl font-semibold group-hover:text-yellow-400 transition">
              JavaScript
            </p>
          </div>

          {/* Scratch */}
          <div className="flex flex-col items-center fade-in delay-4 group">
            <img
              src="/scratch-removebg-preview.png"
              alt="Scratch"
              className="w-40 h-40 mb-6 rounded-xl transition duration-500 transform
                         group-hover:scale-125 group-hover:-rotate-3 
                         group-hover:shadow-[0_0_30px_10px_rgba(255,150,50,0.7)] 
                         group-hover:border-2 group-hover:border-orange-400/80"
            />
            <p className="text-xl font-semibold group-hover:text-orange-400 transition">
              Scratch
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
