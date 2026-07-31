import { useState, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { 
  FaHtml5, 
  FaCss3Alt, 
  FaJs, 
  FaReact, 
  FaJava, 
  FaGithub, 
  FaGitAlt,
  FaDatabase,
  FaBootstrap,
  FaPython,
  FaServer,
  FaCloud,
  FaCode,
  FaTerminal
} from 'react-icons/fa';
import { 
  SiTailwindcss, 
  SiSpringboot, 
  SiPostman,
  SiMongodb,
  SiVercel
} from 'react-icons/si';

// Premium Card Component with Spotlight, Tilt, Progress Bar and Coordinated Animations
const SkillCard = ({ skill, index, activeTab }) => {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0 });
  const shouldReduceMotion = useReducedMotion();

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    // Spotlight cursor tracking
    setSpotlight({ x: mouseX, y: mouseY });

    // 3D Tilt calculation
    if (!shouldReduceMotion) {
      const width = rect.width;
      const height = rect.height;
      const rX = -((mouseY - height / 2) / (height / 2)) * 2;
      const rY = ((mouseX - width / 2) / (width / 2)) * 2;
      setTilt({ x: rY, y: rX });
    }
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const Icon = skill.icon;

  // Stagger entry configurations
  const cardVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.97 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { 
        duration: 0.6, 
        ease: [0.22, 1, 0.36, 1],
        delay: index * 0.08
      }
    }
  };

  // Coordinated logo rotation variants
  const logoVariants = {
    hover: {
      rotate: 15,
      scale: 1.05,
      transition: { type: "spring", stiffness: 200, damping: 10 }
    }
  };

  // Coordinated checkmark entrance stagger on hover
  const checkVariants = (cIdx) => ({
    hidden: { scale: 0.6, opacity: 0.4 },
    hover: {
      scale: 1.05,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 12,
        delay: cIdx * 0.08
      }
    }
  });

  // Grid positioning for Frontend desktop columns
  const getGridClasses = () => {
    if (activeTab !== 'Frontend') return '';
    // Map: Left Column (0,1,2), Right Column (3,4,5)
    switch(index) {
      case 0: return 'lg:col-start-1 lg:row-start-1';
      case 1: return 'lg:col-start-1 lg:row-start-2';
      case 2: return 'lg:col-start-1 lg:row-start-3';
      case 3: return 'lg:col-start-3 lg:row-start-1';
      case 4: return 'lg:col-start-3 lg:row-start-2';
      case 5: return 'lg:col-start-3 lg:row-start-3';
      default: return '';
    }
  };

  return (
    <motion.div
      ref={cardRef}
      variants={cardVariants}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover="hover"
      style={{
        transformStyle: "preserve-3d",
        borderRadius: '24px',
        rotateX: shouldReduceMotion ? 0 : tilt.y,
        rotateY: shouldReduceMotion ? 0 : tilt.x
      }}
      className={`glass-card border border-divider p-6 shadow-lg relative w-full h-[280px] cursor-pointer transition-colors duration-500 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] overflow-hidden group ${getGridClasses()}`}
    >
      {/* Glare Reflection overlay */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-[24px]">
        <motion.div 
          variants={{
            hover: {
              x: ['-100%', '100%'],
              transition: { duration: 1.2, ease: 'easeInOut' }
            }
          }}
          className="absolute top-0 bottom-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12"
        />
      </div>

      {/* Raycast/Vercel Spotlight following cursor */}
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0"
        style={{
          background: `radial-gradient(140px circle at ${spotlight.x}px ${spotlight.y}px, rgba(52, 211, 153, 0.08), transparent)`
        }}
      />

      {/* Breathing/Floating contents */}
      <motion.div
        animate={shouldReduceMotion ? {} : {
          y: [0, -3, 0],
          transition: {
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.2
          }
        }}
        className="flex flex-col h-full justify-between relative z-10"
        style={{ transformStyle: "preserve-3d" }}
      >
        
        {/* Top: Large Logo (64-72px), Name, Tagline */}
        <div className="flex items-center gap-4 text-left">
          <motion.div 
            variants={logoVariants}
            animate={shouldReduceMotion ? {} : {
              y: [0, -2, 0],
              transition: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: index * 0.15 }
            }}
            className="w-16 h-16 rounded-2xl bg-background-dark/50 border border-divider flex items-center justify-center shadow-inner flex-shrink-0"
          >
            <Icon size={32} style={{ color: skill.color }} />
          </motion.div>
          <div>
            <h4 className="font-space font-bold text-base text-text-primary leading-none">
              {skill.name}
            </h4>
            <p className="text-[11px] font-space text-accent-primary font-medium mt-1.5 uppercase tracking-wider leading-none">
              {skill.tagline}
            </p>
          </div>
        </div>

        {/* Middle: Premium Animated Progress Indicator */}
        <div className="space-y-1.5 text-left py-2">
          <div className="flex justify-between items-center text-[10px] font-space text-text-secondary uppercase tracking-widest font-semibold leading-none">
            <span>Skill Level</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex-grow h-1.5 bg-background-dark/80 rounded-full overflow-hidden border border-divider relative">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${skill.progress}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="h-full rounded-full shadow-[0_0_8px_rgba(52,211,153,0.3)] bg-gradient-to-r from-accent-primary to-accent-secondary"
              />
            </div>
            <span className="font-mono text-[10px] font-extrabold text-accent-primary flex-shrink-0 leading-none">
              {skill.progress}%
            </span>
          </div>
        </div>

        {/* Bottom: 3 Strengths with Animated Checks */}
        <div className="space-y-2 text-left pt-2">
          {skill.strengths.map((strength, sIdx) => (
            <motion.div 
              key={sIdx} 
              variants={checkVariants(sIdx)}
              className="flex items-center gap-2 text-text-secondary"
            >
              <svg className="w-3.5 h-3.5 text-accent-primary flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-[11px] font-space font-normal leading-none">{strength}</span>
            </motion.div>
          ))}
        </div>

      </motion.div>
    </motion.div>
  );
};

