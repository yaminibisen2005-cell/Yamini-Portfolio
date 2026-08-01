import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaRocket, FaTimes, FaStar } from 'react-icons/fa';

const WelcomeModal = ({ isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9990] flex items-center justify-center p-4 overflow-y-auto">
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
            onClick={onClose}
            className="fixed inset-0 bg-[#020617]/80 backdrop-blur-md cursor-pointer"
          />

          {/* Modal Container with 90vw / 88vh bounds and scroll support */}
          <motion.div
            initial={{ scale: 0.82, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0, y: 15 }}
            transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
            className="relative w-[90vw] max-w-lg max-h-[88vh] bg-[#0A111F]/95 border border-[#34D399]/40 rounded-[24px] sm:rounded-[28px] p-5 sm:p-8 shadow-[0_0_60px_rgba(56,230,176,0.22)] backdrop-blur-xl z-10 text-left overflow-y-auto group my-auto"
          >
            {/* Top Light Sweep Reflection Bar */}
            <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-[#38E6B0] to-transparent opacity-80" />

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 sm:top-5 sm:right-5 w-8 h-8 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center text-text-secondary hover:text-white hover:border-[#38E6B0] transition-colors duration-300 cursor-pointer z-20"
              aria-label="Close modal"
            >
              <FaTimes size={13} />
            </button>

            {/* Welcome Badge */}
            <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 bg-[#38E6B0]/10 border border-[#38E6B0]/30 rounded-full text-[#38E6B0] font-space text-[10px] sm:text-xs font-semibold uppercase tracking-wider mb-3 sm:mb-4 shadow-[0_0_15px_rgba(56,230,176,0.15)] pr-8 sm:pr-3.5">
              <FaStar size={11} className="text-[#38E6B0] animate-pulse flex-shrink-0" />
              <span className="truncate">👋 Welcome to My Portfolio</span>
            </div>

            {/* Title & Role */}
            <div className="space-y-1 mb-3 sm:mb-4">
              <h3 className="font-orbitron font-extrabold text-xl sm:text-2xl md:text-3xl text-white tracking-tight leading-tight">
                Hi, I'm Yamini Bisen
              </h3>
              <p className="font-space font-semibold text-xs sm:text-sm text-[#38E6B0]">
                Frontend Developer Intern @ Athenura Technologies
              </p>
            </div>

            {/* Description */}
            <p className="font-space text-xs sm:text-sm text-text-secondary leading-relaxed font-light mb-5 sm:mb-6">
              Explore my production-ready full stack projects, professional certifications, hackathon achievements, and frontend development experience.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <motion.button
                onClick={onClose}
                className="flex-1 inline-flex items-center justify-center space-x-2.5 h-11 sm:h-12 px-5 bg-gradient-to-r from-[#34D399] to-[#10B981] text-[#020617] font-space font-extrabold text-xs uppercase tracking-wider rounded-xl border border-[#38E6B0]/60 shadow-[0_10px_30px_-5px_rgba(56,230,176,0.4)] hover:shadow-[0_15px_35px_rgba(56,230,176,0.6)] transition-all duration-300 cursor-pointer"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                <FaRocket size={13} />
                <span>Explore Portfolio</span>
              </motion.button>

              <motion.button
                onClick={onClose}
                className="inline-flex items-center justify-center h-11 sm:h-12 px-5 bg-white/[0.04] text-text-primary hover:text-[#38E6B0] border border-white/15 hover:border-[#38E6B0] font-space font-semibold text-xs uppercase tracking-wider rounded-xl transition-all duration-300 cursor-pointer"
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                Close
              </motion.button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default WelcomeModal;
