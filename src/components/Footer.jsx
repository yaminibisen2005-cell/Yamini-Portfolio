import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaGithub, 
  FaLinkedin, 
  FaEnvelope, 
  FaArrowUp, 
  FaInstagram, 
  FaFileDownload, 
  FaCheck, 
  FaPhoneAlt, 
  FaMapMarkerAlt,
  FaBuilding,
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
      element.scrollIntoView({ behavior: 'smooth' });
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

  const companyLinks = [
    { name: 'Athenura Website', href: 'https://www.athenura.in', label: 'Athenura Technologies Website' },
    { name: 'Athenura LinkedIn', href: 'https://www.linkedin.com/company/athenura/', label: 'Athenura LinkedIn Page' }
  ];

  return (
    <footer className="glass border-t border-white/5 relative overflow-hidden bg-background-dark/95 pt-10 pb-6">
      {/* Background ambient particles */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        {[...Array(6)].map((_, i) => (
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

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-2 relative z-10">
        {/* All columns aligned to the top baseline */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 md:gap-8 items-start">
          
          {/* Column 1: Logo, Description & Internship Status Badge */}
          <div className="space-y-3 lg:col-span-1">
            <div className="flex items-center space-x-2.5">
              <img
                src={logoImage}
                alt="YB Logo"
                className="w-9 h-9 object-contain"
              />
              <span className="font-orbitron font-bold text-sm sm:text-base text-white tracking-widest uppercase">
                YAMINI BISEN
              </span>
            </div>
            <p className="text-text-secondary font-space text-[10.5px] leading-relaxed font-light">
              Java Full Stack Developer passionate about building scalable web applications and premium user experiences. Frontend Developer Intern at Athenura Technologies with hands-on experience building production-ready React applications.
            </p>
            {/* Internship Badge */}
            <div className="pt-0.5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#38E6B0]/10 border border-[#38E6B0]/30 rounded-full">
                <span className="w-1.5 h-1.5 bg-[#38E6B0] rounded-full animate-pulse shadow-[0_0_6px_#38E6B0]" />
                <span className="text-[#38E6B0] font-space text-[9px] uppercase tracking-wider font-bold">Frontend Developer Intern @ Athenura Technologies</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="font-orbitron font-bold text-xs text-white tracking-wider uppercase">
              Quick Links
            </h4>
            <ul className="grid grid-cols-2 gap-1.5">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleScrollToSection(e, link.id)}
                    className="text-text-secondary hover:text-[#38E6B0] font-space text-[11px] transition-colors duration-200 flex items-center gap-1 group font-light cursor-pointer"
                  >
                    <span className="text-[#38E6B0] opacity-0 group-hover:opacity-100 transition-opacity duration-200">›</span>
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company */}
          <div className="space-y-3">
            <h4 className="font-orbitron font-bold text-xs text-white tracking-wider uppercase flex items-center gap-1.5">
              <FaBuilding size={11} className="text-[#38E6B0]" />
              <span>Company</span>
            </h4>
            <ul className="space-y-2 text-[11px] font-space text-text-secondary font-light">
              {companyLinks.map((company, cIdx) => (
                <li key={cIdx}>
                  <a
                    href={company.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#38E6B0] hover:drop-shadow-[0_0_8px_rgba(56,230,176,0.6)] transition-all duration-200 flex items-center gap-1.5 group cursor-pointer"
                    title={company.label}
                  >
                    <span>{company.name}</span>
                    <FaExternalLinkAlt size={9} className="text-[#38E6B0] opacity-60 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div className="space-y-3">
            <h4 className="font-orbitron font-bold text-xs text-white tracking-wider uppercase">
              Contact
            </h4>
            <div className="space-y-2 text-[11px] font-space text-text-secondary font-light">
              <a 
                href="https://maps.google.com/?q=Gondia,Maharashtra,India" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-[#38E6B0] transition-colors duration-200 cursor-pointer"
              >
                <FaMapMarkerAlt className="text-[#38E6B0] flex-shrink-0" size={11} />
                <span>Gondia, Maharashtra - 441601</span>
              </a>
              <a 
                href="tel:+917972766519" 
                className="flex items-center gap-2 hover:text-[#38E6B0] transition-colors duration-200 cursor-pointer"
              >
                <FaPhoneAlt className="text-[#38E6B0] flex-shrink-0" size={11} />
                <span>+91 7972766519</span>
              </a>
              <a 
                href="mailto:yaminibisen2005@gmail.com" 
                className="flex items-center gap-2 hover:text-[#38E6B0] transition-colors duration-200 cursor-pointer"
              >
                <FaEnvelope className="text-[#38E6B0] flex-shrink-0" size={11} />
                <span>yaminibisen2005@gmail.com</span>
              </a>
              <div className="pt-1.5 border-t border-white/5 text-[10px] text-text-muted space-y-0.5">
                <p className="text-[#38E6B0] font-semibold">Internship:</p>
                <p className="text-white/90 font-medium">Frontend Developer Intern</p>
                <p className="text-text-secondary">Athenura Technologies</p>
              </div>
            </div>
          </div>

          {/* Column 5: Social Channels & Availability Checklist */}
          <div className="space-y-3">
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
                    target={social.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    download={social.download ? true : undefined}
                    className="w-8.5 h-8.5 rounded-xl bg-background-card border border-white/10 text-text-secondary flex items-center justify-center hover:border-[#38E6B0] hover:text-[#38E6B0] transition-all duration-300 shadow-sm cursor-pointer"
                    aria-label={social.label}
                    whileHover={{ scale: 1.08, y: -2 }}
                    whileTap={{ scale: 0.94 }}
                  >
                    <Icon size={13} />
                  </motion.a>
                );
              })}
            </div>

            {/* Compact Checklist Card */}
            <div className="p-2.5 border border-white/5 rounded-xl bg-background-lighter/10 space-y-1">
              {['Full-Time Job Roles', 'Internships', 'Freelance Work'].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-text-secondary font-space text-[10px] font-light">
                  <FaCheck className="text-[#38E6B0] flex-shrink-0" size={8} />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Compact Copyright & Engineering Attribution Row */}
        <div className="mt-8 pt-5 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-2.5">
          <div className="text-center sm:text-left space-y-0.5">
            <p className="font-space text-text-muted text-[10.5px] font-light">
              © 2026 Yamini Bisen. All Rights Reserved.
            </p>
            <p className="font-space text-[9.5px] text-[#38E6B0]/80 font-medium">
              Internship Experience at Athenura Technologies
            </p>
          </div>
          <p className="font-space text-text-muted text-[10.5px] text-center sm:text-right font-light">
            Designed & Engineered with <span className="text-[#38E6B0]">❤️</span> using React, Vite & Tailwind CSS.
          </p>
        </div>

      </div>

      {/* Floating Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 w-10 h-10 bg-gradient-to-br from-[#22C55E] to-[#38E6B0] rounded-full flex items-center justify-center text-[#020617] border border-white/20 z-50 shadow-lg cursor-pointer"
            aria-label="Scroll back to top"
            initial={{ opacity: 0, scale: 0, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0, y: 20 }}
            transition={{ duration: 0.4 }}
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.94 }}
          >
            <FaArrowUp size={13} />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
};

export default Footer;
