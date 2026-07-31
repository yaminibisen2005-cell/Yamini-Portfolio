import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp, FaInstagram, FaFileDownload, FaCheck } from 'react-icons/fa';
import logoImage from '../logo/logo.png';

const Footer = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const position = element.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top: position, behavior: 'smooth' });
    }
  };

  const quickLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Education', id: 'education' },
    { name: 'Skills', id: 'skills' },
    { name: 'Projects', id: 'projects' },
    { name: 'Certifications', id: 'certificates' },
    { name: 'Achievements', id: 'achievements' },
    { name: 'Contact', id: 'contact' },
  ];

  const socialLinks = [
    { icon: FaGithub, href: 'https://github.com/yaminibisen', label: 'GitHub' },
    { icon: FaLinkedin, href: 'https://linkedin.com/in/yaminibisen', label: 'LinkedIn' },
    { icon: FaInstagram, href: 'https://www.instagram.com/itz_yami_2005/', label: 'Instagram' },
    { icon: FaEnvelope, href: 'mailto:yaminibisen2005@gmail.com', label: 'Email' },
    { icon: FaFileDownload, href: '/resume/Yamini_Devraj_Bisen_Resume.pdf', label: 'Resume', download: true },
  ];

  return (
    <footer className="glass border-t border-white/5 relative overflow-hidden bg-background-dark/95 py-12">
      {/* Background ambient particles */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-accent-primary rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-8 md:px-16 py-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 items-start">
          
          {/* Section 1: Logo & Availability */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3">
              <img
                src={logoImage}
                alt="YB Logo"
                className="w-10 h-10 object-contain"
              />
              <span className="font-orbitron font-bold text-base text-white tracking-widest uppercase">
                YAMINI BISEN
              </span>
            </div>
            <p className="text-text-secondary font-space text-xs leading-relaxed font-light">
              Aspiring Java Full Stack Developer building scalable architectures, clean codebases, and premium user experiences.
            </p>
            {/* Pulsing badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-accent-primary/5 border border-white/5 rounded-full">
              <span className="w-1.5 h-1.5 bg-accent-primary rounded-full animate-pulse" />
              <span className="text-accent-primary font-space text-[9px] uppercase tracking-wider font-semibold">Available for Hire</span>
            </div>
          </div>

          {/* Section 2: Quick Navigation Links */}
          <div className="space-y-4">
            <h4 className="font-orbitron font-bold text-xs text-white tracking-wider uppercase">
              Quick Links
            </h4>
            <ul className="grid grid-cols-2 gap-2">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleScrollToSection(e, link.id)}
                    className="text-text-secondary hover:text-accent-primary font-space text-xs transition-colors duration-300 flex items-center gap-1 group font-light"
                  >
                    <span className="text-accent-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300">›</span>
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Section 3: Contact Info */}
          <div className="space-y-4">
            <h4 className="font-orbitron font-bold text-xs text-white tracking-wider uppercase">
              Contact
            </h4>
            <div className="space-y-3 text-xs font-space text-text-secondary font-light">
              <div className="flex items-center gap-2.5">
                <span>📍</span>
                <span className="text-white/90">Gondia, Maharashtra - 441601</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span>📞</span>
                <a href="tel:+917972766519" className="text-white/90 hover:text-accent-primary transition-colors">
                  +91 7972766519
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <span>✉</span>
                <a href="mailto:yaminibisen2005@gmail.com" className="text-white/90 hover:text-accent-primary transition-colors">
                  yaminibisen2005@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Section 4: Socials & Availability Badge Card */}
          <div className="space-y-5">
            <h4 className="font-orbitron font-bold text-xs text-white tracking-wider uppercase">
              Social Channels
            </h4>
            <div className="flex flex-wrap gap-2">
              {socialLinks.map((social, sIdx) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={sIdx}
                    href={social.href}
                    target={social.label === 'Email' ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    download={social.download ? true : undefined}
                    className="w-9 h-9 rounded-xl bg-background-card border border-white/5 text-text-secondary flex items-center justify-center hover:border-accent-primary hover:text-accent-primary transition-all duration-300"
                    aria-label={social.label}
                    whileHover={{ 
                      scale: 1.05,
                      y: -1.5
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon size={14} />
                  </motion.a>
                );
              })}
            </div>

            {/* Check markers */}
            <div className="p-4 border border-white/5 rounded-2xl bg-background-lighter/10 space-y-1.5">
              {['Full-Time Job Roles', 'Internships', 'Freelance Work'].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-text-secondary font-space text-[10px] font-light">
                  <FaCheck className="text-accent-primary flex-shrink-0" size={8} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Divider & Copyright */}
        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-space text-text-muted text-[11px] text-center md:text-left font-light">
            © 2026 Yamini Bisen. All Rights Reserved.
          </p>
          <p className="font-space text-text-muted text-[11px] text-center md:text-right font-light">
            Designed & Engineered with <span className="text-accent-primary">❤️</span> using React, Vite & Tailwind CSS.
          </p>
        </div>

      </div>

      {/* Floating Back to Top Button - 0.4s Duration */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 w-11 h-11 bg-gradient-to-br from-accent-primary to-accent-secondary rounded-full flex items-center justify-center text-background-dark border border-white/8 z-50 shadow-md cursor-pointer"
            aria-label="Scroll back to top"
            initial={{ opacity: 0, scale: 0, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0, y: 20 }}
            transition={{ duration: 0.4 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaArrowUp size={14} />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
};

export default Footer;
