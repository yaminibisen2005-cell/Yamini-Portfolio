import { useState } from 'react';
import { useScroll, motion } from 'framer-motion';
import CustomCursor from './components/CustomCursor';
import LoadingScreen from './components/LoadingScreen';
import WelcomeModal from './components/WelcomeModal';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechMarquee from './components/TechMarquee';
import About from './components/About';
import Education from './components/Education';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import Footer from './components/Footer';
import useSmoothScroll from './hooks/useSmoothScroll';
import './index.css';

function App() {
  useSmoothScroll();

  return <AppContent />;
}

function AppContent() {
  const { scrollYProgress } = useScroll();
  const [isLoading, setIsLoading] = useState(true);
  const [showWelcomeModal, setShowWelcomeModal] = useState(false);
  const [isHeroReady, setIsHeroReady] = useState(false);

  const handleLoadingFinish = () => {
    setIsLoading(false);
    setShowWelcomeModal(true);
  };

  const handleWelcomeClose = () => {
    setShowWelcomeModal(false);
    setIsHeroReady(true);
    document.body.style.overflow = '';
  };

  return (
    <>
      {/* Scroll Progress Bar at the Top */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent-primary to-accent-secondary z-[60] origin-left"
        style={{ scaleX: scrollYProgress }}
      />
      <CustomCursor />
      
      {/* 100% Solid Full Screen Loading Screen */}
      {isLoading && <LoadingScreen onFinish={handleLoadingFinish} />}
      
      {/* Always-On Every Page Load Welcome Modal */}
      <WelcomeModal isOpen={showWelcomeModal} onClose={handleWelcomeClose} />

      <Navbar />
      
      {/* 1. Hero Section */}
      <Hero isReady={isHeroReady} />
      
      {/* Tech Marquee Accent */}
      <TechMarquee />

      {/* 2. About Me */}
      <About />

      {/* Academic Foundation */}
      <Education />

      {/* 3. Skills */}
      <Skills />

      {/* 4. Professional Experience */}
      <Experience />

      {/* 5. Featured Projects */}
      <Projects />

      {/* 6. Achievements */}
      <Achievements />

      {/* 7. Professional Certifications */}
      <Certificates />

      {/* 8. Contact */}
      <Contact />

      {/* 9. Footer */}
      <Footer />
    </>
  );
}

export default App;
