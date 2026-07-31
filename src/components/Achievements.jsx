import { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { FaTrophy, FaMedal, FaEye } from 'react-icons/fa';
import CertificateModal from './CertificateModal';
import itvedantCertificate from '../achievements/itvedant.jpg.jpeg';
import athenuraCertificate from '../achievements/Athnura .jpg.png';

const sectionVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.25, 1, 0.5, 1],
      staggerChildren: 0.15
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 1, 0.5, 1]
    }
  }
};

const Achievements = () => {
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
      event: 'IT Vedant Hackathon 2026',
      team: 'Code Crushers',
      project: 'SignalMind – AI-Powered Emergency Communication & Disaster Response Platform',
      description: 'Won 1st Prize at the IT Vedant Hackathon 2026 by building SignalMind, an AI-powered emergency communication and disaster response platform with Team Code Crushers.',
      year: '2026',
      icon: FaTrophy,
      accent: '#FFD700', // Gold
      certificate: itvedantCertificate,
      badge: '🏆',
    },
    {
      position: '2nd Runner-Up',
      event: 'Athenura Hackathon 2026',
      team: 'Code Crushers',
      project: 'KrishiMitra – AI-Powered Farmer Assistant',
      description: 'Secured 2nd Runner-Up at the Athenura Hackathon 2026 by developing KrishiMitra, an AI-powered farmer assistant that provides crop recommendations, weather forecasting, disease detection, and market price insights.',
      year: '2026',
      icon: FaMedal,
      accent: '#C0C0C0', // Silver
      certificate: athenuraCertificate,
      badge: '🥈',
    },
  ];

  return (
    <motion.section 
      id="achievements" 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-120px" }}
      variants={sectionVariants}
      className="section relative overflow-hidden bg-background-dark py-28"
    >
      <div className="relative z-10 space-y-16">
        
        {/* Section Header */}
        <motion.div className="section-subtitle-container" variants={itemVariants}>
          <span className="section-tagline">RECOGNITION</span>
          <p className="section-tagline-desc">National hackathons and developer honors.</p>
          <h2 className="section-title flex items-center gap-2 justify-center">
            <span>🏆</span> Achievements & Hackathons
          </h2>
          <div className="w-12 h-0.5 bg-gradient-to-r from-accent-primary to-accent-secondary mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Timeline Grid layout */}
        <div ref={containerRef} className="relative max-w-4xl mx-auto px-4">
          
          {/* Static gray timeline track */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[2px] bg-white/5 -translate-x-1/2" />

          {/* Growing vertical timeline connector line */}
          <motion.div 
            className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[2px] bg-accent-primary -translate-x-1/2 origin-top"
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
                  
                  {/* Timeline Badge Node - Pulsing softly */}
                  <div className="absolute left-8 md:left-1/2 top-6 -translate-x-1/2 z-20 flex items-center justify-center">
                    <motion.div
                      className="w-10 h-10 rounded-full bg-background-card border border-divider flex items-center justify-center shadow-md cursor-pointer hover:border-accent-primary/50 transition-colors"
                      onClick={() => {
                        setCurrentCertIndex(index);
                        setIsModalOpen(true);
                      }}
                      aria-label={`View ${achievement.event} Certificate`}
                      animate={{ 
                        boxShadow: [
                          '0 0 0 0px rgba(52,211,153,0.1)', 
                          '0 0 0 6px rgba(52,211,153,0)', 
                          '0 0 0 0px rgba(52,211,153,0)'
                        ] 
                      }}
                      transition={{ repeat: Infinity, duration: 3, delay: index * 0.5 }}
                    >
                      <Icon size={14} style={{ color: achievement.accent }} />
                    </motion.div>
                  </div>

                  {/* Spacer helper for timeline alignment */}
                  <div className="hidden md:block w-1/2" />

                  {/* Achievement Card Wrapper */}
                  <motion.div
                    variants={itemVariants}
                    className="w-full md:w-[45%] pl-16 md:pl-0"
                  >
                    <motion.div
                      whileHover={{ 
                        y: -4,
                        borderColor: 'rgba(52, 211, 153, 0.125)',
                        boxShadow: '0 8px 30px rgba(0, 0, 0, 0.2)',
                      }}
                      className="glass-card overflow-hidden border border-divider rounded-3xl flex flex-col justify-between"
                    >
                      {/* Image panel with badge */}
                      <div className="relative h-44 overflow-hidden bg-black/15 border-b border-divider">
                        <img
                          src={achievement.certificate}
                          alt={`${achievement.event} Certificate`}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background-card/90 to-transparent" />
                        <span className="absolute top-4 right-4 text-2xl drop-shadow-md">
                          {achievement.badge}
                        </span>
                      </div>

                      {/* Info body - Increased Padding */}
                      <div className="p-6 md:p-8 space-y-4">
                        <div>
                          <span 
                            className="font-orbitron font-extrabold text-sm tracking-wide block mb-1"
                            style={{ color: achievement.accent }}
                          >
                            {achievement.position}
                          </span>
                          <h3 className="font-space font-semibold text-text-primary text-base leading-snug">
                            {achievement.event}
                          </h3>
                        </div>

                        <div className="space-y-1.5 text-xs font-space font-light text-text-secondary">
                          <div>
                            <span className="text-text-primary font-medium">Team:</span> {achievement.team}
                          </div>
                          <div>
                            <span className="text-text-primary font-medium">Project:</span> {achievement.project}
                          </div>
                        </div>

                        <p className="text-text-secondary font-space text-[11px] leading-relaxed font-light">
                          {achievement.description}
                        </p>

                        {/* Action view button */}
                        <button
                          onClick={() => {
                            setCurrentCertIndex(index);
                            setIsModalOpen(true);
                          }}
                          className="btn-secondary w-full flex items-center justify-center gap-2 text-xs py-2.5 rounded-xl cursor-pointer"
                        >
                          <FaEye size={12} />
                          <span>View Certificate</span>
                        </button>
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
    </motion.section>
  );
};

export default Achievements;
