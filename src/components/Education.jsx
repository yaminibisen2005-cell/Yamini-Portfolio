import { useState, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { 
  FaGraduationCap, 
  FaUniversity, 
  FaCalendarAlt, 
  FaMapMarkerAlt, 
  FaStar, 
  FaBookOpen, 
  FaCertificate 
} from 'react-icons/fa';

// Premium Card Component with 3D Mouse Tilt and Coordinated Hover States
const PremiumCard = ({ edu, index, isFullWidth = false }) => {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const shouldReduceMotion = useReducedMotion();

  const handleMouseMove = (e) => {
    if (shouldReduceMotion) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    // Map to maximum 2 degrees rotation
    const rX = -(mouseY / (height / 2)) * 2;
    const rY = (mouseX / (width / 2)) * 2;
    setTilt({ x: rY, y: rX });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  // Accent mapping for B.Tech, HSC, SSC
  const configs = [
    {
      primary: '#34D399', // Emerald
      glow: 'rgba(52, 211, 153, 0.15)',
      gradient: 'from-[#34D399] via-[#6EE7B7] to-transparent',
      bgGlow: 'bg-[#34D399]/10 border-[#34D399]/20 text-[#34D399]',
      textAccent: 'text-[#34D399]',
      iconBg: 'bg-[#34D399]/5 border-[#34D399]/15'
    },
    {
      primary: '#60A5FA', // Soft Blue
      glow: 'rgba(96, 165, 250, 0.15)',
      gradient: 'from-[#60A5FA] via-[#93C5FD] to-transparent',
      bgGlow: 'bg-[#60A5FA]/10 border-[#60A5FA]/20 text-[#60A5FA]',
      textAccent: 'text-[#60A5FA]',
      iconBg: 'bg-[#60A5FA]/5 border-[#60A5FA]/15'
    },
    {
      primary: '#C084FC', // Soft Purple
      glow: 'rgba(192, 132, 252, 0.15)',
      gradient: 'from-[#C084FC] via-[#E9D5FF] to-transparent',
      bgGlow: 'bg-[#C084FC]/10 border-[#C084FC]/20 text-[#C084FC]',
      textAccent: 'text-[#C084FC]',
      iconBg: 'bg-[#C084FC]/5 border-[#C084FC]/15'
    }
  ];

  const cfg = configs[index] || configs[0];

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.97 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
        delay: index * 0.15
      }
    }
  };

  // Coordinated hover variants for circular icon containers
  const circularIconVariants = {
    hover: {
      rotate: -3,
      scale: 1.05,
      borderColor: cfg.primary,
      boxShadow: `0 0 12px ${cfg.glow}`,
      transition: { duration: 0.3 }
    }
  };

  const HeroIcon = edu.icon;

  return (
    <motion.div
      ref={cardRef}
      custom={index}
      variants={cardVariants}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover="hover"
      animate={shouldReduceMotion ? {} : {
        rotateX: tilt.y,
        rotateY: tilt.x
      }}
      transition={{ type: 'spring', stiffness: 200, damping: 15, mass: 0.1 }}
      style={{
        transformStyle: "preserve-3d",
        borderRadius: '24px'
      }}
      className={`glass-card border border-divider p-8 md:p-10 shadow-lg relative w-full flex flex-col justify-between cursor-pointer transition-colors duration-500 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] ${
        isFullWidth ? 'md:col-span-2' : ''
      }`}
    >
      {/* Left Edge Gradient Accent Strip */}
      <div className={`absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b ${cfg.gradient} rounded-l-[24px]`} />

      {/* 3D container elements inside card */}
      <div style={{ transform: "translateZ(10px)", transformStyle: "preserve-3d" }}>
        {isFullWidth ? (
          /* B.Tech Featured Card Layout */
          <div className="grid md:grid-cols-[58%_38%] gap-6 md:gap-8 items-start text-left" style={{ transformStyle: "preserve-3d" }}>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className={`text-[10px] font-space font-bold uppercase tracking-wider ${cfg.bgGlow} px-2.5 py-1 rounded-full flex items-center gap-1.5`}>
                  <FaCalendarAlt size={10} />
                  <span>{edu.duration}</span>
                </span>
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-[10px] font-space text-green-400 font-bold uppercase tracking-wider font-semibold">
                  {edu.status}
                </span>
              </div>

              {/* Title with circular cap icon on left */}
              <div className="flex flex-col sm:flex-row gap-4 sm:items-center mb-4">
                <motion.div 
                  variants={circularIconVariants}
                  className={`w-12 h-12 rounded-full ${cfg.iconBg} flex items-center justify-center text-accent-primary flex-shrink-0 shadow-[0_0_12px_rgba(52,211,153,0.15)] border border-accent-primary/20`}
                >
                  <HeroIcon size={22} className={cfg.textAccent} />
                </motion.div>
                <div>
                  <h3 className="font-orbitron font-extrabold text-xl md:text-2xl text-text-primary leading-tight">
                    {edu.degree}
                  </h3>
                </div>
              </div>
              
              {/* Detailed Icon Rows */}
              <div className="space-y-2 pt-1">
                <div className="flex items-center gap-2.5 text-text-secondary">
                  <FaUniversity size={13} className={`${cfg.textAccent}/70`} />
                  <span className="text-xs font-space font-normal">{edu.institution}</span>
                </div>
                <div className="flex items-center gap-2.5 text-text-secondary">
                  <FaMapMarkerAlt size={13} className={`${cfg.textAccent}/70`} />
                  <span className="text-xs font-space font-normal">{edu.location}</span>
                </div>
              </div>

              {edu.cgpa && (
                <div className={`inline-flex items-center gap-1.5 px-3 py-1 ${cfg.iconBg} border border-divider text-text-primary text-xs font-semibold rounded-full font-mono mt-1`}>
                  <FaStar size={11} className={cfg.textAccent} />
                  <span>CGPA: {edu.cgpa}</span>
                </div>
              )}
            </div>
            
            <div className="space-y-4 border-t md:border-t-0 md:border-l border-divider/60 pt-4 md:pt-0 md:pl-6 flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center gap-2 mb-3 text-text-primary">
                  <FaBookOpen size={12} className={cfg.textAccent} />
                  <h4 className="font-space font-semibold text-[10px] uppercase tracking-widest">
                    Coursework
                  </h4>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {edu.coursework.map((course, cIdx) => (
                    <motion.span
                      key={cIdx}
                      whileHover={{ 
                        y: -2, 
                        borderColor: cfg.primary, 
                        boxShadow: `0 4px 12px ${cfg.glow}`, 
                        color: 'var(--color-text-primary)' 
                      }}
                      className="px-2.5 py-1 bg-background-dark/50 border border-divider text-text-secondary rounded-lg text-[10px] font-space transition-all duration-300"
                    >
                      {course}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* HSC & SSC Compact Card Layout with Circular Icon */
          <div className="space-y-4 text-left" style={{ transformStyle: "preserve-3d" }}>
            <div className="flex justify-between items-center">
              <span className={`text-[10px] font-space font-bold uppercase tracking-wider ${cfg.bgGlow} px-2.5 py-1 rounded-full flex items-center gap-1.5`}>
                <FaCalendarAlt size={10} />
                <span>{edu.duration}</span>
              </span>
              <span className="text-[10px] font-space text-text-muted font-normal uppercase tracking-wider">
                {edu.status}
              </span>
            </div>
            
            {/* Title with circular icon on left */}
            <div className="flex flex-col sm:flex-row gap-3.5 sm:items-center mb-2">
              <motion.div 
                variants={circularIconVariants}
                className={`w-10 h-10 rounded-full ${cfg.iconBg} flex items-center justify-center flex-shrink-0 shadow-[0_0_10px_rgba(0,0,0,0.05)] border border-divider`}
              >
                <HeroIcon size={18} className={cfg.textAccent} />
              </motion.div>
              <div>
                <h3 className="font-orbitron font-bold text-base text-text-primary leading-tight">
                  {edu.degree}
                </h3>
              </div>
            </div>

            {/* Detailed Icon Rows */}
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center gap-2 text-text-secondary">
                <FaUniversity size={12} className={`${cfg.textAccent}/70`} />
                <span className="text-[11px] font-space font-normal">{edu.institution}</span>
              </div>
              <div className="flex items-center gap-2 text-text-secondary">
                <FaMapMarkerAlt size={12} className={`${cfg.textAccent}/70`} />
                <span className="text-[11px] font-space font-normal">{edu.location}</span>
              </div>
            </div>

            {edu.percentage && (
              <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 ${cfg.iconBg} border border-divider text-text-primary text-[10px] font-semibold rounded-full font-mono`}>
                <FaStar size={9} className={cfg.textAccent} />
                <span>Percentage: {edu.percentage}</span>
              </span>
            )}

            <div className="pt-3 border-t border-divider/60">
              <div className="flex items-center gap-1.5 mb-2 text-text-primary">
                <FaBookOpen size={11} className={cfg.textAccent} />
                <span className="text-[9px] font-space font-semibold uppercase tracking-wider">Coursework</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {edu.coursework.map((course, cIdx) => (
                  <motion.span
                    key={cIdx}
                    whileHover={{ 
                      y: -2, 
                      borderColor: cfg.primary, 
                      boxShadow: `0 4px 12px ${cfg.glow}`, 
                      color: 'var(--color-text-primary)' 
                    }}
                    className="px-2 py-0.5 bg-background-dark/50 border border-divider text-text-secondary rounded-lg text-[9px] font-space transition-all duration-300"
                  >
                    {course}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

const Education = () => {

  const education = [
    {
      degree: 'Bachelor of Computer Science Engineering',
      institution: 'Tulsiramji Gaikwad Patil College',
      location: 'Nagpur, Maharashtra, India',
      duration: '2023 – Present',
      cgpa: '9.68',
      status: 'Currently Pursuing',
      icon: FaGraduationCap,
      coursework: ['Data Structures', 'Java', 'DBMS', 'Operating Systems', 'Computer Networks', 'Algorithms']
    },
    {
      degree: 'Higher Secondary Certificate (HSC)',
      institution: 'Maharashtra State Board',
      location: 'Nagpur, Maharashtra, India',
      duration: '2023',
      percentage: '69.30%',
      status: 'Completed',
      icon: FaCertificate,
      coursework: ['Physics', 'Chemistry', 'Mathematics', 'Computer Science']
    },
    {
      degree: 'Secondary School Certificate (SSC)',
      institution: 'Maharashtra State Board',
      location: 'Nagpur, Maharashtra, India',
      duration: '2021',
      percentage: '94.60%',
      status: 'Completed',
      icon: FaBookOpen,
      coursework: ['Mathematics', 'Science', 'Social Sciences']
    },
  ];

  // Cinematic 3D entrance transition variants
  const section3DVariants = {
    hidden: {
      scale: 1.25,
      z: 350,
      y: 120,
      opacity: 0,
      filter: "blur(16px)"
    },
    visible: {
      scale: 1,
      z: 0,
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: {
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1] // Apple/Linear ease
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
    }
  };

  return (
    <motion.section 
      id="education" 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.25 }}
      variants={section3DVariants}
      className="relative overflow-hidden bg-background-dark animate-theme-transition pt-16 pb-24 px-6 max-w-[1400px] mx-auto text-center"
      style={{
        perspective: "1800px",
        transformStyle: "preserve-3d"
      }}
    >
      {/* Background light gradients consistent with visual theme */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-[#34D399]/4 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-[#6EE7B7]/3 blur-[100px] pointer-events-none" />

      {/* Noise texture overlay */}
      <div className="absolute inset-0 pointer-events-none z-0" style={{
        opacity: 0.02,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
      }} />

      <div className="relative z-10 space-y-10">
        
        {/* Section Header */}
        <motion.div className="section-subtitle-container" variants={itemVariants}>
          <span className="px-3.5 py-1 bg-accent-primary/10 text-accent-primary border border-accent-primary/20 rounded-full text-[10px] font-space font-semibold uppercase tracking-widest inline-block mb-3">
            ACADEMICS
          </span>
          <h2 className="font-orbitron font-extrabold text-4xl sm:text-5xl text-text-primary tracking-tight leading-none mb-3">
            Education Journey
          </h2>
          <p className="text-text-secondary font-space text-sm leading-relaxed max-w-xl mx-auto font-normal">
            Formal engineering education, continuous learning, and academic achievements.
          </p>
          <div className="w-12 h-0.5 bg-gradient-to-r from-accent-primary to-accent-secondary mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Recruiter-focused Grid layout */}
        <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-2 gap-6 relative z-10" style={{ transformStyle: "preserve-3d" }}>
          {/* B.Tech card (spans full width on desktop) */}
          <PremiumCard edu={education[0]} index={0} isFullWidth={true} />

          {/* HSC & SSC cards (side by side on desktop) */}
          <PremiumCard edu={education[1]} index={1} isFullWidth={false} />
          <PremiumCard edu={education[2]} index={2} isFullWidth={false} />
        </div>

      </div>
    </motion.section>
  );
};

export default Education;
