import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp, FaInstagram, FaFileDownload } from 'react-icons/fa';
import logoImage from '../logo/logo.png';

const Footer = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    {
      icon: FaGithub,
      href: 'https://github.com',
      label: 'GitHub',
    },
    {
      icon: FaLinkedin,
      href: 'https://linkedin.com',
      label: 'LinkedIn',
    },
    {
      icon: FaInstagram,
      href: 'https://instagram.com',
      label: 'Instagram',
    },
    {
      icon: FaEnvelope,
      href: 'mailto:yaminibisen2005@gmail.com',
      label: 'Email',
    },
    {
      icon: FaFileDownload,
      href: '#',
      label: 'Resume',
    },
  ];

  return (
    <footer className="glass border-t border-accent-primary/30 relative overflow-hidden">
      {/* Matrix Particles */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-accent-primary rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${3 + Math.random() * 2}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo & Branding */}
          <div className="text-center md:text-left">
            <motion.img
              src={logoImage}
              alt="YB Logo"
              className="object-contain mx-auto md:mx-0 mb-4"
              style={{ width: '60px', height: '60px' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            />
            <h3 className="font-orbitron font-bold text-xl text-white mb-1">
              Yamini Bisen
            </h3>
            <p className="text-accent-primary font-space text-sm mb-4">
              Java Full Stack Developer
            </p>
            <p className="text-text-secondary font-space text-sm leading-relaxed">
              Building scalable and modern web applications using Java, Spring Boot, React, and MySQL.
            </p>
          </div>

          {/* Quick Contact */}
          <div className="text-center md:text-left">
            <h4 className="font-orbitron font-bold text-lg text-white mb-4">
              Quick Contact
            </h4>
            <div className="space-y-3">
              <div className="flex items-center justify-center md:justify-start gap-3 text-text-secondary font-space text-sm">
                <span className="text-accent-primary">📍</span>
                <span>Nagpur, Maharashtra</span>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-3 text-text-secondary font-space text-sm">
                <span className="text-accent-primary">📧</span>
                <span>yaminibisen2005@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className="text-center md:text-left">
            <h4 className="font-orbitron font-bold text-lg text-white mb-4">
              Connect
            </h4>
            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              {socialLinks.map((link, index) => {
                const Icon = link.icon;
                return (
                  <motion.a
                    key={index}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-background-card/80 backdrop-blur-sm rounded-full flex items-center justify-center border border-accent-primary/30 text-accent-primary hover:border-accent-primary transition-all duration-300"
                    aria-label={link.label}
                    whileHover={{ 
                      scale: 1.1,
                      y: -4,
                      boxShadow: '0 0 20px rgba(0, 245, 195, 0.4)',
                    }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                  >
                    <Icon size={18} />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Availability Badge */}
          <div className="text-center md:text-left">
            <h4 className="font-orbitron font-bold text-lg text-white mb-4">
              Status
            </h4>
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 bg-background-card/80 backdrop-blur-sm rounded-full border border-accent-primary/30"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <span className="text-sm">💼</span>
              <span className="text-white font-space text-sm">Currently Working as Frontend Developer Intern @ Athenura Technologies</span>
            </motion.div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-12 pt-8 border-t border-accent-primary/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
            <p className="font-space text-text-secondary text-sm">
              © 2026 Yamini Bisen. All rights reserved.
            </p>
            <p className="font-space text-text-secondary text-sm">
              Designed & Developed with <span className="text-accent-primary">❤️</span> using React, Vite & Tailwind CSS.
            </p>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 w-14 h-14 bg-gradient-to-br from-accent-primary to-accent-secondary rounded-full flex items-center justify-center text-background-dark border border-accent-primary/30 z-50"
            aria-label="Back to top"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            whileHover={{ 
              scale: 1.1,
              boxShadow: '0 0 30px rgba(0, 245, 195, 0.6)',
            }}
            whileTap={{ scale: 0.9 }}
          >
            <FaArrowUp className="text-xl" />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
};

export default Footer;
