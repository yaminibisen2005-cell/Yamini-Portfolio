import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEye } from 'react-icons/fa';
import CertificateModal from './CertificateModal';
import javaCertificate from '../certificate/eduskills-java.png';
import ibmCertificate from '../certificate/ibm.png';
import jsCertificate from '../certificate/javascript.png';
import reactCertificate from '../certificate/react.png';
import sqlCertificate from '../certificate/sql.png';
import webDevCertificate from '../certificate/web-development.png';

const sectionVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.25, 1, 0.5, 1],
      staggerChildren: 0.1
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

const Certificates = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentCertIndex, setCurrentCertIndex] = useState(0);

  const certificates = [
    {
      title: 'Java Full Stack Development Internship',
      issuer: 'EduSkills',
      year: '2024',
      date: 'June 2024',
      image: javaCertificate,
      logo: 'EduSkills',
      link: javaCertificate,
    },
    {
      title: 'Artificial Intelligence Fundamentals',
      issuer: 'IBM',
      year: '2024',
      date: 'May 2024',
      image: ibmCertificate,
      logo: 'IBM',
      link: ibmCertificate,
    },
    {
      title: 'Web Development Essentials',
      issuer: 'IT Vedant',
      year: '2024',
      date: 'April 2024',
      image: webDevCertificate,
      logo: 'IT Vedant',
      link: webDevCertificate,
    },
    {
      title: 'React Essentials',
      issuer: 'IT Vedant',
      year: '2024',
      date: 'March 2024',
      image: reactCertificate,
      logo: 'IT Vedant',
      link: reactCertificate,
    },
    {
      title: 'JavaScript Essentials',
      issuer: 'IT Vedant',
      year: '2024',
      date: 'February 2024',
      image: jsCertificate,
      logo: 'IT Vedant',
      link: jsCertificate,
    },
    {
      title: 'SQL Deep Dive',
      issuer: 'IT Vedant',
      year: '2026',
      date: 'May 2026',
      image: sqlCertificate,
      logo: 'IT Vedant',
      link: sqlCertificate,
    },
  ];

  return (
    <motion.section 
      id="certificates" 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-120px" }}
      variants={sectionVariants}
      className="section relative overflow-hidden bg-background-dark py-28"
    >
      <div className="relative z-10 space-y-16">
        
        {/* Section Header */}
        <motion.div className="section-subtitle-container" variants={itemVariants}>
          <span className="section-tagline">CREDENTIALS</span>
          <p className="section-tagline-desc">Verifications of verified technical skills.</p>
          <h2 className="section-title flex items-center gap-2 justify-center">
            <span>📜</span> Professional Certifications
          </h2>
          <div className="w-12 h-0.5 bg-gradient-to-r from-accent-primary to-accent-secondary mx-auto rounded-full mt-4" />
        </motion.div>
        
        {/* Grid Container */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto px-4 justify-items-center">
          {certificates.map((cert, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="glass-card overflow-hidden group w-full max-w-[370px] border border-divider flex flex-col justify-between"
              whileHover={{
                y: -4,
                borderColor: 'rgba(52, 211, 153, 0.125)',
                boxShadow: '0 8px 30px rgba(0, 0, 0, 0.2)',
              }}
              style={{ borderRadius: '20px' }}
            >
              {/* Certificate Preview Image */}
              <div className="relative h-56 overflow-hidden bg-black/10">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background-card via-transparent to-transparent opacity-80" />
                
                {/* Organization Logo Badge */}
                <div className="absolute top-4 left-4 px-3 py-1 bg-background-card/90 backdrop-blur-md rounded-full text-[10px] font-space font-semibold text-accent-primary border border-divider">
                  {cert.logo}
                </div>
              </div>

              {/* Certificate Info - Increased Padding */}
              <div className="p-8 flex flex-col justify-between flex-grow space-y-4">
                <div className="space-y-2">
                  <h3 className="font-orbitron font-semibold text-lg text-text-primary group-hover:text-accent-primary transition-colors leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-accent-primary font-space text-xs font-semibold">
                    {cert.issuer}
                  </p>
                  <p className="text-text-muted font-space text-[10px] uppercase tracking-wider font-semibold">
                    Issued: {cert.date} • {cert.year}
                  </p>
                </div>

                {/* Action Button */}
                <motion.button
                  onClick={() => {
                    setCurrentCertIndex(index);
                    setIsModalOpen(true);
                  }}
                  className="btn-primary flex items-center justify-center space-x-2 text-xs py-2.5 px-4 w-full cursor-pointer mt-2"
                  aria-label={`View ${cert.title} Certificate`}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  transition={{ duration: 0.2 }}
                >
                  <FaEye size={12} />
                  <span>View Certificate</span>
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
    </motion.section>
  );
};

export default Certificates;
