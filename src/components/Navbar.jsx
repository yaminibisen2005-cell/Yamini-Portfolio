import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaLinkedin, FaFileDownload } from 'react-icons/fa';
import logoImage from '../logo/logo.png';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = ['home', 'about', 'education', 'experience', 'skills', 'projects', 'achievements', 'certificates', 'contact', 'footer'];
    
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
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
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Tech Stack', href: '#skills', id: 'skills' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Achievements', href: '#achievements', id: 'achievements' },
    { name: 'Certificates', href: '#certificates', id: 'certificates' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleScroll = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 90;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass' : ''
      }`}
      style={{
        height: '90px',
        padding: '0 60px',
      }}
    >
      <style>{`
        @media (min-width: 769px) and (max-width: 1024px) {
          nav {
            height: 80px !important;
            padding: 0 32px !important;
          }
          nav img {
            width: 56px !important;
            height: 56px !important;
          }
        }
        @media (max-width: 768px) {
          nav {
            height: 72px !important;
            padding: 0 20px !important;
          }
          nav img {
            width: 48px !important;
            height: 48px !important;
          }
        }
      `}</style>
      <div className="max-w-7xl mx-auto flex items-center justify-between h-full">
        {/* Logo */}
        <motion.img
          src={logoImage}
          alt="YB Logo"
          className="object-contain"
          style={{
            width: '64px',
            height: '64px',
          }}
          whileHover={{ 
            scale: 1.08,
            boxShadow: '0 0 20px rgba(0, 245, 195, 0.4)',
          }}
          transition={{ duration: 0.3 }}
        />

        {/* Desktop Menu - Centered */}
        <div className="hidden lg:flex items-center space-x-2 flex-1 justify-center">
          {menuItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => handleScroll(e, item.id)}
              className={`px-4 py-2 rounded-full font-space text-sm transition-all duration-300 ${
                activeSection === item.id
                  ? 'bg-accent-primary text-white shadow-lg shadow-accent-primary/30'
                  : 'text-text-secondary hover:text-accent-primary'
              }`}
            >
              {item.name}
            </a>
          ))}
        </div>

        {/* Right Side Buttons */}
        <div className="hidden lg:flex items-center space-x-4">
          <button className="btn-secondary text-sm py-2 px-4 flex items-center space-x-2">
            <FaFileDownload />
            <span>Resume</span>
          </button>
          <button className="btn-primary text-sm py-2 px-4">Hire Me</button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-accent-primary"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <svg
            className="w-6 h-6"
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

      {/* Full-screen Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-40 lg:hidden glass"
          >
            <div className="flex flex-col items-center justify-center h-full space-y-4 px-6">
              {menuItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => {
                    handleScroll(e, item.id);
                    setMobileMenuOpen(false);
                  }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`px-6 py-3 rounded-full text-2xl font-space transition-all duration-300 ${
                    activeSection === item.id
                      ? 'bg-accent-primary text-white shadow-lg shadow-accent-primary/30'
                      : 'text-white hover:text-accent-primary'
                  }`}
                >
                  {item.name}
                </motion.a>
              ))}
              
              <div className="flex flex-col space-y-4 pt-8 w-full max-w-xs">
                <button className="btn-secondary text-sm py-3 px-6 flex items-center justify-center space-x-2">
                  <FaFileDownload />
                  <span>Resume</span>
                </button>
                <button className="btn-primary text-sm py-3 px-6">Hire Me</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
