import { motion } from 'framer-motion';
import cvFile from '/Pawan_Mishra_CV.pdf?url';
import profileImg from '../assets/my-img.png';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 pb-24 px-6 bg-slate-900 overflow-hidden">
      {/* Soft background shapes */}
      <div className="absolute -left-40 -top-28 w-96 h-96 rounded-full bg-gradient-to-tr from-cyan-600/20 to-blue-500/10 blur-3xl" />
      <div className="absolute right-10 top-10 w-80 h-80 rounded-2xl bg-gradient-to-br from-purple-500/10 to-cyan-400/5 blur-2xl rotate-6" />

      <div className="w-full max-w-7xl mx-auto relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        {/* Left: Copy */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="md:col-span-7 lg:col-span-7"
        >
          <span className="text-cyan-300 font-mono mb-4 block text-sm tracking-widest uppercase">Available for new projects</span>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-6">
            Creative <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Developer</span>
          </h1>

          <p className="text-slate-300 text-base md:text-lg max-w-2xl mb-8">
            I build high-performance web applications with a focus on clean code, fast load times,
            and delightful user experiences!
          </p>

          <div className="flex flex-wrap gap-4 items-center">
            <a
              href="#contact"
              className="inline-flex items-center gap-3 bg-cyan-500 hover:bg-cyan-600 text-slate-900 px-6 py-3 rounded-full font-semibold transition-shadow shadow-md"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8l6 4-6 4V8zM2 6h8v12H2z" />
              </svg>
              Hire Me
            </a>

            <a
              href={cvFile}
              download="Pawan_Mishra_CV.pdf"
              className="inline-flex items-center gap-3 border border-slate-700 hover:border-cyan-500/40 bg-slate-800 text-white px-5 py-3 rounded-full font-semibold transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v14m7-7H5" />
              </svg>
              Download CV
            </a>
          </div>

          <div className="mt-8 text-slate-400 text-sm">
            <span className="inline-block mr-3">• React</span>
            <span className="inline-block mr-3">• Tailwind</span>
            <span className="inline-block">• Node.js</span>
          </div>
        </motion.div>

        {/* Right: Image */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="md:col-span-5 lg:col-span-5 flex justify-center md:justify-end"
        >
          <div className="relative w-72 sm:w-80 md:w-96 lg:w-[360px]">
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-cyan-400/40 to-blue-500/20 blur opacity-90" />
            <div className="relative rounded-3xl overflow-hidden border border-slate-800 shadow-2xl">
              <img src={profileImg} alt="Pawan Mishra portrait" className="w-full h-96 object-cover block" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}