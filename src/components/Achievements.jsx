import { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useReducedMotion } from 'framer-motion';
import { FaTrophy, FaMedal, FaEye, FaUsers, FaLaptopCode } from 'react-icons/fa';
import CertificateModal from './CertificateModal';
import itvedantCertificate from '../achievements/itvedant.jpg.jpeg';
import athenuraCertificate from '../achievements/Athnura .jpg.png';

const Achievements = () => {
  const shouldReduceMotion = useReducedMotion();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentCertIndex, setCurrentCertIndex] = useState(0);
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "center center"]
  });

  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  const achievements = [
    {
      position: '1st Prize Winner',
      event: 'IT Vedant National Hackathon 2026',
      team: 'Code Crushers',
      project: 'SignalMind – AI Emergency Platform',
      description: 'Secured 1st Prize at the IT Vedant National Hackathon 2026 by engineering SignalMind—an AI-powered emergency communication and disaster response platform with Team Code Crushers.',
      year: '2026',
      icon: FaTrophy,
      accent: '#FFD700', // Gold
      certificate: itvedantCertificate,
      badge: '🏆',
    },
    {
      position: '2nd Runner-Up',
      event: 'Athenura Technologies Hackathon 2026',
      team: 'Code Crushers',
      project: 'KrishiMitra – AI Farmer Assistant',
      description: 'Secured 2nd Runner-Up at the Athenura Technologies Hackathon 2026 by developing KrishiMitra—an AI-powered farmer assistant providing crop recommendations, disease detection, and live market insights.',
      year: '2026',
      icon: FaMedal,
      accent: '#C0C0C0', // Silver
      certificate: athenuraCertificate,
      badge: '🥈',
    },
  ];

  return (
    <section 
      id="achievements" 
      className="relative overflow-hidden bg-[#020617] animate-theme-transition pt-20 pb-28 px-6 max-w-[1440px] mx-auto text-left"
    >
      {/* 1. Low-opacity grid pattern background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0" />

      {/* 2. Soft teal ambient background glow */}
      <div className="absolute top-1/3 left-1/4 w-[450px] h-[450px] rounded-full bg-[#14B8A6]/6 blur-[160px] pointer-events-none z-0" />
      <div className="absolute bottom-1/4 right-1/4 w-[450px] h-[450px] rounded-full bg-[#38E6B0]/5 blur-[160px] pointer-events-none z-0" />

      {/* 3. Floating decorative SVG hexagons */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-20">
        <motion.div 
          className="absolute top-[15%] left-[8%] w-16 h-16 text-[#38E6B0]"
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
          className="text-center space-y-2 max-w-3xl mx-auto"
        >
          <span className="px-3.5 py-1 bg-accent-primary/10 text-accent-primary border border-accent-primary/20 rounded-full text-[10px] font-space font-semibold uppercase tracking-widest inline-block">
            RECOGNITION & HONORS
          </span>
          <h2 className="font-orbitron font-extrabold text-[clamp(1.7rem,5vw,2.8rem)] text-text-primary tracking-tight leading-tight flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-center">
            <span className="whitespace-normal">Achievements &</span>
            <span className="bg-gradient-to-r from-[#38E6B0] to-[#22C55E] bg-clip-text text-transparent whitespace-normal">Hackathons</span>
          </h2>
          <p className="text-text-secondary font-space text-[clamp(0.9rem,1.8vw,1.05rem)] font-light leading-relaxed pt-1 max-w-xl mx-auto">
            National hackathon awards and competitive developer honors recognizing innovation and full-stack excellence.
          </p>
          <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-[#38E6B0] to-transparent mx-auto rounded-full mt-2" />
        </motion.div>

        {/* Timeline Grid Layout */}
        <div ref={containerRef} className="relative max-w-5xl mx-auto px-4">
          
          {/* Static gray timeline track */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-white/10 -translate-x-1/2" />

          {/* Growing vertical timeline connector line */}
          <motion.div 
            className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#38E6B0] via-[#22C55E] to-transparent -translate-x-1/2 origin-top"
            style={{ scaleY }}
          />

          <div className="space-y-12">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              const isEven = index % 2 === 0;

              return (
                <div 
                  key={index} 
                  className={`flex flex-col md:flex-row items-start relative ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  
                  {/* Timeline Badge Node - Glowing & Pulsing */}
                  <div className="absolute left-8 md:left-1/2 top-8 -translate-x-1/2 z-20 flex items-center justify-center">
                    <motion.div
                      className="w-11 h-11 rounded-full bg-[#0A111F]/90 border-2 border-[#38E6B0] flex items-center justify-center shadow-[0_0_15px_rgba(56,230,176,0.8)] cursor-pointer hover:scale-110 transition-transform duration-300"
                      onClick={() => {
                        setCurrentCertIndex(index);
                        setIsModalOpen(true);
                      }}
                      aria-label={`View ${achievement.event} Certificate`}
                      animate={{ 
                        boxShadow: [
                          '0 0 10px rgba(56,230,176,0.4)', 
                          '0 0 25px rgba(56,230,176,0.8)', 
                          '0 0 10px rgba(56,230,176,0.4)'
                        ] 
                      }}
                      transition={{ repeat: Infinity, duration: 3, delay: index * 0.4 }}
                    >
                      <Icon size={16} style={{ color: achievement.accent }} />
                    </motion.div>
                  </div>

                  {/* Spacer helper for timeline 2-column alignment */}
                  <div className="hidden md:block w-1/2" />

                  {/* Achievement Card Container with Alternating Entrance & Gradient Border */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -60 : 60, scale: 0.95 }}
                    whileInView={{ opacity: 1, x: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
                    className="w-full md:w-[46%] pl-16 md:pl-0"
                  >
                    <motion.div
                      whileHover={{ 
                        y: -10,
                        scale: 1.02,
                        transition: { type: "spring", stiffness: 350, damping: 18 }
                      }}
                      className="group relative rounded-[24px] overflow-hidden bg-gradient-to-br from-[#0F172A]/90 via-[#0A111F]/85 to-[#040810]/95 backdrop-blur-xl border border-[#34D399]/35 hover:border-[#38E6B0] shadow-[0_20px_50px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(255,255,255,0.12)] hover:shadow-[0_30px_80px_rgba(16,185,129,0.25)] transition-all duration-300 flex flex-col justify-between"
                    >
                      {/* Top Reflection Glare */}
                      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#38E6B0]/50 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                      {/* Certificate Image Frame */}
                      <div className="relative h-48 overflow-hidden bg-black/40 border-b border-white/10 p-3">
                        <div className="w-full h-full rounded-2xl overflow-hidden border border-white/10 group-hover:border-[#38E6B0]/50 shadow-md">
                          <img
                            src={achievement.certificate}
                            alt={`${achievement.event} Certificate`}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                          />
                        </div>
                        <span className="absolute top-5 right-5 text-2xl drop-shadow-lg group-hover:scale-110 transition-transform duration-300">
                          {achievement.badge}
                        </span>
                      </div>

                      {/* Info Body */}
                      <div className="p-6 md:p-7 space-y-4">
                        <div className="space-y-1">
                          <span 
                            className="font-orbitron font-extrabold text-xs uppercase tracking-wider flex items-center gap-1.5 text-[#FACC15] drop-shadow-[0_0_8px_rgba(250,204,21,0.4)]"
                          >
                            <FaTrophy size={13} />
                            <span>{achievement.position}</span>
                          </span>
                          <h3 className="font-orbitron font-extrabold text-xl md:text-2xl text-text-primary tracking-tight leading-snug group-hover:text-[#38E6B0] transition-colors duration-300">
                            {achievement.event}
                          </h3>
                        </div>

                        {/* Glass Badges for Team & Project */}
                        <div className="flex flex-wrap gap-2 pt-0.5">
                          <div className="px-3 py-1 bg-white/[0.04] border border-white/10 rounded-full font-space text-[10.5px] uppercase font-semibold text-[#38E6B0] flex items-center gap-1.5 shadow-sm">
                            <FaUsers size={11} className="text-[#38E6B0]" />
                            <span>{achievement.team}</span>
                          </div>
                          <div className="px-3 py-1 bg-white/[0.04] border border-white/10 rounded-full font-space text-[10.5px] uppercase font-semibold text-[#38E6B0] flex items-center gap-1.5 shadow-sm">
                            <FaLaptopCode size={11} className="text-[#38E6B0]" />
                            <span>{achievement.project}</span>
                          </div>
                        </div>

                        <p className="text-text-secondary font-space text-xs font-light leading-relaxed pt-1">
                          {achievement.description}
                        </p>

                        {/* View Certificate CTA Button */}
                        <div className="pt-2">
                          <motion.button
                            onClick={() => {
                              setCurrentCertIndex(index);
                              setIsModalOpen(true);
                            }}
                            whileHover={{ y: -2, scale: 1.02 }}
                            whileTap={{ scale: 0.96 }}
                            className="group/btn relative inline-flex items-center justify-center space-x-2 w-full py-3.5 px-6 bg-gradient-to-r from-[#22C55E] via-[#38E6B0] to-[#22C55E] bg-[length:200%_auto] text-[#020617] font-space font-extrabold text-xs uppercase tracking-wider rounded-[14px] border border-[#38E6B0]/60 shadow-[0_10px_30px_-5px_rgba(56,230,176,0.4)] hover:shadow-[0_20px_45px_rgba(56,230,176,0.65)] hover:border-[#38E6B0] transition-all duration-300 cursor-pointer overflow-hidden"
                          >
                            <span className="absolute inset-0 bg-gradient-to-tr from-white/20 via-transparent to-transparent opacity-60 group-hover/btn:opacity-100 transition-opacity duration-300 pointer-events-none" />
                            <FaEye size={13} className="relative z-10 group-hover/btn:rotate-12 transition-transform duration-300 text-[#020617]" />
                            <span className="relative z-10">View Certificate</span>
                          </motion.button>
                        </div>
                      </div>

                    </motion.div>
                  </motion.div>

                </div>
              );
            })}
          </div>

        </div>

      </div>

      <AnimatePresence>
        {isModalOpen && (
          <CertificateModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            certificates={achievements}
            currentIndex={currentCertIndex}
            setCurrentIndex={setCurrentCertIndex}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Achievements;
