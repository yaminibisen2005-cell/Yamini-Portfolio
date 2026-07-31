import { useScroll, motion } from 'framer-motion';
import { ThemeProvider } from './context/ThemeProvider';
import CustomCursor from './components/CustomCursor';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechMarquee from './components/TechMarquee';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import Experience from './components/Experience';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import useSmoothScroll from './hooks/useSmoothScroll';
import './index.css';

function App() {
  useSmoothScroll();

  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

function AppContent() {
  const { scrollYProgress } = useScroll();

  return (
    <>
      {/* Scroll Progress Bar at the Top */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent-primary to-accent-secondary z-[60] origin-left"
        style={{ scaleX: scrollYProgress }}
      />
      <CustomCursor />
      <LoadingScreen />
      <Navbar />
      <Hero />
      <TechMarquee />
      <About />
      <Education />
      <Skills />
      <Projects />
      <Certificates />
      <Experience />
      <Achievements />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