// Premium Centerpiece Card containing Concentric Activity Rings
const CenterpieceCard = ({ index }) => {
  const cardRef = useRef(null);
  const [spotlight, setSpotlight] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    setSpotlight({ x: mouseX, y: mouseY });
  };

  const rings = [
    { name: 'HTML5', value: 95, color: '#E34F26', r: 80, circ: 502 },
    { name: 'React.js', value: 92, color: '#61DAFB', r: 68, circ: 427 },
    { name: 'Tailwind CSS', value: 92, color: '#06B6D4', r: 56, circ: 351 },
    { name: 'CSS3', value: 90, color: '#1572B6', r: 44, circ: 276 },
    { name: 'JavaScript', value: 88, color: '#F7DF1E', r: 32, circ: 201 },
    { name: 'Bootstrap', value: 85, color: '#7952B3', r: 20, circ: 125 }
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.97 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { 
        duration: 0.7, 
        ease: [0.22, 1, 0.36, 1],
        delay: index * 0.08
      }
    }
  };

  const ringVariants = (val, circ) => ({
    hidden: { strokeDashoffset: circ },
    visible: {
      strokeDashoffset: circ - (circ * val) / 100,
      transition: { duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.4 }
    }
  });

  return (
    <motion.div
      ref={cardRef}
      variants={cardVariants}
      onMouseMove={handleMouseMove}
      whileHover="hover"
      className="glass-card border border-divider p-8 shadow-lg relative w-full h-full min-h-[480px] lg:min-h-full flex flex-col justify-between cursor-pointer transition-colors duration-500 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] overflow-hidden lg:col-start-2 lg:row-start-1 lg:row-span-3 md:col-span-2 lg:col-span-1"
    >
      {/* Glare reflection */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-[24px]">
        <motion.div 
          variants={{
            hover: {
              x: ['-100%', '100%'],
              transition: { duration: 1.5, ease: 'easeInOut' }
            }
          }}
          className="absolute top-0 bottom-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12"
        />
      </div>

      {/* Spotlight */}
      <div 
        className="absolute inset-0 opacity-0 hover:opacity-100 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0"
        style={{
          background: `radial-gradient(160px circle at ${spotlight.x}px ${spotlight.y}px, rgba(52, 211, 153, 0.08), transparent)`
        }}
      />

      <div className="flex flex-col h-full justify-between relative z-10 space-y-6">
        <div>
          <h4 className="font-orbitron font-extrabold text-sm text-text-primary uppercase tracking-widest text-center">
            Skill Analysis
          </h4>
          <p className="text-[10px] font-space text-text-secondary mt-1 text-center font-normal leading-none">
            Concentric Activity Rings
          </p>
        </div>

        {/* Dynamic Concentric Rings SVG */}
        <div className="flex items-center justify-center flex-grow py-4">
          <svg className="w-48 h-48 md:w-56 md:h-56 transform -rotate-90" viewBox="0 0 200 200">
            {rings.map((ring, rIdx) => (
              <g key={rIdx}>
                {/* Backing track */}
                <circle
                  cx="100"
                  cy="100"
                  r={ring.r}
                  stroke="currentColor"
                  className="text-divider/30"
                  strokeWidth="5"
                  fill="transparent"
                />
                {/* Glowing progress ring */}
                <motion.circle
                  cx="100"
                  cy="100"
                  r={ring.r}
                  stroke={ring.color}
                  strokeWidth="5"
                  fill="transparent"
                  strokeLinecap="round"
                  strokeDasharray={ring.circ}
                  variants={ringVariants(ring.value, ring.circ)}
                  className="origin-center"
                />
              </g>
            ))}
          </svg>
        </div>

        {/* Legend listing values */}
        <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 pt-2 border-t border-divider/60">
          {rings.map((ring, rIdx) => (
            <div key={rIdx} className="flex items-center justify-between text-[11px] font-space">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: ring.color }} />
                <span className="text-text-secondary font-medium leading-none">{ring.name}</span>
              </div>
              <span className="text-accent-primary font-mono font-bold leading-none">{ring.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

const Skills = () => {
  const [activeTab, setActiveTab] = useState('Frontend');

  const categories = ['Frontend', 'Backend', 'Database', 'Tools & IDEs', 'Deployment'];

  const skillData = {
    Frontend: [
      { name: 'HTML5', icon: FaHtml5, color: '#E34F26', tagline: 'Semantic Web', progress: 95, strengths: ['Semantic Web', 'Responsive Layout', 'Accessibility'] },
      { name: 'CSS3', icon: FaCss3Alt, color: '#1572B6', tagline: 'Modern Styling', progress: 90, strengths: ['Modern Styling', 'Animations', 'Responsive Design'] },
      { name: 'JavaScript', icon: FaJs, color: '#F7DF1E', tagline: 'Modern Logic', progress: 88, strengths: ['ES6+ Standards', 'DOM Manipulation', 'Async Programming'] },
      { name: 'React.js', icon: FaReact, color: '#61DAFB', tagline: 'Component UI', progress: 92, strengths: ['Hooks API', 'State Management', 'Reusable Architecture'] },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4', tagline: 'Utility First', progress: 92, strengths: ['Responsive Grids', 'Dark Mode Sync', 'Fast Production'] },
      { name: 'Bootstrap', icon: FaBootstrap, color: '#7952B3', tagline: 'Grid Layout', progress: 85, strengths: ['Responsive Grid', 'UI Components', 'Mobile First'] }
    ],
    Backend: [
      { name: 'Java', icon: FaJava, color: '#007396', tagline: 'Core Language', progress: 88, strengths: ['OOP Concepts', 'Collections Framework', 'Exception Handling'] },
      { name: 'Spring Boot', icon: SiSpringboot, color: '#6DB33F', tagline: 'Microservices', progress: 80, strengths: ['REST API Endpoints', 'Spring Security', 'MVC Architecture'] },
      { name: 'Python', icon: FaPython, color: '#3776AB', tagline: 'Scripting Lang', progress: 82, strengths: ['Scripting & Syntax', 'Task Automation', 'API Development'] },
      { name: 'REST API', icon: FaServer, color: '#10B981', tagline: 'Web Services', progress: 85, strengths: ['CRUD Operations', 'JSON Structuring', 'HTTP Methods'] }
    ],
    Database: [
      { name: 'MySQL', icon: FaDatabase, color: '#4479A1', tagline: 'Relational DB', progress: 82, strengths: ['SQL Scripting', 'Query Optimization', 'Relational Database'] },
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248', tagline: 'NoSQL Database', progress: 80, strengths: ['NoSQL Databases', 'Document Storage', 'CRUD Operations'] }
    ],
    'Tools & IDEs': [
      { name: 'Git', icon: FaGitAlt, color: '#F05032', tagline: 'Version Control', progress: 88, strengths: ['Version Control', 'Branching Models', 'Collaboration'] },
      { name: 'GitHub', icon: FaGithub, color: '#FFFFFF', tagline: 'Collaboration', progress: 90, strengths: ['Repository Mgmt', 'Pull Requests', 'Team Collaboration'] },
      { name: 'Postman', icon: SiPostman, color: '#FF6C37', tagline: 'API Client', progress: 85, strengths: ['API Testing', 'Collection Scripts', 'Environment Mgmt'] },
      { name: 'VS Code', icon: FaCode, color: '#007ACC', tagline: 'Code Editor', progress: 90, strengths: ['Code Editor Config', 'Extension Stack', 'Debugging Tools'] },
      { name: 'Eclipse', icon: FaTerminal, color: '#2C2255', tagline: 'Java IDE', progress: 82, strengths: ['Java Development', 'Spring Boot Integration', 'Maven Projects'] }
    ],
    Deployment: [
      { name: 'Vercel', icon: SiVercel, color: '#FFFFFF', tagline: 'Web Hosting', progress: 80, strengths: ['Frontend Deploy', 'Performance Opt', 'Custom Domains'] },
      { name: 'Render', icon: FaCloud, color: '#46E3B7', tagline: 'Cloud Hosting', progress: 75, strengths: ['Backend Deploy', 'Cloud Server Hosting', 'CI/CD Pipelines'] }
    ]
  };

  // Outer container animations
  const sectionVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
        staggerChildren: 0.1
      }
    }
  };

  const headerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] }
    }
  };

  const gridContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  return (
    <motion.section 
      id="skills" 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.25 }}
      variants={sectionVariants}
      className="relative overflow-hidden bg-background-dark animate-theme-transition pt-16 pb-24 px-6 max-w-[1400px] mx-auto text-center"
      style={{
        perspective: "1800px",
        transformStyle: "preserve-3d"
      }}
    >
      {/* Background Floating Technology Logos (<5% opacity) */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden z-0 opacity-[0.02]">
        <motion.div 
          className="absolute top-10 left-10 text-[#61DAFB]"
          animate={{ y: [0, -12, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        >
          <FaReact size={120} />
        </motion.div>
        <motion.div 
          className="absolute top-20 right-20 text-[#007396]"
          animate={{ y: [0, 10, 0], rotate: [0, -6, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        >
          <FaJava size={110} />
        </motion.div>
        <motion.div 
          className="absolute bottom-20 left-20 text-[#6DB33F]"
          animate={{ y: [0, 15, 0], rotate: [0, 8, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        >
          <SiSpringboot size={100} />
        </motion.div>
        <motion.div 
          className="absolute bottom-10 right-10 text-[#F05032]"
          animate={{ y: [0, -8, 0], rotate: [0, -4, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        >
          <FaGitAlt size={120} />
        </motion.div>
        <motion.div 
          className="absolute top-[45%] right-10 text-[#06B6D4]"
          animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        >
          <SiTailwindcss size={100} />
        </motion.div>
      </div>

      {/* Noise texture overlay */}
      <div className="absolute inset-0 pointer-events-none z-0" style={{
        opacity: 0.02,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
      }} />

      <div className="relative z-10 space-y-10">
        
        {/* Section Header */}
        <motion.div className="section-subtitle-container" variants={headerVariants}>
          <span className="px-3.5 py-1 bg-accent-primary/10 text-accent-primary border border-accent-primary/20 rounded-full text-[10px] font-space font-semibold uppercase tracking-widest inline-block mb-3">
            EXPERTISE
          </span>
          <h2 className="font-orbitron font-extrabold text-4xl sm:text-5xl text-text-primary tracking-tight leading-none mb-3">
            Skills & Tech Stack
          </h2>
          <p className="text-text-secondary font-space text-sm leading-relaxed max-w-xl mx-auto font-normal">
            Technologies, frameworks, and tools I use to build scalable web experiences.
          </p>
          <div className="w-12 h-0.5 bg-gradient-to-r from-accent-primary to-accent-secondary mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Animated Tabs Capsule Navigation */}
        <motion.div 
          className="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto p-1.5 bg-background-card/20 border border-divider rounded-full backdrop-blur-md relative z-20"
          variants={headerVariants}
        >
          {categories.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-4 py-1.5 text-xs font-space font-medium uppercase tracking-wider rounded-full transition-colors duration-300 ${
                  isActive ? 'text-accent-primary' : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeTabGlow"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-accent-primary/10 border border-accent-primary/15 rounded-full z-0"
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            );
          })}
        </motion.div>

        {/* Staggered Cards Grid Panel (Re-staggers when activeTab changes) */}
        <motion.div 
          key={activeTab}
          initial="hidden"
          animate="visible"
          variants={gridContainerVariants}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 max-w-5xl mx-auto px-4 relative z-10"
          style={{ transformStyle: "preserve-3d" }}
        >
          {skillData[activeTab].map((skill, skillIdx) => (
            <SkillCard key={skill.name} skill={skill} index={skillIdx} activeTab={activeTab} />
          ))}

          {/* Render Centerpiece activity rings ONLY when activeTab is Frontend */}
          {activeTab === 'Frontend' && <CenterpieceCard index={6} />}
        </motion.div>

      </div>
    </motion.section>
  );
};

export default Skills;
