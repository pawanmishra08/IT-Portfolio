export default function Footer() {
  // Keep the number for link generation but do not display it in the UI
  const whatsappNumber = "+9779847766260";
  const whatsappLink = `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}`;

  return (
    <footer id="contact" className="py-12 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
          <div className="md:max-w-lg">
            <h3 className="text-cyan-400 font-extrabold text-lg">Pawan Mishra</h3>
            <p className="text-slate-400 text-sm mt-2 max-w-xl">
              © {new Date().getFullYear()} Pawan Mishra. Built with React & Tailwind CSS. Thanks for stopping by — let's build something great.
            </p>
          </div>

          <div className="ml-auto w-full md:w-auto">
            <div className="relative rounded-2xl bg-gradient-to-br from-slate-800/60 to-slate-900/40 border border-slate-700 p-5 shadow-2xl backdrop-blur-sm">
              <div className="absolute -inset-px rounded-2xl pointer-events-none opacity-0 sm:opacity-100" />
              <h4 className="text-xs font-mono text-cyan-400 uppercase tracking-widest mb-3">Get in touch</h4>

              <div className="flex flex-col sm:flex-row sm:items-center sm:gap-6 gap-4">
                <div className="flex-1">
                  <a href="mailto:pawanm9816@gmail.com" className="block text-white font-semibold hover:text-cyan-300 transition">pawanm9816@gmail.com</a>
                  <p className="text-slate-400 text-sm mt-2">Prefer chat? Tap the WhatsApp button to open a conversation.</p>
                </div>

                <div className="flex items-center gap-3">
                  {/* WhatsApp (icon only, number not shown) */}
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Chat on WhatsApp"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-green-600 shadow-md hover:scale-105 transform transition"
                  >
                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white" aria-hidden="true">
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.483 8.413-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.308 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.438 9.889-9.886.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
                    </svg>
                  </a>

                  {/* GitHub */}
                  <a
                    href="https://github.com/pawanmishra08"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-slate-900 border border-slate-700 hover:bg-slate-800 transition shadow-sm"
                  >
                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-slate-200" aria-hidden="true">
                      <path d="M12 0C5.37 0 0 5.373 0 12c0 5.303 3.438 9.8 8.205 11.387.6.113.82-.26.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.73.083-.73 1.205.085 1.84 1.237 1.84 1.237 1.07 1.835 2.807 1.305 3.492.998.108-.776.42-1.305.762-1.605-2.665-.304-5.467-1.333-5.467-5.93 0-1.31.468-2.38 1.236-3.22-.124-.303-.536-1.524.117-3.176 0 0 1.008-.322 3.3 1.23a11.52 11.52 0 0 1 3.003-.404c1.018.005 2.043.138 3.003.404 2.29-1.552 3.297-1.23 3.297-1.23.655 1.653.243 2.874.12 3.176.77.84 1.235 1.91 1.235 3.22 0 4.61-2.807 5.625-5.48 5.92.431.372.815 1.102.815 2.222 0 1.606-.015 2.9-.015 3.293 0 .32.216.694.825.576C20.565 21.796 24 17.303 24 12c0-6.627-5.373-12-12-12z" />
                    </svg>
                  </a>

                  {/* LinkedIn */}
                  <a
                    href="https://www.linkedin.com/in/pawan-mishra-21330a2b1/"
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-slate-900 border border-slate-700 hover:bg-slate-800 transition shadow-sm"
                  >
                    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current text-slate-200" aria-hidden="true">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.024-3.039-1.852-3.039-1.853 0-2.136 1.445-2.136 2.938v5.67H9.351V9h3.414v1.561h.049c.476-.9 1.637-1.852 3.368-1.852 3.602 0 4.268 2.37 4.268 5.455v6.288zm-14.69-11.49c-1.144 0-2.069-.927-2.069-2.068 0-1.14.925-2.068 2.07-2.068 1.14 0 2.068.928 2.068 2.068 0 1.141-.928 2.068-2.069 2.068zm1.777 11.49H4.0V9h3.534v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.728v20.543C0 23.226.792 24 1.771 24h20.451C23.205 24 24 23.226 24 22.271V1.728C24 .774 23.205 0 22.225 0z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center text-slate-500 text-xs">
          Built with <span aria-hidden>❤️</span> — Designed for clarity and speed.
        </div>
      </div>
    </footer>
  );
}