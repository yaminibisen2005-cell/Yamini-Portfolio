import React, { useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaDownload, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const CertificateModal = ({ isOpen, onClose, certificates, currentIndex, setCurrentIndex }) => {
  const modalRef = useRef(null);

  const currentCert = certificates && certificates[currentIndex];

  const handleNext = useCallback(() => {
    if (certificates && certificates.length > 0) {
      setCurrentIndex((prev) => (prev + 1) % certificates.length);
    }
  }, [certificates, setCurrentIndex]);

  const handlePrev = useCallback(() => {
    if (certificates && certificates.length > 0) {
      setCurrentIndex((prev) => (prev - 1 + certificates.length) % certificates.length);
    }
  }, [certificates, setCurrentIndex]);

  // Disable scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Handle key events: Escape to close, Left/Right arrows to navigate
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && certificates && certificates.length > 1) {
        handleNext();
      } else if (e.key === 'ArrowLeft' && certificates && certificates.length > 1) {
        handlePrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, certificates, onClose, handleNext, handlePrev]);

  // Focus trap: put focus on the close button or modal container when opened
  useEffect(() => {
    if (isOpen && modalRef.current) {
      modalRef.current.focus();
    }
  }, [isOpen]);

  if (!isOpen || !currentCert) return null;

  const handleDownload = async () => {
    const fileUrl = currentCert.image || currentCert.certificate;
    const title = currentCert.title || currentCert.position || 'Certificate';
    
    try {
      const response = await fetch(fileUrl);
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      
      const extension = fileUrl.split('.').pop().split('?')[0] || 'png';
      link.setAttribute('download', `${title.replace(/\s+/g, '_')}_Certificate.${extension}`);
      document.body.appendChild(link);
      link.click();
      
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error('Download failed, falling back to direct download link:', error);
      const link = document.createElement('a');
      link.href = fileUrl;
      link.setAttribute('download', `${title}_Certificate`);
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background-dark/95 backdrop-blur-md">
      {/* Backdrop clickable area */}
      <div 
        className="absolute inset-0 cursor-default" 
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Container */}
      <motion.div
        ref={modalRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ duration: 0.4 }}
        className="relative z-10 w-full max-w-5xl bg-background-card/95 border border-white/8 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row md:max-h-[85vh] outline-none"
      >
        {/* Left Side: Image container */}
        <div className="relative flex-grow flex items-center justify-center bg-black/10 p-6 min-h-[300px] md:min-h-0">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentIndex}
              src={currentCert.image || currentCert.certificate}
              alt={currentCert.title || currentCert.position}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="max-w-full max-h-[50vh] md:max-h-[75vh] object-contain rounded-2xl"
            />
          </AnimatePresence>

          {/* Navigation Overlay Arrows */}
          {certificates && certificates.length > 1 && (
            <>
              <button
                onClick={handlePrev}
                className="absolute left-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background-card border border-white/8 text-accent-primary hover:bg-accent-primary hover:text-background-dark flex items-center justify-center transition-all duration-300 shadow-md cursor-pointer z-20"
                aria-label="Previous Certificate"
              >
                <FaChevronLeft size={14} />
              </button>
              <button
                onClick={handleNext}
                className="absolute right-6 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-background-card border border-white/8 text-accent-primary hover:bg-accent-primary hover:text-background-dark flex items-center justify-center transition-all duration-300 shadow-md cursor-pointer z-20"
                aria-label="Next Certificate"
              >
                <FaChevronRight size={14} />
              </button>
            </>
          )}
        </div>

        {/* Right Side: Information Panel */}
        <div className="p-8 flex flex-col justify-between w-full md:w-[350px] flex-shrink-0 border-t border-white/5 md:border-t-0 md:border-l border-white/5 bg-background-dark/30 font-space">
          <div>
            {/* Header info */}
            <div className="flex justify-between items-start mb-6">
              <span className="px-3.5 py-1 bg-background-card border border-white/8 text-accent-primary text-[10px] font-semibold rounded-full uppercase tracking-wider">
                {currentCert.logo || currentCert.badge || 'Cert'}
              </span>
              <button
                onClick={onClose}
                className="text-text-secondary hover:text-accent-primary transition-colors p-1 cursor-pointer"
                aria-label="Close modal"
              >
                <FaTimes size={18} />
              </button>
            </div>

            {/* Certificate Details */}
            <h3 id="modal-title" className="font-orbitron font-semibold text-xl text-white mb-2 leading-snug">
              {currentCert.title || currentCert.position}
            </h3>
            <p className="text-accent-primary text-sm font-semibold mb-2">
              {currentCert.issuer || currentCert.event}
            </p>
            {currentCert.project && (
              <div className="mb-3">
                <span className="text-text-secondary text-xs">Project: </span>
                <span className="text-white text-xs font-light">{currentCert.project}</span>
              </div>
            )}
            <p className="text-text-muted text-[10px] uppercase tracking-wider font-semibold mb-6">
              Issued: {currentCert.date || currentCert.year} {currentCert.year && currentCert.date !== currentCert.year ? `• ${currentCert.year}` : ''}
            </p>
          </div>

          {/* Action buttons */}
          <div className="space-y-4">
            <button
              onClick={handleDownload}
              className="btn-primary w-full flex items-center justify-center space-x-2 text-xs py-3 px-4 font-semibold cursor-pointer"
            >
              <FaDownload size={12} />
              <span>Download Certificate</span>
            </button>
            
            {/* Slide indicators */}
            {certificates && certificates.length > 1 && (
              <div className="flex justify-center items-center space-x-2 pt-2">
                {certificates.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === currentIndex 
                        ? 'bg-accent-primary w-3.5' 
                        : 'bg-white/10 hover:bg-white/20'
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default CertificateModal;
