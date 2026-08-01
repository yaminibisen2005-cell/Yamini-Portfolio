import { useState, useEffect, useRef, useMemo } from 'react';
import { 
  FaGithub, 
  FaLinkedin, 
  FaDownload, 
  FaRocket, 
  FaReact, 
  FaJava, 
  FaEnvelope,
  FaInstagram,
  FaGitAlt,
  FaServer
} from 'react-icons/fa';
import { SiSpringboot } from 'react-icons/si';
import { motion, useReducedMotion, useMotionValue, useSpring, useScroll, useTransform } from 'framer-motion';

const roles = [
  'Java Full Stack Developer',
  'Frontend Developer',
  'Backend Developer',
  'Software Engineer'
];

// Magnetic hover interaction wrapper for CTA buttons & social icons
const Magnetic = ({ children }) => {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const shouldReduceMotion = useReducedMotion();

  const handleMouseMove = (e) => {
    if (shouldReduceMotion) return;
    const { clientX, clientY } = e;
    const rect = ref.current.getBoundingClientRect();
    const x = clientX - (rect.left + rect.width / 2);
    const y = clientY - (rect.top + rect.height / 2);
    setPosition({ x: x * 0.35, y: y * 0.35 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const { x, y } = position;

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x, y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
    >
      {children}
    </motion.div>
  );
};

const Hero = ({ isReady = true }) => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const heroRef = useRef(null);

  // Scroll tracking for transition scaling/fade (Crisp, NO scroll blur filter)
  const { scrollY } = useScroll();
  const heroScale = useTransform(scrollY, [0, 500], [1, 0.97]);
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0.85]);

  // Spotlight cursor tracking springs
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 50, stiffness: 300, mass: 0.5 };
  const mouseXSpring = useSpring(mouseX, springConfig);
  const mouseYSpring = useSpring(mouseY, springConfig);

  const [isHovered, setIsHovered] = useState(false);
  const [isCardHovered, setIsCardHovered] = useState(false);

  // 3D Tilt state & handler for code window container
  const avatarRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleAvatarMouseMove = (e) => {
    if (shouldReduceMotion || (typeof window !== 'undefined' && window.innerWidth < 1024)) return;
    const rect = avatarRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXVal = e.clientX - rect.left - width / 2;
    const mouseYVal = e.clientY - rect.top - height / 2;
    const rX = -(mouseYVal / (height / 2)) * 6; // tilt x based on mouse y
    const rY = (mouseXVal / (width / 2)) * 6;  // tilt y based on mouse x
    setTilt({ x: rY, y: rX });
  };

  const handleAvatarMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  // Fixed, smooth typing animation effect
  useEffect(() => {
    let timer;
    const currentRole = roles[loopNum % roles.length];

    if (isDeleting) {
      if (text.length > 0) {
        timer = setTimeout(() => {
          setText(currentRole.substring(0, text.length - 1));
        }, 40);
      } else {
        setIsDeleting(false);
        setLoopNum((prev) => prev + 1);
      }
    } else {
      if (text.length < currentRole.length) {
        timer = setTimeout(() => {
          setText(currentRole.substring(0, text.length + 1));
        }, 80);
      } else {
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, 2000);
      }
    }

    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum]);

  const handleMouseMove = (e) => {
    if (shouldReduceMotion) return;
    const { clientX, clientY } = e;

    if (heroRef.current) {
      const rect = heroRef.current.getBoundingClientRect();
      mouseX.set(clientX - rect.left);
      mouseY.set(clientY - rect.top);
    }
  };

  // Entrance variants
  const leftVariants = {
    hidden: { opacity: 0, x: shouldReduceMotion ? 0 : -40 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.8, ease: [0.25, 1, 0.5, 1] }
    }
  };

  const rightVariants = {
    hidden: { opacity: 0, x: shouldReduceMotion ? 0 : 40 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.8, ease: [0.25, 1, 0.5, 1], delay: 0.2 }
    }
  };

  const socialItems = [
    { icon: FaGithub, href: "https://github.com/yaminibisen", label: "GitHub" },
    { icon: FaLinkedin, href: "https://linkedin.com/in/yaminibisen", label: "LinkedIn" },
    { icon: FaInstagram, href: "https://www.instagram.com/itz_yami_2005/", label: "Instagram" },
    { icon: FaEnvelope, href: "mailto:yaminibisen2005@gmail.com", label: "Email" }
  ];

  const particlesData = useMemo(() => {
    return [
      { id: 0, size: 4, x: 20, y: 30, duration: 25, delay: -5 },
      { id: 1, size: 3, x: 75, y: 15, duration: 22, delay: -2 },
      { id: 2, size: 4, x: 45, y: 70, duration: 28, delay: -8 },
      { id: 3, size: 3, x: 85, y: 60, duration: 20, delay: -4 },
      { id: 4, size: 5, x: 12, y: 80, duration: 26, delay: -6 }
    ];
  }, []);

  return (
    <motion.section 
      id="home" 
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="min-h-screen relative flex items-center pt-32 pb-24 overflow-hidden bg-[#020617] animate-theme-transition"
      style={shouldReduceMotion ? {} : {
        scale: heroScale,
        opacity: heroOpacity
      }}
    >
      {/* 1. Low-opacity grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0" />

      {/* 2. Soft Ambient Glow Circles (Kept only on background) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="bg-[#14B8A6]/6 w-[500px] h-[500px] absolute -top-40 -left-40 rounded-full blur-[160px] pointer-events-none" />
        <div className="bg-[#38E6B0]/6 w-[550px] h-[550px] absolute top-1/4 right-0 rounded-full blur-[160px] pointer-events-none" />
        <div className="bg-[#60A5FA]/4 w-[400px] h-[400px] absolute bottom-0 left-1/4 rounded-full blur-[150px] pointer-events-none" />
      </div>

      {/* 3. Floating Hexagons */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 opacity-20">
        <motion.div 
          className="absolute top-[18%] right-[10%] w-12 h-12 text-[#38E6B0]"
          animate={{
            y: [0, -12, 0],
            rotate: [0, 60, 0]
          }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="50,5 90,27.5 90,72.5 50,95 10,72.5 10,27.5" />
          </svg>
        </motion.div>
      </div>

      {/* 4. Spotlight Cursor */}
      <motion.div
        className="absolute pointer-events-none rounded-full w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(56,230,176,0.07)_0%,transparent_70%)] z-0"
        style={{
          x: mouseXSpring,
          y: mouseYSpring,
          translateX: '-50%',
          translateY: '-50%',
          left: 0,
          top: 0,
        }}
        animate={{
          opacity: isHovered ? 1 : 0
        }}
        transition={{ duration: 0.5 }}
      />

      {/* 5. Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {particlesData.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-[#38E6B0]/30 shadow-[0_0_10px_#38E6B0]"
            style={{
              width: p.size,
              height: p.size,
              left: `${p.x}%`,
              top: `${p.y}%`,
            }}
            animate={{
              y: [0, -40, 40, 0],
              x: [0, 25, -25, 0],
              opacity: [0.15, 0.55, 0.15],
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: p.delay,
            }}
          />
        ))}
      </div>

      {/* Main Container - Restored Layout & Spacing */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-12 md:px-16 relative z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Pitch Content */}
          <motion.div
            initial="hidden"
            animate={isReady ? "visible" : "hidden"}
            variants={leftVariants}
            className="lg:col-span-6 text-center lg:text-left space-y-6 sm:space-y-7"
          >
            {/* Available For Work Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#38E6B0]/10 border border-[#38E6B0]/30 rounded-full text-[#38E6B0] font-space text-xs font-semibold uppercase tracking-widest shadow-[0_0_15px_rgba(56,230,176,0.15)]">
              <span className="w-2 h-2 bg-[#38E6B0] rounded-full animate-pulse shadow-[0_0_8px_#38E6B0]" />
              <span>AVAILABLE FOR WORK</span>
            </div>

            {/* Typography Hierarchy Block */}
            <div className="space-y-2">
              <h2 className="text-text-muted font-space text-xs sm:text-sm uppercase tracking-[0.3em] font-bold">
                Hi, I'm
              </h2>
              
              {/* Luxury Cursive Script Title ('Allura', 'Dancing Script', cursive) */}
              <h1 
                className="font-allura text-5xl sm:text-6xl md:text-7xl lg:text-[84px] tracking-normal leading-none my-3 select-none whitespace-nowrap"
                style={{ fontFamily: "'Allura', 'Dancing Script', 'Great Vibes', 'Pacifico', 'Brush Script MT', cursive" }}
              >
                <span className="text-[#F8FAFC]">Yamini </span>
                <span className="bg-gradient-to-r from-white via-[#F1F5F9] to-[#38E6B0] bg-clip-text text-transparent">
                  Bisen
                </span>
              </h1>

              {/* Restored Smooth Typing Animation with Blinking Cursor */}
              <div className="font-space italic font-medium text-lg sm:text-xl md:text-2xl text-[#38E6B0] h-8 flex items-center justify-center lg:justify-start pt-1">
                <span>{text}</span>
                <span className="w-1.5 h-6 bg-[#38E6B0] ml-1.5 animate-pulse inline-block shadow-[0_0_8px_#38E6B0]" />
              </div>
            </div>

            <p className="text-text-secondary font-space text-sm sm:text-base md:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
              Building scalable and responsive full-stack applications using Java, Spring Boot, React, MySQL, and modern web technologies.
            </p>
            
            {/* CTA Action Buttons (Crisp 16px Rounded Buttons) */}
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start pt-2">
              <Magnetic>
                <motion.a
                  href="/resume/Yamini_Devraj_Bisen_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center justify-center space-x-3 h-14 px-8 bg-gradient-to-r from-[#22C55E] via-[#38E6B0] to-[#22C55E] bg-[length:200%_auto] text-[#020617] font-space font-extrabold text-xs uppercase tracking-wider rounded-[16px] border border-[#38E6B0]/60 shadow-[0_10px_30px_-5px_rgba(56,230,176,0.4)] hover:shadow-[0_20px_45px_rgba(56,230,176,0.65)] hover:border-[#38E6B0] transition-all duration-300 cursor-pointer overflow-hidden"
                  whileHover={{ y: -4, scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  aria-label="Download Resume"
                >
                  <span className="absolute inset-0 bg-gradient-to-tr from-white/20 via-transparent to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  <FaDownload size={13} className="relative z-10 group-hover:rotate-12 transition-transform duration-300 text-[#020617]" />
                  <span className="relative z-10">Download Resume</span>
                </motion.a>
              </Magnetic>

              <Magnetic>
                <motion.button
                  className="group relative inline-flex items-center justify-center space-x-3 h-14 px-8 bg-white/[0.04] text-text-primary hover:text-[#38E6B0] border border-white/20 hover:border-[#38E6B0] font-space font-extrabold text-xs uppercase tracking-wider rounded-[16px] shadow-[0_10px_30px_-5px_rgba(0,0,0,0.5)] hover:shadow-[0_20px_45px_rgba(56,230,176,0.25)] hover:bg-white/[0.08] transition-all duration-300 cursor-pointer overflow-hidden"
                  whileHover={{ y: -4, scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => {
                    const target = document.getElementById('projects');
                    if (target) {
                      target.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  aria-label="View Projects"
                >
                  <span className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-transparent opacity-40 group-hover:opacity-80 transition-opacity duration-300 pointer-events-none" />
                  <FaRocket size={13} className="relative z-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                  <span className="relative z-10">View Projects</span>
                </motion.button>
              </Magnetic>
            </div>

            {/* Left side Technology pills */}
            <div className="flex flex-wrap gap-2.5 pt-3 justify-center lg:justify-start">
              {[
                { name: 'Java', color: '#007396', icon: FaJava },
                { name: 'Spring Boot', color: '#6DB33F', icon: SiSpringboot },
                { name: 'React', color: '#61DAFB', icon: FaReact },
                { name: 'MySQL', color: '#4479A1', icon: FaServer },
                { name: 'Git', color: '#F05032', icon: FaGitAlt }
              ].map((pill, idx) => (
                <div
                  key={idx}
                  className="px-3.5 py-1.5 bg-white/[0.03] border border-white/[0.1] rounded-full text-text-secondary font-space text-[10px] font-semibold uppercase tracking-wider flex items-center gap-2 hover:bg-white/[0.07] hover:border-[#38E6B0]/40 hover:text-text-primary transition-all duration-300 cursor-default"
                >
                  <pill.icon style={{ color: pill.color }} size={12} />
                  <span>{pill.name}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Side: Code Window & Social Dock */}
          <motion.div
            initial="hidden"
            animate={isReady ? "visible" : "hidden"}
            variants={rightVariants}
            className="lg:col-span-6 flex flex-col justify-center items-center relative py-4"
          >
            {/* Ambient teal glow behind the editor window */}
            <motion.div 
              className="absolute -inset-8 rounded-[40px] bg-[radial-gradient(circle,rgba(56,230,176,0.25)_0%,transparent_70%)] pointer-events-none blur-3xl z-0"
              animate={shouldReduceMotion ? {} : {
                scale: isCardHovered ? 1.15 : [1, 1.04, 1],
                opacity: isCardHovered ? 1 : [0.7, 0.9, 0.7]
              }}
              transition={{ duration: 0.4 }}
            />

            {/* Main 3D Code Window Container (Crisp, No blur filter, Restored slight 3D tilt) */}
            <motion.div
              animate={shouldReduceMotion ? {} : {
                rotateY: isCardHovered ? 4 + tilt.x : 14 + tilt.x,
                rotateX: isCardHovered ? 2 + tilt.y : 6 + tilt.y,
                rotateZ: isCardHovered ? -0.5 : -1.5,
                y: isCardHovered ? -12 : [0, -12, 0]
              }}
              transition={isCardHovered ? {
                type: "spring",
                stiffness: 220,
                damping: 18
              } : {
                y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                rotateY: { type: "spring", stiffness: 220, damping: 18 },
                rotateX: { type: "spring", stiffness: 220, damping: 18 },
                rotateZ: { type: "spring", stiffness: 220, damping: 18 }
              }}
              ref={avatarRef}
              onMouseMove={handleAvatarMouseMove}
              onMouseEnter={() => setIsCardHovered(true)}
              onMouseLeave={() => {
                setIsCardHovered(false);
                handleAvatarMouseLeave();
              }}
              className="relative w-full max-w-[530px] rounded-[24px] border border-white/20 hover:border-[#38E6B0]/60 bg-[#070D18] shadow-[0_30px_90px_-15px_rgba(0,0,0,0.9)] hover:shadow-[0_40px_100px_-15px_rgba(56,230,176,0.3)] overflow-hidden cursor-pointer shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] transition-all duration-500 font-mono text-xs select-none z-10"
              style={{
                transformStyle: "preserve-3d",
                perspective: 1600
              }}
            >
              {/* Glass reflection overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.08] via-transparent to-transparent pointer-events-none z-20" />

              {/* Window Top Header Bar */}
              <div className="h-10 px-4 bg-white/[0.03] border-b border-white/[0.08] flex items-center justify-between relative z-10">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-[#FF5F56] inline-block shadow-sm" />
                  <span className="w-3 h-3 rounded-full bg-[#FFBD2E] inline-block shadow-sm" />
                  <span className="w-3 h-3 rounded-full bg-[#27C93F] inline-block shadow-sm" />
                </div>
                <div className="text-[11px] font-space text-text-muted font-medium tracking-wide">
                  Portfolio.java
                </div>
                <div className="text-text-muted text-xs">
                  ⋮
                </div>
              </div>

              {/* Editor Tabs Bar */}
              <div className="h-9 px-2 bg-black/30 border-b border-white/[0.08] flex items-center gap-1 text-[11px] font-space overflow-x-auto relative z-10">
                <div className="px-3.5 py-1.5 bg-white/[0.08] border-t-2 border-[#38E6B0] text-text-primary font-semibold flex items-center gap-2 rounded-t-md">
                  <FaJava className="text-[#38E6B0]" size={12} />
                  <span>Portfolio.java</span>
                </div>
                <div className="px-3.5 py-1.5 text-text-muted hover:text-text-primary transition-colors flex items-center gap-2">
                  <span>App.jsx</span>
                </div>
                <div className="px-3.5 py-1.5 text-text-muted hover:text-text-primary transition-colors flex items-center gap-2">
                  <span>Schema.sql</span>
                </div>
              </div>

              {/* Code Editor Body (Crisp Text) */}
              <div className="p-4 sm:p-6 text-left leading-relaxed flex gap-4 text-[12px] sm:text-[13px] bg-[#070D18] font-mono relative z-10">
                {/* Line Numbers Column */}
                <div className="flex flex-col text-text-muted/40 select-none text-right font-mono pr-2 border-r border-white/[0.06] space-y-0.5">
                  {Array.from({ length: 15 }, (_, i) => (
                    <span key={i + 1} className="h-6 leading-6">{i + 1}</span>
                  ))}
                </div>

                {/* Syntax Highlighted Code Column */}
                <div className="flex flex-col space-y-0.5 overflow-x-auto text-text-secondary whitespace-pre font-mono">
                  <div className="h-6 leading-6">
                    <span className="text-[#60A5FA]">public class </span>
                    <span className="text-[#FACC15] font-semibold">Yamini </span>
                    <span className="text-text-primary">&#123;</span>
                  </div>
                  
                  <div className="h-6 leading-6"></div>
                  
                  <div className="h-6 leading-6">
                    <span className="text-white/40">&nbsp;&nbsp;&nbsp;&nbsp;</span>
                    <span className="text-[#60A5FA]">String </span>
                    <span className="text-text-primary">role </span>
                    <span className="text-[#38E6B0]">= </span>
                    <span className="text-[#34D399]">"Java Full Stack Developer"</span>
                    <span className="text-text-muted">;</span>
                  </div>

                  <div className="h-6 leading-6">
                    <span className="text-white/40">&nbsp;&nbsp;&nbsp;&nbsp;</span>
                    <span className="text-[#60A5FA]">String[] </span>
                    <span className="text-text-primary">skills </span>
                    <span className="text-[#38E6B0]">= </span>
                    <span className="text-text-primary">&#123;</span>
                  </div>

                  <div className="h-6 leading-6">
                    <span className="text-white/40">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
                    <span className="text-[#34D399]">"Java"</span>
                    <span className="text-text-muted">,</span>
                  </div>

                  <div className="h-6 leading-6">
                    <span className="text-white/40">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
                    <span className="text-[#34D399]">"Spring Boot"</span>
                    <span className="text-text-muted">,</span>
                  </div>

                  <div className="h-6 leading-6">
                    <span className="text-white/40">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
                    <span className="text-[#34D399]">"React"</span>
                    <span className="text-text-muted">,</span>
                  </div>

                  <div className="h-6 leading-6">
                    <span className="text-white/40">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
                    <span className="text-[#34D399]">"MySQL"</span>
                    <span className="text-text-muted">,</span>
                  </div>

                  <div className="h-6 leading-6">
                    <span className="text-white/40">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>
                    <span className="text-[#34D399]">"Git"</span>
                  </div>

                  <div className="h-6 leading-6">
                    <span className="text-white/40">&nbsp;&nbsp;&nbsp;&nbsp;</span>
                    <span className="text-text-primary">&#125;</span>
                    <span className="text-text-muted">;</span>
                  </div>

                  <div className="h-6 leading-6"></div>

                  <div className="h-6 leading-6">
                    <span className="text-white/40">&nbsp;&nbsp;&nbsp;&nbsp;</span>
                    <span className="text-[#F97316]">boolean </span>
                    <span className="text-text-primary">availableForWork </span>
                    <span className="text-[#38E6B0]">= </span>
                    <span className="text-[#F97316]">true</span>
                    <span className="text-text-muted">;</span>
                  </div>

                  <div className="h-6 leading-6">
                    <span className="text-text-primary">&#125;</span>
                  </div>

                  <div className="h-6 leading-6"></div>
                  <div className="h-6 leading-6"></div>
                </div>
              </div>
            </motion.div>

            {/* Floating Social Media Dock Directly Underneath Code Editor */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={isReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="relative z-20 mt-5 group"
            >
              {/* Soft green glow behind container */}
              <div className="absolute -inset-4 rounded-full bg-[radial-gradient(circle,rgba(56,230,176,0.3)_0%,transparent_70%)] pointer-events-none blur-2xl z-0 group-hover:opacity-100 opacity-70 transition-opacity duration-500" />

              {/* Crisp Glassmorphism Container */}
              <div className="relative z-10 px-7 py-3 bg-[#0A111F]/90 border border-white/20 hover:border-[#38E6B0]/50 rounded-full shadow-[0_20px_45px_rgba(0,0,0,0.6)] flex gap-6 justify-center items-center transition-all duration-500">
                {socialItems.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <Magnetic key={idx}>
                      <motion.a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        animate={shouldReduceMotion ? {} : {
                          y: [0, -3.5, 0]
                        }}
                        transition={shouldReduceMotion ? {} : {
                          y: {
                            duration: 3.5 + idx * 0.4,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: idx * 0.3
                          }
                        }}
                        whileHover={{ 
                          y: -8, 
                          scale: 1.15, 
                          rotate: 8,
                          transition: { type: "spring", stiffness: 380, damping: 15 }
                        }}
                        whileTap={{ scale: 0.88, rotate: -6 }}
                        className="relative z-10 w-10 h-10 rounded-full bg-white/[0.04] border border-white/[0.12] hover:border-[#38E6B0] hover:text-[#38E6B0] flex items-center justify-center text-text-secondary transition-colors duration-300 hover:shadow-[0_0_22px_rgba(56,230,176,0.7)]"
                        title={item.label}
                      >
                        <Icon size={17} />
                      </motion.a>
                    </Magnetic>
                  );
                })}
              </div>
            </motion.div>

          </motion.div>

        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center justify-center cursor-pointer group"
        onClick={() => {
          const target = document.getElementById('about');
          if (target) {
            const offset = 64;
            const position = target.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({ top: position, behavior: 'smooth' });
          }
        }}
      >
        <span className="text-[9px] font-space tracking-[0.25em] text-text-muted/60 group-hover:text-[#38E6B0] uppercase mb-2 transition-colors duration-300">
          Scroll Down
        </span>
        <div className="w-5 h-8 rounded-full border border-white/20 group-hover:border-[#38E6B0]/50 flex justify-center p-1.5 transition-colors duration-300">
          <motion.div
            className="w-1.5 h-1.5 bg-[#38E6B0] rounded-full shadow-[0_0_8px_#38E6B0]"
            animate={{
              y: [0, 10, 0],
              opacity: [0.3, 1, 0.3]
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>
      </div>
    </motion.section>
  );
};

export default Hero;
