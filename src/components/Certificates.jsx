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
    <section id="certificates" className="section">
      <h2 className="section-title">Certificates</h2>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {certificates.map((cert, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="glass-card overflow-hidden group"
            whileHover={{
              y: -8,
              borderColor: 'rgba(0, 245, 195, 0.5)',
              boxShadow: '0 0 30px rgba(0, 245, 195, 0.2)',
            }}
            style={{ borderRadius: '18px' }}
          >
            {/* Certificate Preview Image */}
            <div className="relative h-56 overflow-hidden">
              <motion.img
                src={cert.image}
                alt={cert.title}
                className="w-full h-full object-cover"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.5 }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background-card to-transparent opacity-70" />
              
              {/* Organization Logo Badge */}
              <div className="absolute top-4 left-4 px-4 py-2 bg-background-card/90 backdrop-blur-sm rounded-full text-xs font-space text-accent-primary border border-accent-primary/30">
                {cert.logo}
              </div>
            </div>

            <div className="p-6">
              <h3 className="font-orbitron font-bold text-lg text-white mb-2">
                {cert.title}
              </h3>
              <p className="text-accent-primary font-space text-sm mb-1">
                {cert.issuer}
              </p>
              <p className="text-text-secondary font-space text-xs mb-4">
                Issued: {cert.date} • {cert.year}
              </p>

              {/* Action Button */}
              <motion.button
                onClick={() => {
                  setCurrentCertIndex(index);
                  setIsModalOpen(true);
                }}
                className="btn-primary flex items-center justify-center space-x-2 text-xs py-2.5 px-4 w-full cursor-pointer"
                aria-label={`View ${cert.title} Certificate`}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: '0 0 20px rgba(0, 245, 195, 0.5)',
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <FaEye size={14} />
                <span>View Certificate</span>
              </motion.button>
            </div>
          </motion.div>
        ))}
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
