import { useState, useEffect, useRef, useMemo } from 'react';
import { 
  FaGithub, 
  FaLinkedin, 
  FaDownload, 
  FaRocket, 
  FaReact, 
  FaJava, 
  FaEnvelope,
  FaInstagram
} from 'react-icons/fa';
import { SiSpringboot } from 'react-icons/si';
import { motion, useReducedMotion, AnimatePresence, useMotionValue, useSpring, useScroll, useTransform } from 'framer-motion';
import { useTheme } from '../hooks/useTheme';
import profileImage from '../profile/Yamini.jpg - Copy.jpeg';

const roles = [
  'Java Full Stack Developer',
  'Frontend Developer',
  'Backend Developer',
  'React Developer',
  'Spring Boot Developer',
  'Software Developer'
];

// Magnetic hover interaction wrapper for CTA buttons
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
    // Limit displacement range for subtle magnetic pull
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

// Premium floating glass badge representing a core skill
const SkillBadge = ({ icon: Icon, text, className, delay, color, translateZVal }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={`absolute px-3 py-1.5 rounded-full bg-background-card/90 backdrop-blur-md border border-divider flex items-center gap-1.5 shadow-sm text-[10px] font-space font-semibold uppercase tracking-wider select-none ${className}`}
      style={{
        transform: `translateZ(${translateZVal}px)`,
      }}
      animate={shouldReduceMotion ? {} : {
        y: [0, -6, 0]
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut",
        delay
      }}
      whileHover={{ scale: 1.08, borderColor: 'var(--color-accent-primary)', boxShadow: '0 4px 12px rgba(52, 211, 153, 0.08)' }}
    >
      <Icon style={{ color }} size={12} />
      <span className="text-text-primary text-[9px]">{text}</span>
    </motion.div>
  );
};

