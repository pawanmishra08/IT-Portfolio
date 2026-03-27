import { motion } from 'framer-motion';
import cvFile from '/cv.pdf?url';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center items-center pt-20 pb-20 px-6 bg-slate-900 overflow-hidden">
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[120px]" />

      <div className="w-full max-w-[90rem] mx-auto relative z-10 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <span className="text-cyan-400 font-mono mb-4 block text-sm tracking-widest uppercase">Available for new projects</span>
          <h1 className="text-4xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">
            Creative <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Developer</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 mb-10 leading-relaxed max-w-none md:max-w-3xl mx-auto">
            I build high-performance web applications with a focus on clean code and user experience.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-4 justify-center"
        >
          <a href="#contact" className="bg-cyan-500 hover:bg-cyan-600 text-slate-900 px-8 py-3 rounded-lg font-bold transition-all
          transform hover:-translate-y-1">Hire Me</a>
          <a href={cvFile} download="Pawan_Mishra_CV.pdf" className="border border-slate-700 hover:border-cyan-500/50
          hover:bg-slate-800 text-white px-8 py-3
          rounded-lg font-bold transition-all">Download CV</a>
        </motion.div>
      </div>
    </section>
  );
}