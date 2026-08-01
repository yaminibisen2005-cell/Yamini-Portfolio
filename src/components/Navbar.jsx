import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPaperPlane } from 'react-icons/fa';
import logoImage from '../logo/logo.png';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = ['home', 'about', 'skills', 'experience', 'projects', 'achievements', 'certificates', 'contact'];
    
    const observerOptions = {
      root: null,
      rootMargin: '-35% 0px -45% 0px',
      threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach((section) => {
      const element = document.getElementById(section);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      sections.forEach((section) => {
        const element = document.getElementById(section);
        if (element) {
          observer.unobserve(element);
        }
      });
    };
  }, []);

  const menuItems = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Achievements', href: '#achievements', id: 'achievements' },
    { name: 'Certificates', href: '#certificates', id: 'certificates' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleScrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 64;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <motion.header
      initial={{ y: -64 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.4 }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 h-16 transition-all duration-300 bg-[#070D18]/85 backdrop-blur-md border-b border-white/10 shadow-sm"
    >
      {/* Left Column: Clean Logo */}
      <a
        href="#home"
        onClick={(e) => handleScrollToSection(e, 'home')}
        aria-label="Scroll to top"
        className="flex items-center justify-center h-full"
      >
        <img
          src={logoImage}
          alt="YB Logo"
          className="w-7 h-7 object-contain"
        />
      </a>

      {/* Middle Column: Lightweight Menu items */}
      <div className="hidden lg:flex items-center h-full space-x-1 xl:space-x-2 font-space">
        {menuItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <motion.a
              key={item.name}
              href={item.href}
              onClick={(e) => handleScrollToSection(e, item.id)}
              className={`relative px-3.5 h-9 rounded-lg flex items-center justify-center font-space text-[11px] xl:text-[12px] font-bold uppercase tracking-[0.12em] transition-all duration-300 ${
                isActive 
                  ? 'text-white'
                  : 'text-text-secondary/80 hover:text-[#38E6B0] hover:bg-white/[0.04]'
              }`}
              whileHover={{ scale: 1.05, y: -1 }}
              transition={{ type: 'spring', stiffness: 450, damping: 20 }}
            >
              <span className="relative z-10">
                {item.name}
              </span>

              {isActive && (
                <motion.span
                  layoutId="activeNavIndicator"
                  className="absolute inset-0 rounded-lg bg-[#38E6B0]/10 border border-[#38E6B0]/35 shadow-[0_0_15px_rgba(56,230,176,0.15)]"
                  transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                >
                  {/* Bottom line glow indicator */}
                  <span className="absolute bottom-0 left-2 right-2 h-[2px] bg-[#38E6B0] rounded-full shadow-[0_0_10px_#38E6B0]" />
                </motion.span>
              )}
            </motion.a>
          );
        })}
      </div>

      {/* Right Column: Connect Button */}
      <div className="hidden lg:flex items-center space-x-3">
        <motion.button
          onClick={(e) => handleScrollToSection(e, 'contact')}
          className="btn-primary flex items-center space-x-1.5 text-[11px] font-medium py-1 px-3.5 rounded-lg cursor-pointer h-8 transition-all duration-300"
          whileHover={{ scale: 1.02, y: -1.5 }}
          whileTap={{ scale: 0.98 }}
          aria-label="Let's Connect"
        >
          <FaPaperPlane size={9} />
          <span>Connect</span>
        </motion.button>
      </div>

      {/* Mobile Burger Menu controls */}
      <div className="lg:hidden flex items-center space-x-2">
        <button
          className="flex items-center justify-center p-2 h-8 w-8 rounded-lg border border-white/10 bg-white/[0.04] text-[#38E6B0] hover:bg-[#38E6B0]/10 transition-colors duration-300 cursor-pointer"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {mobileMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Full-screen Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 z-40 bg-black/70 backdrop-blur-md lg:hidden"
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-[270px] z-50 backdrop-blur-xl p-6 flex flex-col justify-between lg:hidden border-l bg-[#0A111F]/95 border-white/10"
            >
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <span className="font-orbitron font-bold text-xs tracking-widest uppercase text-white">
                    NAVIGATION
                  </span>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-text-secondary hover:text-[#38E6B0] transition-colors p-1 cursor-pointer"
                    aria-label="Close menu"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <div className="flex flex-col space-y-1.5">
                  {menuItems.map((item, index) => {
                    const isActive = activeSection === item.id;
                    return (
                      <motion.a
                        key={item.name}
                        href={item.href}
                        onClick={(e) => {
                          handleScrollToSection(e, item.id);
                          setMobileMenuOpen(false);
                        }}
                        initial={{ opacity: 0, x: 15 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.04 }}
                        className={`px-3.5 py-2.5 rounded-lg font-space text-[11px] font-semibold uppercase tracking-wider transition-all duration-300 flex items-center justify-between ${
                          isActive
                            ? 'bg-[#38E6B0]/10 text-[#38E6B0] border border-[#38E6B0]/20'
                            : 'text-text-secondary hover:text-white border border-transparent'
                        }`}
                      >
                        <span>{item.name}</span>
                        {isActive && <span className="w-1.5 h-1.5 bg-[#38E6B0] rounded-full shadow-[0_0_8px_#38E6B0]" />}
                      </motion.a>
                    );
                  })}
                </div>
              </div>

              <motion.button
                onClick={(e) => {
                  handleScrollToSection(e, 'contact');
                  setMobileMenuOpen(false);
                }}
                className="btn-primary w-full flex items-center justify-center space-x-2 py-2.5 px-4 rounded-lg text-[11px] font-semibold cursor-pointer"
                whileTap={{ scale: 0.95 }}
              >
                <FaPaperPlane size={10} />
                <span>Connect</span>
              </motion.button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;
