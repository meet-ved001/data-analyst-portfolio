import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import GitHub from './components/sections/GitHub';
import Contact from './components/sections/Contact';
import Blog from './components/sections/Blog';   // ← add import

export default function App() {
  return (
    <div className="noise min-h-screen" style={{ background: 'var(--bg-primary)' }}>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Blog /> 
        <GitHub />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
