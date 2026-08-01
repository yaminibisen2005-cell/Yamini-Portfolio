import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaGithub, 
  FaLinkedin, 
  FaEnvelope, 
  FaArrowUp, 
  FaInstagram, 
  FaFileDownload, 
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaGlobe,
  FaExternalLinkAlt
} from 'react-icons/fa';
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
      const offset = 64;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  const quickLinks = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Skills', id: 'skills' },
    { name: 'Experience', id: 'experience' },
    { name: 'Projects', id: 'projects' },
    { name: 'Achievements', id: 'achievements' },
    { name: 'Certifications', id: 'certificates' },
    { name: 'Contact', id: 'contact' },
  ];

  const socialLinks = [
    { icon: FaGithub, href: 'https://github.com/yaminibisen', label: 'GitHub' },
    { icon: FaLinkedin, href: 'https://linkedin.com/in/yaminibisen', label: 'LinkedIn' },
    { icon: FaInstagram, href: 'https://www.instagram.com/itz_yami_2005/', label: 'Instagram' },
    { icon: FaEnvelope, href: 'mailto:yaminibisen2005@gmail.com', label: 'Email' },
    { icon: FaFileDownload, href: '/resume/Yamini_Devraj_Bisen_Resume.pdf', label: 'Download Resume', download: true },
  ];

  const athenuraLinks = [
    { name: 'Athenura Website', href: 'https://www.athenura.in', icon: FaGlobe, label: 'Athenura Technologies Website' },
    { name: 'Athenura LinkedIn', href: 'https://www.linkedin.com/company/athenura/', icon: FaLinkedin, label: 'Athenura LinkedIn Page' }
  ];

  return (
    <footer className="relative overflow-hidden bg-[#070D18] border-t border-white/10 pt-12 pb-8 text-left">
      {/* Subtle ambient glow behind footer */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#38E6B0]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Perfectly Aligned 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Column 1: Brand & About (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center space-x-3">
              <img
                src={logoImage}
                alt="YB Logo"
                className="w-8 h-8 object-contain"
              />
              <span className="font-orbitron font-bold text-base text-white tracking-widest uppercase">
                YAMINI BISEN
              </span>
            </div>

            {/* 3-4 Line About Paragraph */}
            <p className="text-text-secondary font-space text-xs sm:text-sm leading-relaxed font-light max-w-md">
              Java Full Stack Developer passionate about building scalable web applications and premium user experiences. Frontend Developer Intern at Athenura Technologies with hands-on experience building production-ready React applications.
            </p>

            {/* Small Premium Badge */}
            <div className="pt-1">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#38E6B0]/10 border border-[#38E6B0]/30 rounded-full shadow-[0_0_15px_rgba(56,230,176,0.12)]">
                <span className="w-2 h-2 bg-[#38E6B0] rounded-full animate-pulse shadow-[0_0_8px_#38E6B0]" />
                <span className="text-[#38E6B0] font-space text-xs font-semibold uppercase tracking-wider">
                  Currently Working at Athenura Technologies
                </span>
              </div>
            </div>

            {/* Increased Size Social Icons with Premium Hover Glow, Scale & Lift */}
            <div className="pt-2 flex flex-wrap gap-3">
              {socialLinks.map((social, sIdx) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={sIdx}
                    href={social.href}
                    target={social.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    download={social.download ? true : undefined}
                    className="group relative w-10 h-10 rounded-xl bg-white/[0.04] border border-white/12 flex items-center justify-center text-text-secondary hover:text-[#38E6B0] hover:border-[#38E6B0] transition-colors duration-300 cursor-pointer shadow-sm"
                    title={social.label}
                    whileHover={{ 
                      scale: 1.15, 
                      y: -4, 
                      boxShadow: "0 0 20px rgba(56, 230, 176, 0.6)" 
                    }}
                    whileTap={{ scale: 0.92 }}
                  >
                    <Icon size={16} className="relative z-10 transition-transform duration-300 group-hover:scale-110" />
                  </motion.a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Quick Links (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-orbitron font-bold text-xs text-white tracking-widest uppercase">
              Quick Links
            </h4>
            <ul className="grid grid-cols-2 gap-2.5">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleScrollToSection(e, link.id)}
                    className="text-text-secondary hover:text-[#38E6B0] font-space text-xs transition-colors duration-200 flex items-center gap-1.5 group font-light cursor-pointer"
                  >
                    <span className="text-[#38E6B0] opacity-0 group-hover:opacity-100 transition-opacity duration-200">›</span>
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact & Athenura Links (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-orbitron font-bold text-xs text-white tracking-widest uppercase">
              Contact
            </h4>
            
            <div className="space-y-2.5 text-xs font-space text-text-secondary font-light">
              <a 
                href="https://maps.google.com/?q=Gondia,Maharashtra,India" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-[#38E6B0] transition-colors duration-200 cursor-pointer"
              >
                <FaMapMarkerAlt className="text-[#38E6B0] flex-shrink-0" size={13} />
                <span>Gondia, Maharashtra - 441601</span>
              </a>
              <a 
                href="tel:+917972766519" 
                className="flex items-center gap-2.5 hover:text-[#38E6B0] transition-colors duration-200 cursor-pointer"
              >
                <FaPhoneAlt className="text-[#38E6B0] flex-shrink-0" size={13} />
                <span>+91 7972766519</span>
              </a>
              <a 
                href="mailto:yaminibisen2005@gmail.com" 
                className="flex items-center gap-2.5 hover:text-[#38E6B0] transition-colors duration-200 cursor-pointer"
              >
                <FaEnvelope className="text-[#38E6B0] flex-shrink-0" size={13} />
                <span>yaminibisen2005@gmail.com</span>
              </a>
            </div>

            {/* Athenura Links moved under Contact section */}
            <div className="pt-3 border-t border-white/10 space-y-2">
              <span className="text-[10px] font-space font-bold uppercase tracking-wider text-text-muted">
                Company Links
              </span>
              <div className="flex flex-col space-y-2">
                {athenuraLinks.map((company, cIdx) => {
                  const CIcon = company.icon;
                  return (
                    <a
                      key={cIdx}
                      href={company.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between px-3 py-2 rounded-lg bg-white/[0.03] border border-white/8 text-text-secondary hover:text-[#38E6B0] hover:border-[#38E6B0]/50 hover:shadow-[0_0_15px_rgba(56,230,176,0.25)] transition-all duration-300 text-xs font-space font-light group cursor-pointer"
                      title={company.label}
                    >
                      <span className="flex items-center gap-2">
                        <CIcon size={13} className="text-[#38E6B0]" />
                        <span>{company.name}</span>
                      </span>
                      <FaExternalLinkAlt size={10} className="text-[#38E6B0] opacity-60 group-hover:opacity-100 transition-opacity" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

        </div>

        {/* Clean 3-Part Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 font-space text-xs text-text-muted font-light">
          <div className="text-center md:text-left">
            © 2026 Yamini Bisen
          </div>

          <div className="text-center">
            Built with React • Tailwind CSS • Vite
          </div>

          <div className="text-center md:text-right text-[#38E6B0] font-medium">
            Frontend Developer Intern @ Athenura Technologies
          </div>
        </div>

      </div>

      {/* Floating Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-40 w-11 h-11 rounded-full bg-[#0A111F] border border-[#38E6B0]/50 text-[#38E6B0] flex items-center justify-center shadow-[0_0_20px_rgba(56,230,176,0.3)] hover:shadow-[0_0_30px_rgba(56,230,176,0.6)] hover:bg-[#38E6B0] hover:text-[#020617] transition-all duration-300 cursor-pointer"
            aria-label="Back to Top"
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
          >
            <FaArrowUp size={15} />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
};

export default Footer;
