import { useState, useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { 
  FaJava, 
  FaReact, 
  FaGithub, 
  FaGitAlt, 
  FaServer 
} from 'react-icons/fa';
import { SiSpringboot, SiTailwindcss } from 'react-icons/si';

// High-performance requestAnimationFrame counter
const Counter = ({ target, suffix = "", duration = 1.5, trigger = false }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) {
      setCount(0);
      return;
    }
    
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
      const current = Math.floor(progress * target);
      setCount(current);
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };
    window.requestAnimationFrame(step);
  }, [target, duration, trigger]);

  return <span>{count}{suffix}</span>;
};

// Skill badge wrapper with parent-hover coordinated icon rotation
const SkillPill = ({ icon: Icon, text, customIdx, variants, color }) => {
  const shouldReduceMotion = useReducedMotion();

  const iconVariants = {
    hover: { rotate: 15, transition: { duration: 0.3 } }
  };

  return (
    <motion.span
      custom={customIdx}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      whileHover="hover"
      animate={shouldReduceMotion ? {} : {
        y: [0, -4, 0]
      }}
      transition={{
        y: {
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: customIdx * 0.15
        }
      }}
      className="px-3.5 py-1.5 bg-accent-primary/5 text-accent-primary border border-divider rounded-full text-[11px] font-space font-semibold uppercase tracking-wider flex items-center gap-1.5 hover:bg-accent-primary/10 transition-all duration-300 cursor-default"
      style={{
        transformStyle: "preserve-3d"
      }}
    >
      <motion.div variants={iconVariants} className="flex items-center justify-center">
        <Icon size={12} style={{ color }} />
      </motion.div>
      <span>{text}</span>
    </motion.span>
  );
};

