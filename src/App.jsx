import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Footer from './components/Footer';
import About from './components/About';
import ChatWidget from './components/ChatWidget';

function App() {
  return (
    <div className="bg-slate-900 min-h-screen selection:bg-cyan-500/30">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}

export default App;