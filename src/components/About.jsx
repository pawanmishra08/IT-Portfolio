import { motion } from 'framer-motion';

export default function About() {
  return (
    <section id="about" className="relative py-24 bg-slate-900 overflow-hidden border-t border-slate-800/50">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid gap-12 md:grid-cols-3 items-start">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2"
          >
            <h2 className="text-sm font-mono text-cyan-500 mb-4 tracking-[0.3em] uppercase">About Me</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Solving problems through <span className="text-cyan-400">clean architecture.</span>
            </h3>
            <p className="text-slate-400 text-lg leading-relaxed mb-6 max-w-prose">
              I'm a passionate developer focused on building scalable web applications. I combine pragmatic engineering
              with thoughtful design to deliver products that are robust, maintainable, and delightful to use.
            </p>

            <div className="mt-6 flex flex-wrap gap-4">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-full text-sm text-slate-200">React</span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-full text-sm text-slate-200">TypeScript</span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-full text-sm text-slate-200">Node.js</span>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-full text-sm text-slate-200">Tailwind</span>
            </div>
          </motion.div>

          <motion.aside
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="p-6 bg-slate-800 border border-slate-700 rounded-2xl shadow-sm">
              <h4 className="text-xs font-mono text-cyan-400 uppercase tracking-widest mb-3">Location</h4>
              <p className="text-white font-semibold">Biratnagar, Nepal</p>
            </div>

            <div className="p-6 bg-slate-800 border border-slate-700 rounded-2xl shadow-sm">
              <h4 className="text-xs font-mono text-cyan-400 uppercase tracking-widest mb-3">Focus</h4>
              <p className="text-white font-semibold">Full-stack & AI</p>
            </div>

            <div className="p-6 bg-gradient-to-tr from-cyan-500/6 to-blue-500/6 border border-slate-700 rounded-2xl">
              <h4 className="text-xs font-mono text-cyan-400 uppercase tracking-widest mb-3">Current Status</h4>
              <p className="text-white font-semibold">Building Digital Solutions</p>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}