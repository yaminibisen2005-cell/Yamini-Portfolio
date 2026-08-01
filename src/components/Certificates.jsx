import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { FaEye, FaAward } from 'react-icons/fa';
import CertificateModal from './CertificateModal';
import javaCertificate from '../certificate/eduskills-java.png';
import ibmCertificate from '../certificate/ibm.png';
import jsCertificate from '../certificate/javascript.png';
import reactCertificate from '../certificate/react.png';
import sqlCertificate from '../certificate/sql.png';
import webDevCertificate from '../certificate/web-development.png';

const Certificates = () => {
  const shouldReduceMotion = useReducedMotion();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentCertIndex, setCurrentCertIndex] = useState(0);

  const certificates = [
    {
      title: 'Java Full Stack Development Internship',
      issuer: 'EduSkills',
      year: '2024',
      date: 'June 2024',
      image: javaCertificate,
      badgeText: 'Verified',
      logo: 'EduSkills',
      link: javaCertificate,
    },
    {
      title: 'Artificial Intelligence Fundamentals',
      issuer: 'IBM',
      year: '2024',
      date: 'May 2024',
      image: ibmCertificate,
      badgeText: 'Certified',
      logo: 'IBM',
      link: ibmCertificate,
    },
    {
      title: 'Web Development Essentials',
      issuer: 'IT Vedant',
      year: '2024',
      date: 'April 2024',
      image: webDevCertificate,
      badgeText: 'Professional',
      logo: 'IT Vedant',
      link: webDevCertificate,
    },
    {
      title: 'React Essentials',
      issuer: 'IT Vedant',
      year: '2024',
      date: 'March 2024',
      image: reactCertificate,
      badgeText: 'Certified',
      logo: 'IT Vedant',
      link: reactCertificate,
    },
    {
      title: 'JavaScript Essentials',
      issuer: 'IT Vedant',
      year: '2024',
      date: 'February 2024',
      image: jsCertificate,
      badgeText: 'Verified',
      logo: 'IT Vedant',
      link: jsCertificate,
    },
    {
      title: 'SQL Deep Dive',
      issuer: 'IT Vedant',
      year: '2026',
      date: 'May 2026',
      image: sqlCertificate,
      badgeText: 'Professional',
      logo: 'IT Vedant',
      link: sqlCertificate,
    },
  ];

  return (
    <section 
      id="certificates" 
      className="relative overflow-hidden bg-[#020617] animate-theme-transition pt-20 pb-28 px-6 max-w-[1440px] mx-auto text-left"
    >
      {/* 1. Low-opacity grid pattern background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0" />

      {/* 2. Soft teal ambient background glow */}
      <div className="absolute top-1/4 right-10 w-[500px] h-[500px] rounded-full bg-[#14B8A6]/6 blur-[160px] pointer-events-none z-0" />
      <div className="absolute bottom-10 left-10 w-[450px] h-[450px] rounded-full bg-[#38E6B0]/5 blur-[160px] pointer-events-none z-0" />

      {/* 3. Floating decorative SVG hexagons */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-20">
        <motion.div 
          className="absolute top-[12%] left-[6%] w-16 h-16 text-[#38E6B0]"
          animate={shouldReduceMotion ? {} : { y: [0, -14, 0], rotate: [0, 45, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="50,5 90,27.5 90,72.5 50,95 10,72.5 10,27.5" />
          </svg>
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10 space-y-12">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center space-y-2.5 max-w-3xl mx-auto"
        >
          <span className="px-3.5 py-1 bg-accent-primary/10 text-accent-primary border border-accent-primary/20 rounded-full text-[10px] font-space font-semibold uppercase tracking-widest inline-block">
            CREDENTIALS
          </span>
          <h2 className="font-orbitron font-extrabold text-[clamp(1.7rem,5vw,2.8rem)] text-text-primary tracking-tight leading-tight flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-center">
            <span className="whitespace-normal">Professional</span>
            <span className="bg-gradient-to-r from-white via-[#F1F5F9] to-[#38E6B0] bg-clip-text text-transparent whitespace-normal">Certifications</span>
          </h2>
          <p className="text-text-secondary font-space text-[clamp(0.9rem,1.8vw,1.05rem)] font-light leading-relaxed pt-1 max-w-xl mx-auto">
            Verified industry certifications, technical skill verifications, and engineering achievements.
          </p>
          <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-[#38E6B0] to-transparent mx-auto rounded-full mt-2" />
        </motion.div>
        
        {/* Grid Container: Desktop 3 cols, Tablet 2 cols, Mobile 1 col */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-7xl mx-auto px-4">
          {certificates.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.25, 1, 0.5, 1] }}
              whileHover={{ 
                y: -10, 
                scale: 1.02,
                transition: { type: "spring", stiffness: 350, damping: 18 } 
              }}
              className="group relative p-0 rounded-[24px] overflow-hidden bg-[#0F172A]/78 backdrop-blur-xl border border-[#34D399]/40 hover:border-[#38E6B0] shadow-[0_15px_40px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.12)] hover:shadow-[0_25px_80px_rgba(16,185,129,0.18)] transition-all duration-300 flex flex-col justify-between"
            >
              {/* Premium Light Sweep Diagonal Glare */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out pointer-events-none z-20" />

              {/* Top Certificate Image Frame (220px) */}
              <div className="relative h-[220px] overflow-hidden bg-black/40 border-b border-white/10 p-0">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700 ease-out"
                />
                
                {/* Top-Right Glowing Badge */}
                <div className="absolute top-4 right-4 px-3 py-1 bg-[#0A111F]/80 backdrop-blur-md border border-[#38E6B0]/40 text-[#38E6B0] rounded-full font-space text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 shadow-[0_0_10px_rgba(56,230,176,0.3)]">
                  <FaAward size={11} className="text-[#38E6B0]" />
                  <span>{cert.badgeText}</span>
                </div>

                {/* Organization Logo Badge */}
                <div className="absolute top-4 left-4 px-3 py-1 bg-[#0A111F]/80 backdrop-blur-md rounded-full text-[10px] font-space font-semibold text-text-primary border border-white/10">
                  {cert.logo}
                </div>
              </div>

              {/* Certificate Info Body */}
              <div className="p-6 sm:p-7 flex flex-col justify-between flex-grow space-y-4">
                <div className="space-y-2">
                  <h3 className="font-orbitron font-extrabold text-xl sm:text-2xl text-text-primary group-hover:text-[#38E6B0] transition-colors leading-snug tracking-tight">
                    {cert.title}
                  </h3>
                  <div className="flex items-center justify-between text-xs pt-1">
                    <span className="text-[#38E6B0] font-space font-semibold uppercase tracking-wider">
                      {cert.issuer}
                    </span>
                    <span className="text-text-muted font-space text-[10.5px] uppercase font-medium tracking-wider">
                      Issued: {cert.date}
                    </span>
                  </div>
                </div>

                {/* Hero-Matching View Certificate Button */}
                <motion.button
                  onClick={() => {
                    setCurrentCertIndex(index);
                    setIsModalOpen(true);
                  }}
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  className="group/btn relative inline-flex items-center justify-center space-x-2 w-full py-3.5 px-6 bg-gradient-to-r from-[#22C55E] via-[#38E6B0] to-[#22C55E] bg-[length:200%_auto] text-[#020617] font-space font-extrabold text-xs uppercase tracking-wider rounded-[14px] border border-[#38E6B0]/60 shadow-[0_10px_30px_-5px_rgba(56,230,176,0.4)] hover:shadow-[0_20px_45px_rgba(56,230,176,0.65)] hover:border-[#38E6B0] transition-all duration-300 cursor-pointer overflow-hidden mt-2"
                  aria-label={`View ${cert.title} Certificate`}
                >
                  <span className="absolute inset-0 bg-gradient-to-tr from-white/20 via-transparent to-transparent opacity-60 group-hover/btn:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  <FaEye size={13} className="relative z-10 group-hover/btn:rotate-12 transition-transform duration-300 text-[#020617]" />
                  <span className="relative z-10">View Certificate</span>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <CertificateModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            certificates={certificates}
            currentIndex={currentCertIndex}
            setCurrentIndex={setCurrentCertIndex}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certificates;