const About = () => {
  const shouldReduceMotion = useReducedMotion();
  const [inView, setInView] = useState(false);

  const containerRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (shouldReduceMotion) return;
    const rect = containerRef.current.getBoundingClientRect();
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

  const timelineItems = [
    { title: 'Student', desc: 'Computer Science Engineering Student (Nagpur University)' },
    { title: 'Java Full Stack', desc: 'Proficient in Java Core, OOP design patterns, and Spring pipelines' },
    { title: 'Frontend Developer', desc: 'Internship at Athenura Technologies creating highly interactive UIs' },
    { title: 'Hackathon Winner', desc: '1st Prize at IT Vedant Hackathon & 2nd Runner-Up at Athenura' },
    { title: 'Future Software Engineer', desc: 'Building next-generation, high-performance web systems' }
  ];

  const skills = [
    { name: 'Java', icon: FaJava, color: '#007396' },
    { name: 'Spring Boot', icon: SiSpringboot, color: '#6DB33F' },
    { name: 'React', icon: FaReact, color: '#61DAFB' },
    { name: 'MySQL', icon: FaServer, color: '#4479A1' },
    { name: 'REST API', icon: FaServer, color: '#10B981' },
    { name: 'Git', icon: FaGitAlt, color: '#F05032' },
    { name: 'GitHub', icon: FaGithub, color: '#FFFFFF' },
    { name: 'Tailwind', icon: SiTailwindcss, color: '#38BDF8' }
  ];

  const stats = [
    { target: 8, suffix: '+', label: 'Projects' },
    { target: 3, suffix: '+', label: 'Certificates' },
    { target: 2, suffix: '', label: 'Hackathon Awards' },
    { target: 100, suffix: '%', label: 'Passion' }
  ];

  // Section Entrance Variants
  const sectionVariants = {
    hidden: { opacity: 0.8 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12
      }
    }
  };

  // Heading Animation
  const headerVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    }
  };

  // Ultra-Premium 3D Zoom Out Entrance Variants
  const aboutCardVariants = {
    hidden: {
      scale: 1.35,
      rotateX: 12,
      rotateY: 3,
      z: 500,
      y: 120,
      opacity: 0,
      filter: "blur(18px)",
      boxShadow: "0 30px 100px rgba(52, 211, 153, 0.22), 0 0 40px rgba(52, 211, 153, 0.12)"
    },
    visible: {
      scale: 1,
      rotateX: 0,
      rotateY: 0,
      z: 0,
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      boxShadow: "0 15px 40px rgba(0, 0, 0, 0.25), 0 0 4px rgba(52, 211, 153, 0.03)",
      transition: {
        duration: 1.0,
        ease: [0.22, 1, 0.36, 1] // Apple/Linear/Awwwards ease
      }
    }
  };

  // Timeline list item stagger
  const timelineItemVariants = {
    hidden: { opacity: 0, x: -15 },
    visible: (idx) => ({
      opacity: 1,
      x: 0,
      transition: { duration: 0.5, delay: 0.3 + idx * 0.12, ease: [0.22, 1, 0.36, 1] }
    })
  };

  // Skill pills entrance & hover states
  const pillVariants = {
    hidden: { opacity: 0, scale: 0.85, y: 10 },
    visible: (i) => ({
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 260,
        damping: 16,
        delay: 0.4 + i * 0.06
      }
    }),
    hover: {
      scale: 1.05,
      borderColor: 'var(--color-accent-primary)',
      boxShadow: '0 4px 15px rgba(52, 211, 153, 0.15)',
      transition: { duration: 0.3 }
    }
  };

  return (
    <motion.section 
      id="about" 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.25 }}
      onViewportEnter={() => setInView(true)}
      onViewportLeave={() => setInView(false)}
      variants={sectionVariants}
      className="relative overflow-hidden bg-background-dark animate-theme-transition pt-20 pb-28 px-6 max-w-[1400px] mx-auto text-center"
      style={{
        perspective: "1800px",
        transformStyle: "preserve-3d"
      }}
    >
      {/* Background ambient light gradients */}
      <div className="absolute top-1/3 left-10 w-96 h-96 rounded-full bg-[#34D399]/4 blur-[130px] pointer-events-none animate-pulse" style={{ animationDuration: '8s' }} />
      <div className="absolute bottom-1/4 right-10 w-[400px] h-[400px] rounded-full bg-[#6EE7B7]/3 blur-[140px] pointer-events-none animate-pulse" style={{ animationDuration: '10s' }} />

      {/* Floating blurred ambient orbs */}
      <motion.div 
        className="absolute top-10 right-20 w-4 h-4 rounded-full bg-[#34D399]/15 blur-[2px] pointer-events-none"
        animate={shouldReduceMotion ? {} : { y: [0, -15, 0], x: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute bottom-10 left-20 w-3 h-3 rounded-full bg-[#6EE7B7]/10 blur-[1.5px] pointer-events-none"
        animate={shouldReduceMotion ? {} : { y: [0, 12, 0], x: [0, -8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      {/* Noise overlay texture */}
      <div className="absolute inset-0 pointer-events-none z-0" style={{
        opacity: 0.02,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
      }} />

      <div className="relative z-10 space-y-6">
        {/* Compact Premium Heading */}
        <motion.div className="section-subtitle-container relative inline-block w-full" variants={headerVariants}>
          <span className="px-3.5 py-1 bg-accent-primary/10 text-accent-primary border border-accent-primary/20 rounded-full text-[10px] font-space font-semibold uppercase tracking-widest inline-block mb-3">
            GET TO KNOW ME
          </span>
          <h2 className="font-orbitron font-extrabold text-4xl sm:text-5xl text-text-primary tracking-tight leading-none mb-2 relative z-10 flex items-center justify-center gap-2">
            <span>About</span>
            <span className="bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent">Me</span>
          </h2>
          
          {/* Thin animated emerald underline */}
          <motion.div 
            className="h-[1px] bg-gradient-to-r from-transparent via-accent-primary to-transparent mx-auto mt-2"
            initial={{ width: 0 }}
            whileInView={{ width: 90 }}
            viewport={{ once: false }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Subtle glowing particles around the heading */}
          <div className="absolute inset-0 pointer-events-none z-0">
            <div className="absolute top-0 left-[35%] w-1.5 h-1.5 rounded-full bg-accent-primary/30 blur-[0.5px] animate-pulse" />
            <div className="absolute bottom-2 right-[35%] w-1.5 h-1.5 rounded-full bg-accent-secondary/20 blur-[0.5px] animate-pulse" />
          </div>
        </motion.div>

        {/* Unified Premium Glassmorphism Container (90% width / max-w-6xl) with dynamic 2-deg tilt */}
        <motion.div 
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          variants={aboutCardVariants}
          animate={shouldReduceMotion ? "visible" : {
            rotateX: tilt.y,
            rotateY: tilt.x,
            boxShadow: inView 
              ? [
                  "0 15px 40px rgba(0, 0, 0, 0.25), 0 0 4px rgba(52, 211, 153, 0.03)",
                  "0 15px 40px rgba(0, 0, 0, 0.25), 0 0 16px rgba(52, 211, 153, 0.09)",
                  "0 15px 40px rgba(0, 0, 0, 0.25), 0 0 4px rgba(52, 211, 153, 0.03)"
                ]
              : "0 15px 40px rgba(0, 0, 0, 0.25), 0 0 4px rgba(52, 211, 153, 0.03)"
          }}
          style={{ 
            borderRadius: '28px',
            transformStyle: "preserve-3d"
          }}
          transition={shouldReduceMotion ? {} : {
            boxShadow: {
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut"
            },
            rotateX: { type: 'spring', stiffness: 200, damping: 15, mass: 0.1 },
            rotateY: { type: 'spring', stiffness: 200, damping: 15, mass: 0.1 }
          }}
          className="max-w-6xl w-[90%] mx-auto border border-divider hover:border-accent-primary/20 bg-background-card/25 backdrop-blur-xl p-8 md:p-12 shadow-2xl relative overflow-hidden flex flex-col gap-10 transition-colors duration-500 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]"
        >
          {/* Two-Column Responsive Layout */}
          <div className="grid lg:grid-cols-[57%_38%] gap-8 lg:gap-12 items-start text-left" style={{ transformStyle: "preserve-3d" }}>
            
            {/* LEFT Column (60% equivalent) */}
            <div className="space-y-8" style={{ transform: "translateZ(15px)", transformStyle: "preserve-3d" }}>
              <div className="space-y-4">
                <h3 className="font-orbitron font-bold text-lg text-text-primary uppercase tracking-wide">
                  My Journey
                </h3>
                <p className="text-text-secondary font-space text-sm leading-relaxed font-normal">
                  I am a software developer specialized in designing high-performance backend pipelines and responsive frontends. Leveraging Java, Spring Boot, and React, I focus on building scalable, resource-efficient web applications with clean architecture.
                </p>
              </div>

              {/* Animated Vertical Timeline */}
              <div className="relative pl-6 border-l border-divider/60 space-y-6">
                {/* Animated line drawing from top to bottom */}
                <motion.div 
                  className="absolute left-0 top-0 w-[1px] bg-gradient-to-b from-accent-primary to-accent-secondary origin-top"
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, ease: "easeInOut", delay: 0.2 }}
                  style={{ height: '100%' }}
                />

                {timelineItems.map((item, idx) => (
                  <div key={idx} className="relative pl-6">
                    {/* Glowing, Pulsing Node dot */}
                    <div className="absolute left-0 top-2 -translate-x-1/2 z-10 flex items-center justify-center">
                      <motion.div 
                        className="w-2.5 h-2.5 rounded-full bg-background-dark border-2 border-accent-primary"
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        animate={shouldReduceMotion ? {} : {
                          boxShadow: [
                            '0 0 0 0px rgba(52,211,153,0.4)', 
                            '0 0 0 8px rgba(52,211,153,0)', 
                            '0 0 0 0px rgba(52,211,153,0)'
                          ]
                        }}
                        transition={shouldReduceMotion ? {
                          type: "spring", stiffness: 300, damping: 15, delay: 0.3 + idx * 0.12
                        } : {
                          boxShadow: {
                            repeat: Infinity,
                            duration: 2.5,
                            ease: "easeInOut",
                            delay: idx * 0.4
                          },
                          scale: {
                            type: "spring", stiffness: 300, damping: 15, delay: 0.3 + idx * 0.12
                          }
                        }}
                      />
                    </div>
                    
                    {/* Timeline Text info with Shift & Glow Hover */}
                    <motion.div
                      custom={idx}
                      variants={timelineItemVariants}
                      whileHover={shouldReduceMotion ? {} : {
                        x: 6,
                        transition: { type: "spring", stiffness: 300, damping: 20 }
                      }}
                      className="cursor-pointer"
                    >
                      <motion.h4 
                        className="font-space text-xs font-bold text-text-primary uppercase tracking-wide transition-colors duration-300"
                        whileHover={shouldReduceMotion ? {} : {
                          color: 'var(--color-accent-primary)',
                          textShadow: '0 0 8px rgba(52, 211, 153, 0.3)'
                        }}
                      >
                        {item.title}
                      </motion.h4>
                      <p className="text-text-muted font-space text-[11px] font-normal mt-0.5">
                        {item.desc}
                      </p>
                    </motion.div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT Column (40% equivalent) */}
            <div className="space-y-8 flex flex-col justify-between h-full" style={{ transform: "translateZ(15px)" }}>
              {/* Skill Pills Section */}
              <div className="space-y-4">
                <h3 className="font-orbitron font-bold text-lg text-text-primary uppercase tracking-wide">
                  Core Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill, idx) => (
                    <SkillPill 
                      key={skill.name}
                      icon={skill.icon}
                      text={skill.name}
                      customIdx={idx}
                      variants={pillVariants}
                      color={skill.color}
                    />
                  ))}
                </div>
              </div>

              {/* Animated Stats Section - Spanning grid with hover effects */}
              <div className="grid grid-cols-2 gap-4 pt-8 border-t border-divider/60">
                {stats.map((stat, index) => (
                  <motion.div 
                    key={index} 
                    whileHover={shouldReduceMotion ? {} : {
                      y: -4,
                      borderColor: 'var(--color-accent-primary)',
                      boxShadow: '0 8px 24px rgba(52, 211, 153, 0.08)'
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="p-4 bg-background-dark/30 border border-divider rounded-2xl flex flex-col justify-between transition-colors duration-300 cursor-pointer"
                  >
                    <span className="text-[10px] font-space text-text-muted uppercase tracking-wider font-semibold">
                      {stat.label}
                    </span>
                    <div className="font-mono text-2xl font-extrabold text-accent-primary mt-1">
                      <Counter target={stat.target} suffix={stat.suffix} trigger={inView} />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>

        </motion.div>
      </div>
    </motion.section>
  );
};

export default About;
