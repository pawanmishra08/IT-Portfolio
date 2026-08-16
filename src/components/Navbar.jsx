import { useState } from 'react';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  function scrollToFooter(e) {
    e && e.preventDefault();
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setOpen(false);
  }

  return (
    <nav className="fixed top-4 left-0 right-0 mx-4 z-50">
      <div className="max-w-7xl mx-auto">
        <div className="bg-slate-900/60 backdrop-blur-lg border border-slate-800 rounded-2xl px-4 py-3 flex items-center justify-between shadow-lg">
          {/* Brand */}
          <a href="#home" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-md">
              <span className="font-bold text-sm text-slate-900">PM</span>
            </div>
            <div className="hidden sm:block">
              <div className="text-sm font-mono text-cyan-300">Pawan Mishra</div>
              {/* <div className="text-xs text-slate-400">Frontend & Full-stack</div> */}
            </div>
          </a>

          {/* Desktop Links (no CTA) */}
          <div className="hidden md:flex items-center gap-6">
            <div className="flex gap-6 text-sm font-medium text-slate-300">
              <a href="#home" className="px-4 py-2 rounded-full hover:text-white hover:bg-slate-800/60 transition">Home</a>
              <a href="#about" className="px-4 py-2 rounded-full hover:text-white hover:bg-slate-800/60 transition">About</a>
              <a href="#skills" className="px-4 py-2 rounded-full hover:text-white hover:bg-slate-800/60 transition">Skills</a>
              <a href="#projects" className="px-4 py-2 rounded-full hover:text-white hover:bg-slate-800/60 transition">Projects</a>
              <a href="#contact" onClick={scrollToFooter} className="px-4 py-2 rounded-full hover:text-white hover:bg-slate-800/60 transition">Contact</a>
            </div>
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden flex items-center">
            <button
              aria-label="Toggle menu"
              onClick={() => setOpen(!open)}
              className="p-2 rounded-md bg-slate-800 border border-slate-700 hover:bg-slate-700 transition"
            >
              <svg className="w-5 h-5 text-slate-200" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                {open ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu Panel */}
        {open && (
          <div className="mt-3 md:hidden bg-slate-900/70 backdrop-blur rounded-2xl border border-slate-800 p-4 shadow-lg">
            <div className="flex flex-col gap-2">
              <a href="#home" onClick={() => setOpen(false)} className="px-3 py-2 rounded-md text-slate-200 hover:bg-slate-800 transition">Home</a>
              <a href="#about" onClick={() => setOpen(false)} className="px-3 py-2 rounded-md text-slate-200 hover:bg-slate-800 transition">About</a>
              <a href="#skills" onClick={() => setOpen(false)} className="px-3 py-2 rounded-md text-slate-200 hover:bg-slate-800 transition">Skills</a>
              <a href="#projects" onClick={() => setOpen(false)} className="px-3 py-2 rounded-md text-slate-200 hover:bg-slate-800 transition">Projects</a>
              <a href="#contact" onClick={(e) => scrollToFooter(e)} className="mt-2 inline-flex items-center justify-center text-slate-200 px-4 py-2 rounded-md hover:bg-slate-800 transition">Contact</a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}