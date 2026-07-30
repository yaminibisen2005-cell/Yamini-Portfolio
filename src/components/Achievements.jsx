import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTrophy, FaMedal, FaEye } from 'react-icons/fa';
import CertificateModal from './CertificateModal';
import itvedantCertificate from '../achievements/itvedant.jpg.jpeg';
import athenuraCertificate from '../achievements/Athnura .jpg.png';

const Achievements = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentCertIndex, setCurrentCertIndex] = useState(0);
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
    <section id="achievements" className="section">
      <h2 className="section-title">Achievements</h2>
      
      <div className="grid md:grid-cols-2 gap-8">
        {achievements.map((achievement, index) => {
          const Icon = achievement.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="glass-card overflow-hidden group"
              whileHover={{
                borderColor: 'rgba(0, 245, 195, 0.5)',
                boxShadow: '0 0 30px rgba(0, 245, 195, 0.2)',
                scale: 1.02,
              }}
            >
              {/* Certificate Image */}
              <div className="relative h-48 overflow-hidden">
                <motion.img
                  src={achievement.certificate}
                  alt={`${achievement.event} Certificate`}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background-card to-transparent opacity-70" />
                
                {/* Hackathon Badge */}
                <div className="absolute top-4 right-4 px-3 py-1 bg-background-card/90 backdrop-blur-sm rounded-full text-2xl border border-accent-primary/30">
                  {achievement.badge}
                </div>
              </div>

              <div className="p-6">
                {/* Position with Icon */}
                <div className="flex items-center gap-3 mb-4">
                  <div 
                    className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: `${achievement.accent}20`, border: `2px solid ${achievement.accent}` }}
                  >
                    <Icon size={20} style={{ color: achievement.accent }} />
                  </div>
                  <div>
                    <h3 
                      className="font-orbitron font-bold text-lg"
                      style={{ color: achievement.accent }}
                    >
                      {achievement.position}
                    </h3>
                    <span className="font-space text-text-secondary text-sm">{achievement.year}</span>
                  </div>
                </div>

                {/* Event */}
                <div className="mb-4">
                  <span className="font-space text-accent-primary text-sm font-semibold">
                    {achievement.event}
                  </span>
                </div>

                {/* Team */}
                <div className="mb-3">
                  <span className="font-space text-text-secondary text-xs">Team: </span>
                  <span className="font-space text-white text-sm font-medium">
                    {achievement.team}
                  </span>
                </div>

                {/* Project */}
                <div className="mb-4">
                  <span className="font-space text-text-secondary text-xs">Project: </span>
                  <span className="font-space text-white text-sm font-medium">
                    {achievement.project}
                  </span>
                </div>

                {/* Description */}
                <p className="text-text-secondary font-space text-sm leading-relaxed mb-6">
                  {achievement.description}
                </p>

                {/* View Certificate Button */}
                <button 
                  onClick={() => {
                    setCurrentCertIndex(index);
                    setIsModalOpen(true);
                  }}
                  className="btn-secondary w-full flex items-center justify-center gap-2 text-sm cursor-pointer"
                >
                  <FaEye />
                  <span>View Certificate</span>
                </button>
              </div>
            </motion.div>
          );
        })}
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