// Consolidated Social Dock Icon Button with Tooltips & Hover brand colors
const SocialButton = ({ item, scale, yOffset, onMouseEnter, onMouseLeave }) => {
  const { icon: Icon, href, label, brand } = item;
  const [hovered, setHovered] = useState(false);
  const { theme } = useTheme();
  const isLight = theme === 'light';

  let hoverIconStyle = {};
  let hoverBorderStyle = '';
  let hoverShadowStyle = '';

  if (brand === 'github') {
    hoverIconStyle = { color: isLight ? '#181717' : '#FFFFFF' };
    hoverBorderStyle = isLight ? 'rgba(24, 23, 23, 0.4)' : 'rgba(255, 255, 255, 0.4)';
    hoverShadowStyle = isLight ? '0 10px 20px -5px rgba(24, 23, 23, 0.15)' : '0 10px 20px -5px rgba(255, 255, 255, 0.1)';
  } else if (brand === 'linkedin') {
    hoverIconStyle = { color: '#0A66C2' };
    hoverBorderStyle = 'rgba(10, 102, 194, 0.4)';
    hoverShadowStyle = '0 10px 20px -5px rgba(10, 102, 194, 0.2)';
  } else if (brand === 'instagram') {
    hoverIconStyle = { fill: 'url(#instagram-gradient-hero)' };
    hoverBorderStyle = 'rgba(221, 42, 123, 0.4)';
    hoverShadowStyle = '0 10px 20px -5px rgba(221, 42, 123, 0.2)';
  } else if (brand === 'email') {
    hoverIconStyle = { color: '#10B981' };
    hoverBorderStyle = 'rgba(16, 185, 129, 0.4)';
    hoverShadowStyle = '0 10px 20px -5px rgba(16, 185, 129, 0.2)';
  }

  const handleMouseEnter = () => {
    setHovered(true);
    onMouseEnter();
  };

  const handleMouseLeave = () => {
    setHovered(false);
    onMouseLeave();
  };

  return (
    <div className="relative flex items-center justify-center">
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: -16, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className={`absolute bottom-full mb-3 px-3 py-1.5 rounded-lg border text-[10px] font-space font-semibold tracking-wider uppercase z-30 pointer-events-none shadow-sm flex flex-col items-center justify-center ${
              isLight
                ? 'bg-white/95 border-[rgba(148,163,184,0.25)] text-slate-800 shadow-md'
                : 'bg-background-card/95 border-divider text-text-primary shadow-lg'
            }`}
          >
            <span>{label}</span>
            <div className={`absolute top-full w-2 h-2 rotate-45 -mt-1 border-r border-b ${
              isLight ? 'bg-white border-[rgba(148,163,184,0.25)]' : 'bg-background-card border-divider'
            }`} />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${label} Profile`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onFocus={handleMouseEnter}
        onBlur={handleMouseLeave}
        className={`w-12 h-12 rounded-full flex items-center justify-center border transition-colors duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary ${
          isLight
            ? 'bg-white/75 border-[rgba(148,163,184,0.25)] text-slate-500 shadow-sm'
            : 'bg-background-card/45 border-divider text-text-secondary shadow-sm'
        }`}
        animate={{
          scale,
          y: yOffset,
          borderColor: hovered ? hoverBorderStyle : undefined,
          boxShadow: hovered ? hoverShadowStyle : undefined
        }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 220, damping: 15 }}
      >
        <motion.div
          animate={hovered ? { rotate: 8 } : { rotate: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 15 }}
          className="flex items-center justify-center"
        >
          <Icon size={22} style={hovered ? hoverIconStyle : undefined} className="transition-all duration-300" />
        </motion.div>
      </motion.a>
    </div>
  );
};

const Hero = () => {
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(80);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const shouldReduceMotion = useReducedMotion();
  const heroRef = useRef(null);

  // Scroll tracking for transition scaling/fade/blur
  const { scrollY } = useScroll();
  const heroScale = useTransform(scrollY, [0, 500], [1, 0.96]);
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0.75]);
  const heroFilter = useTransform(scrollY, [0, 500], ["blur(0px)", "blur(4px)"]);

  // Spotlight cursor tracking springs
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 50, stiffness: 300, mass: 0.5 };
  const mouseXSpring = useSpring(mouseX, springConfig);
  const mouseYSpring = useSpring(mouseY, springConfig);

  const [isHovered, setIsHovered] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  // 3D Tilt state & handler for avatar container
  const avatarRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleAvatarMouseMove = (e) => {
    if (shouldReduceMotion) return;
    const rect = avatarRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXVal = e.clientX - rect.left - width / 2;
    const mouseYVal = e.clientY - rect.top - height / 2;
    const rX = -(mouseYVal / (height / 2)) * 12; // tilt x based on mouse y
    const rY = (mouseXVal / (width / 2)) * 12;  // tilt y based on mouse x
    setTilt({ x: rY, y: rX });
  };

  const handleAvatarMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  useEffect(() => {
    const handleTyping = () => {
      const currentRole = roles[loopNum % roles.length];
      
      if (isDeleting) {
        setText(currentRole.substring(0, text.length - 1));
        setTypingSpeed(45);
      } else {
        setText(currentRole.substring(0, text.length + 1));
        setTypingSpeed(80);
      }

      if (!isDeleting && text === currentRole) {
        setTypingSpeed(1800);
        setIsDeleting(true);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
        setTypingSpeed(300);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  const handleMouseMove = (e) => {
    if (shouldReduceMotion) return;
    const { clientX, clientY } = e;
    const x = (clientX - window.innerWidth / 2) / 35;
    const y = (clientY - window.innerHeight / 2) / 35;
    setParallax({ x, y });

    if (heroRef.current) {
      const rect = heroRef.current.getBoundingClientRect();
      mouseX.set(clientX - rect.left);
      mouseY.set(clientY - rect.top);
    }
  };

  const handleMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  // Entrance variants
  const leftVariants = {
    hidden: { opacity: 0, x: shouldReduceMotion ? 0 : -50 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.8, ease: [0.25, 1, 0.5, 1] }
    }
  };

  const rightVariants = {
    hidden: { opacity: 0, x: shouldReduceMotion ? 0 : 50 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.8, ease: [0.25, 1, 0.5, 1], delay: 0.25 }
    }
  };

  const buttonVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.25, 1, 0.5, 1], delay: 0.45 }
    }
  };

  const socialContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.6
      }
    }
  };

  const socialItemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 260, damping: 20 }
    }
  };

  // Exactly 3 premium glowing floating particles
  const particlesData = useMemo(() => {
    return [
      { id: 0, size: 5, x: 20, y: 30, duration: 25, delay: -5 },
      { id: 1, size: 3, x: 75, y: 15, duration: 22, delay: -2 },
      { id: 2, size: 4, x: 45, y: 70, duration: 28, delay: -8 }
    ];
  }, []);

  const socialItems = [
    { icon: FaGithub, href: "https://github.com/yaminibisen", label: "GitHub", brand: "github" },
    { icon: FaLinkedin, href: "https://linkedin.com/in/yaminibisen", label: "LinkedIn", brand: "linkedin" },
    { icon: FaInstagram, href: "https://www.instagram.com/itz_yami_2005/", label: "Instagram", brand: "instagram" },
    { icon: FaEnvelope, href: "mailto:yaminibisen2005@gmail.com", label: "Email", brand: "email" }
  ];

  return (
    <section 
      id="home" 
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        handleMouseLeave();
      }}
      className="min-h-screen relative flex items-center pt-36 pb-28 overflow-hidden bg-background-dark animate-theme-transition"
      style={shouldReduceMotion ? {} : {
        scale: heroScale,
        opacity: heroOpacity,
        filter: heroFilter
      }}
    >
      {/* 1. Aurora Background Blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div className="bg-[#5EEAD4] w-[400px] h-[400px] absolute -top-20 -left-20 rounded-full blur-[140px] opacity-10 animate-blob-1" />
        <div className="bg-[#14B8A6] w-[450px] h-[450px] absolute top-1/3 -right-20 rounded-full blur-[160px] opacity-[12%] animate-blob-2" />
        <div className="bg-[#60A5FA] w-[350px] h-[350px] absolute -bottom-10 left-1/3 rounded-full blur-[150px] opacity-[10%] animate-blob-3" />
      </div>

      {/* 2. Background Depth Gradients */}
      <div className="absolute inset-0 pointer-events-none mix-blend-soft-light select-none z-0" style={{
        background: `
          radial-gradient(circle at 15% 15%, rgba(94, 234, 212, 0.12) 0%, transparent 50%),
          radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.05) 0%, transparent 60%),
          radial-gradient(circle at 85% 85%, rgba(20, 184, 166, 0.12) 0%, transparent 50%)
        `
      }} />

      {/* 3. Background Vignette */}
      <div className="vignette-overlay" />

      {/* 4. Apple-inspired static noise texture overlay */}
      <div className="absolute inset-0 pointer-events-none z-0" style={{
        opacity: 0.02,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
      }} />

      {/* 5. Cursor Spotlight */}
      <motion.div
        className="absolute pointer-events-none rounded-full w-[450px] h-[450px] bg-[radial-gradient(circle,rgba(20,184,166,0.08)_0%,transparent_70%)] z-0"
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

      {/* 6. Premium Floating Particles (exactly 3) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {particlesData.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-accent-primary/25 shadow-[0_0_10px_var(--color-accent-primary)] blur-[0.5px]"
            style={{
              width: p.size,
              height: p.size,
              left: `${p.x}%`,
              top: `${p.y}%`,
            }}
            animate={{
              y: [0, -40, 40, 0],
              x: [0, 25, -25, 0],
              opacity: [0.15, 0.45, 0.15],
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

      <div className="max-w-[1440px] mx-auto px-8 md:px-16 relative z-10 w-full">
        <div className="grid lg:grid-cols-[55%_45%] gap-12 lg:gap-20 items-center">
          
          {/* Left Side: Pitch */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={leftVariants}
            className="text-center lg:text-left space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-accent-primary/5 border border-divider rounded-full text-accent-primary font-space text-xs font-semibold uppercase tracking-wider">
              <span>👨‍💻</span>
              <span>Developer portfolio</span>
            </div>

            <div className="space-y-6">
              <h2 className="text-text-muted font-space text-sm uppercase tracking-widest font-semibold">
                Hi, I'm
              </h2>
              <h1 className="font-orbitron font-extrabold text-5xl sm:text-6xl md:text-7xl lg:text-[80px] text-text-primary tracking-tighter leading-[1.05]">
                YAMINI BISEN
              </h1>

              <div className="font-accent italic text-xl md:text-2xl text-accent-secondary font-medium h-8 flex items-center justify-center lg:justify-start pt-2">
                <span>{text}</span>
                <span className="w-1 h-6 bg-accent-secondary ml-1 animate-pulse inline-block" />
              </div>
            </div>

            <p className="text-text-secondary font-space text-base md:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
              Building scalable and responsive full-stack applications using Java, Spring Boot, React, MySQL, and modern web technologies. Passionate about writing clean, efficient, and maintainable code.
            </p>
            
            {/* Actions with Magnetic button interactions & CSS shimmer */}
            <motion.div 
              variants={buttonVariants}
              className="flex flex-wrap gap-4 justify-center lg:justify-start"
            >
              <Magnetic>
                <motion.a
                  href="/resume/Yamini_Devraj_Bisen_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary shimmer-btn flex items-center justify-center space-x-2 h-12 px-6 cursor-pointer font-medium tracking-wide"
                  whileTap={{ scale: 0.98 }}
                  aria-label="Download Resume"
                >
                  <FaDownload />
                  <span>Download Resume</span>
                </motion.a>
              </Magnetic>

              <Magnetic>
                <motion.button
                  className="btn-secondary shimmer-btn flex items-center justify-center space-x-2 h-12 px-6 cursor-pointer font-medium tracking-wide"
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    const target = document.getElementById('projects');
                    if (target) {
                      const offset = 64;
                      const position = target.getBoundingClientRect().top + window.pageYOffset - offset;
                      window.scrollTo({ top: position, behavior: 'smooth' });
                    }
                  }}
                  aria-label="View Projects"
                >
                  <FaRocket />
                  <span>View Projects</span>
                </motion.button>
              </Magnetic>
            </motion.div>
          </motion.div>

          {/* Right Side: Redesigned Minimal Floating Avatar Section */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={rightVariants}
            className="flex flex-col justify-center items-center relative py-12"
          >
            {/* 1. Floating Avatar Container (Slow up/down bobbing 6s loop) */}
            <motion.div
              animate={shouldReduceMotion ? {} : {
                y: [0, -10, 0]
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              style={shouldReduceMotion ? {} : {
                x: parallax.x,
                y: parallax.y
              }}
              className="relative flex flex-col items-center justify-center select-none"
            >
              {/* Opportunities badge floating directly on top */}
              <div className="absolute -top-16 z-20">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-accent-primary/5 border border-accent-primary/15 backdrop-blur-md rounded-full shadow-sm">
                  <span className="w-1.5 h-1.5 bg-accent-primary rounded-full animate-pulse" />
                  <span className="text-accent-primary font-space text-[9px] font-semibold tracking-wider uppercase">
                    Open To Opportunities
                  </span>
                </div>
              </div>

              {/* Soft mint-green radial glow behind the profile card */}
              <motion.div 
                className="absolute -inset-10 rounded-[40px] bg-[radial-gradient(circle,rgba(52,211,153,0.12)_0%,transparent_70%)] pointer-events-none blur-xl"
                style={{ transform: "translateZ(-20px)" }}
                animate={shouldReduceMotion ? {} : {
                  scale: [1, 1.05, 1],
                  opacity: [0.8, 1, 0.8]
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Premium 3D Perspective Mouse Tilt Container (Glassmorphism ID/Badge shape) */}
              <motion.div 
                ref={avatarRef}
                onMouseMove={handleAvatarMouseMove}
                onMouseLeave={handleAvatarMouseLeave}
                className="relative rounded-[32px] w-56 h-[290px] sm:w-60 sm:h-[310px] p-3 border border-divider shadow-2xl z-10 bg-background-card/45 backdrop-blur-md flex flex-col justify-between cursor-pointer"
                style={{
                  transformStyle: "preserve-3d",
                  perspective: 1000,
                  rotateX: tilt.y,
                  rotateY: tilt.x
                }}
                animate={{
                  rotateX: tilt.y,
                  rotateY: tilt.x
                }}
                transition={{ type: 'spring', stiffness: 200, damping: 15, mass: 0.1 }}
              >
                {/* Center Profile Image with perspective pop */}
                <motion.div 
                  className="w-full h-[78%] rounded-2xl overflow-hidden border border-divider bg-black/20"
                  style={{ transform: "translateZ(30px)" }}
                >
                  <img
                    src={profileImage}
                    alt="Yamini Bisen"
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                {/* Professional Name/Tag at the bottom of the card */}
                <motion.div 
                  className="w-full py-1 px-2 flex flex-col items-start"
                  style={{ transform: "translateZ(45px)" }}
                >
                  <span className="text-[12px] font-orbitron font-extrabold text-text-primary uppercase tracking-wide">
                    YAMINI BISEN
                  </span>
                  <span className="text-[9px] font-space text-accent-primary font-medium tracking-wider uppercase">
                    Software Developer
                  </span>
                </motion.div>
              </motion.div>

              {/* 2. Floating Skill Badges (Java, React, Spring Boot) */}
              <SkillBadge icon={FaJava} text="Java" className="top-6 -left-14" delay={0.2} color="#007396" translateZVal={40} />
              <SkillBadge icon={FaReact} text="React" className="-top-6 -right-12" delay={0.8} color="#61DAFB" translateZVal={40} />
              <SkillBadge icon={SiSpringboot} text="Spring" className="bottom-12 right-14" delay={1.4} color="#6DB33F" translateZVal={40} />

            </motion.div>

            {/* macOS Dock-style Consolidated Social Dock */}
            <motion.div 
              variants={socialContainerVariants}
              initial="hidden"
              animate="visible"
              className="flex gap-4 mt-12 relative z-20 justify-center items-end h-16 px-5 py-2.5 bg-white/[0.02] border border-white/[0.06] backdrop-blur-xl rounded-[20px] shadow-2xl"
            >
              {socialItems.map((item, i) => {
                let scale = 1;
                let yOffset = 0;
                
                if (hoveredIndex !== null) {
                  if (hoveredIndex === i) {
                    scale = 1.25;
                    yOffset = -8;
                  } else if (Math.abs(hoveredIndex - i) === 1) {
                    scale = 1.12;
                    yOffset = -4;
                  }
                }
                
                return (
                  <motion.div
                    key={item.brand}
                    variants={socialItemVariants}
                    className="relative flex items-center justify-center"
                  >
                    <SocialButton
                      item={item}
                      scale={scale}
                      yOffset={yOffset}
                      onMouseEnter={() => setHoveredIndex(i)}
                      onMouseLeave={() => setHoveredIndex(null)}
                    />
                  </motion.div>
                );
              })}
            </motion.div>

          </motion.div>

        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center justify-center cursor-pointer group"
        onClick={() => {
          const target = document.getElementById('about');
          if (target) {
            const offset = 64;
            const position = target.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({ top: position, behavior: 'smooth' });
          }
        }}
      >
        <span className="text-[9px] font-space tracking-[0.25em] text-text-muted/50 group-hover:text-accent-primary uppercase mb-2 transition-colors duration-300">
          Scroll Down
        </span>
        <div className="w-5 h-8 rounded-full border border-divider group-hover:border-accent-primary/45 flex justify-center p-1.5 transition-colors duration-300">
          <motion.div
            className="w-1 h-1.5 bg-accent-primary rounded-full"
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

      <svg width="0" height="0" className="absolute pointer-events-none">
        <defs>
          <linearGradient id="instagram-gradient-hero" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F58529" />
            <stop offset="50%" stopColor="#DD2A7B" />
            <stop offset="100%" stopColor="#8134AF" />
          </linearGradient>
        </defs>
      </svg>
    </section>
  );
};

export default Hero;
