import { motion } from 'framer-motion';
import profileImg from '../assets/my-img.png';

export default function About() {
  return (
    <section id="about" className="relative py-24 bg-slate-900 overflow-hidden border-t border-slate-800/50">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left Side: Tech Graphic with Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-square max-w-md mx-auto w-full"
          >
            {/* Background Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-3xl blur-3xl" />
            {/* The "Window" Container */}
            <div className="relative h-full w-full bg-slate-800 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col">
              {/* Fake Browser Header */}
              <div className="flex gap-1.5 p-4 border-b border-slate-700 bg-slate-800/50">
                <div className="w-3 h-3 rounded-full bg-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/50" />
              </div>

              {/* Image Container */}
              <div className="relative flex-grow overflow-hidden group">
                <img
                  src={profileImg}
                  alt="Pawan Mishra"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all
                  duration-700 transition-transform duration-500 group-hover:scale-110"
                />
                {/* Overlay Gradient for a professional look */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent" />
                {/* Floating Tech Badge inside the image */}
                <div className="absolute bottom-4 left-4 right-4 p-3 bg-slate-900/60 backdrop-blur-md border border-white/10 rounded-xl">
                  <p className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest">Current Status</p>
                  <p className="text-white text-xs font-bold">Building Digital Solutions</p>
                </div>
              </div>
            </div>

            {/* Decorative Offset Frame */}
            <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-cyan-500/10 rounded-2xl -z-10" />
          </motion.div>

          {/* Right Side: Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-sm font-mono text-cyan-500 mb-4 tracking-[0.3em] uppercase">About Me</h2>
            <h3 className="text-4xl font-bold text-white mb-6">
              Solving problems through <span className="text-cyan-400">clean architecture.</span>
            </h3>
            <p className="text-slate-400 text-lg leading-relaxed mb-6">
              I'm a passionate developer focused on building scalable web applications. 
              I bridge the gap between complex backend logic and intuitive frontend design.
            </p>
            <div className="grid grid-cols-2 gap-4 border-t border-slate-800 pt-8">
              <div>
                <span className="block text-white font-bold">Location</span>
                <span className="text-slate-500 text-sm">Biratnagar, Nepal</span>
              </div>
              <div>
                <span className="block text-white font-bold">Focus</span>
                <span className="text-slate-500 text-sm">Full-stack & AI</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}