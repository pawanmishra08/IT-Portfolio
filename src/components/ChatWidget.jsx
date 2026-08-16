import { useState, useRef, useEffect } from 'react';

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { id: 1, from: 'bot', text: 'Hi! Need help with a project or want to say hi?' },
  ]);
  const listRef = useRef(null);

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages, open]);

  function sendMessage() {
    if (!input.trim()) return;
    const txt = input.trim();
    setMessages((s) => [...s, { id: Date.now(), from: 'user', text: txt }]);
    setInput('');

    // Fake bot reply
    setTimeout(() => {
      setMessages((s) => [...s, { id: Date.now() + 1, from: 'bot', text: "Thanks — I'll get back to you soon!" }]);
    }, 700);
  }

  const whatsappLink = 'https://wa.me/9779847766260'; // kept in code only

  return (
    <div className="fixed right-6 bottom-6 z-50">
      {/* Chat Panel */}
      <div className={`${open ? 'w-80 h-96' : 'w-16 h-16'} transition-all duration-300 origin-bottom-right`}>
        {open ? (
          <div className="flex flex-col w-80 h-96 bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-cyan-700 to-blue-700">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-sm font-bold text-white">PM</div>
                <div>
                  <div className="text-sm font-semibold text-white">Chat with Pawan</div>
                  <div className="text-xs text-slate-200">Usually replies within a day</div>
                </div>
              </div>
              <button aria-label="Close chat" onClick={() => setOpen(false)} className="text-white/90 hover:text-white">
                ✕
              </button>
            </div>

            <div ref={listRef} className="flex-1 p-3 overflow-y-auto space-y-3 bg-gradient-to-b from-slate-900 to-slate-800">
              {messages.map((m) => (
                <div key={m.id} className={m.from === 'user' ? 'text-right' : 'text-left'}>
                  <div className={`inline-block px-3 py-2 rounded-lg ${m.from === 'user' ? 'bg-cyan-500 text-slate-900' : 'bg-slate-800 text-slate-200'}`}>
                    {m.text}
                  </div>
                </div>
              ))}
            </div>

            <div className="px-3 py-2 border-t border-slate-700 bg-slate-900">
              <div className="flex gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') sendMessage(); }}
                  placeholder="Write a message..."
                  className="flex-1 bg-slate-800 text-slate-100 placeholder:text-slate-500 rounded-md px-3 py-2 outline-none border border-slate-700"
                />
                <button onClick={sendMessage} className="inline-flex items-center px-3 py-2 bg-cyan-500 text-slate-900 rounded-md hover:bg-cyan-600">
                  Send
                </button>
              </div>

              <div className="mt-3 flex gap-2">
                <a href={`mailto:pawanm9816@gmail.com`} className="text-xs text-slate-200 px-2 py-1 rounded-md bg-slate-800 border border-slate-700">Email</a>
                <a href={whatsappLink} target="_blank" rel="noreferrer" className="text-xs text-white px-2 py-1 rounded-md bg-green-600">WhatsApp</a>
                <a href="https://github.com/pawanmishra08" target="_blank" rel="noreferrer" className="text-xs text-slate-200 px-2 py-1 rounded-md bg-slate-800 border border-slate-700">GitHub</a>
              </div>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setOpen(true)}
            aria-label="Open chat"
            className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 shadow-lg flex items-center justify-center text-white text-xl"
          >
            💬
          </button>
        )}
      </div>
    </div>
  );
}
