import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPaperPlane, FaSun, FaMoon } from 'react-icons/fa';
import { useTheme } from '../hooks/useTheme';
import logoImage from '../logo/logo.png';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const sections = ['home', 'about', 'education', 'skills',  'achievements', 'certificates', 'contact', 'footer'];
    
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
    { name: 'Education', href: '#education', id: 'education' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    // { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Certifications', href: '#certificates', id: 'certificates' },
    { name: 'Achievements', href: '#achievements', id: 'achievements' },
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

  const isLight = theme === 'light';

  return (
    <motion.header
      initial={{ y: -64 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.4 }}
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 h-16 transition-all duration-300 ${
        isLight
          ? 'bg-[rgba(255,255,255,0.75)] backdrop-blur-md border-b border-[rgba(148,163,184,0.18)] shadow-[0_4px_20px_-2px_rgba(15,23,42,0.08)]'
          : 'bg-background-dark/45 backdrop-blur-md border-b border-divider/30 shadow-sm'
      }`}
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
      <div className="hidden lg:flex items-center h-full space-x-2">
        {menuItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <motion.a
              key={item.name}
              href={item.href}
              onClick={(e) => handleScrollToSection(e, item.id)}
              className={`relative px-4 h-9 rounded-lg flex items-center justify-center font-space text-[14px] uppercase tracking-wider transition-all duration-300 ${
                isActive 
                  ? isLight ? 'font-semibold text-[#0F172A]' : 'font-semibold text-text-primary'
                  : isLight 
                    ? 'font-medium text-slate-500 hover:text-[#0F172A] hover:bg-[#34D399]/8' 
                    : 'font-medium text-text-secondary/70 hover:text-text-primary hover:bg-accent-primary/5'
              }`}
              whileHover={{ scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 450, damping: 20 }}
            >
              <span className="relative z-10">
                {item.name}
              </span>

              {isActive && (
                <motion.span
                  layoutId="activeNavIndicator"
                  className={`absolute inset-0 rounded-lg ${
                    isLight
                      ? 'bg-gradient-to-r from-[#34D399]/15 to-[#6EE7B7]/15 border border-[#34D399]/25 shadow-[0_2px_10px_rgba(15,23,42,0.04)]'
                      : 'bg-accent-primary/10 border border-accent-primary/20'
                  }`}
                  transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                >
                  {/* Bottom line indicator only in dark mode */}
                  {!isLight && (
                    <span className="absolute bottom-0 left-2.5 right-2.5 h-[2px] bg-accent-primary rounded-full" />
                  )}
                </motion.span>
              )}
            </motion.a>
          );
        })}
      </div>

      {/* Right Column: Theme Toggler & Connect Button */}
      <div className="hidden lg:flex items-center space-x-2 h-full">
        {/* Theme Toggle matches button sizing */}
        <button
          onClick={toggleTheme}
          className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 border cursor-pointer ${
            isLight
              ? 'bg-white border-[rgba(148,163,184,0.3)] shadow-[0_2px_6px_rgba(15,23,42,0.04)] text-amber-500 hover:bg-slate-50'
              : 'bg-background-card/45 border-divider/30 hover:bg-background-lighter hover:border-accent-primary/20 text-accent-primary'
          }`}
          aria-label="Toggle theme"
        >
          {isLight ? <FaSun size={12} /> : <FaMoon size={12} />}
        </button>

        <motion.button
          onClick={(e) => handleScrollToSection(e, 'contact')}
          className={`flex items-center space-x-1.5 text-[11px] font-medium py-1 px-3.5 rounded-lg cursor-pointer h-8 transition-all duration-300 ${
            isLight
              ? 'shadow-[0_4px_12px_rgba(52,211,153,0.125)]'
              : ''
          }`}
          style={
            isLight
              ? { background: 'linear-gradient(135deg, #34D399 0%, #6EE7B7 100%)', color: '#FFFFFF' }
              : undefined
          }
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
          onClick={toggleTheme}
          className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 border cursor-pointer ${
            isLight
              ? 'bg-white border-[rgba(148,163,184,0.3)] shadow-sm text-amber-500'
              : 'bg-background-card/45 border-divider/30 text-accent-primary'
          }`}
          aria-label="Toggle theme"
        >
          {isLight ? <FaSun size={12} /> : <FaMoon size={12} />}
        </button>

        <button
          className={`flex items-center justify-center p-2 h-8 w-8 rounded-lg border transition-colors duration-300 cursor-pointer ${
            isLight
              ? 'border-[rgba(148,163,184,0.3)] bg-white text-slate-600 hover:bg-slate-50'
              : 'border-divider/30 bg-background-card/40 text-accent-primary hover:bg-accent-primary/10'
          }`}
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
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-md lg:hidden"
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className={`fixed right-0 top-0 bottom-0 w-[260px] z-50 backdrop-blur-xl p-6 flex flex-col justify-between lg:hidden border-l ${
                isLight
                  ? 'bg-white/95 border-[rgba(148,163,184,0.3)]'
                  : 'bg-background-card/95 border-divider'
              }`}
            >
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <span className={`font-orbitron font-bold text-xs tracking-widest uppercase ${
                    isLight ? 'text-slate-800' : 'text-text-primary'
                  }`}>
                    NAVIGATION
                  </span>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-text-secondary hover:text-accent-primary transition-colors p-1"
                    aria-label="Close menu"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <div className="flex flex-col space-y-2">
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
                            ? 'bg-accent-primary/10 text-accent-primary border border-accent-primary/15'
                            : isLight
                              ? 'text-slate-600 hover:text-slate-800 border border-transparent'
                              : 'text-text-secondary hover:text-text-primary border border-transparent'
                        }`}
                      >
                        <span>{item.name}</span>
                        {isActive && <span className="w-1.5 h-1.5 bg-accent-primary rounded-full" />}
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
                style={
                  isLight
                    ? { background: 'linear-gradient(135deg, #34D399 0%, #6EE7B7 100%)', color: '#FFFFFF' }
                    : undefined
                }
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
