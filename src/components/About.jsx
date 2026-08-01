import { useState, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { 
  FaJava, 
  FaReact, 
  FaGithub, 
  FaLinkedin,
  FaInstagram,
  FaEnvelope,
  FaGitAlt, 
  FaServer 
} from 'react-icons/fa';
import { SiSpringboot, SiTailwindcss } from 'react-icons/si';
import profileImage from '../profile/Yamini.jpg - Copy.jpeg';

const About = () => {
  const shouldReduceMotion = useReducedMotion();
  const cardRef = useRef(null);

  // Mouse parallax tilt state for profile card
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleCardMouseMove = (e) => {
    if (shouldReduceMotion || (typeof window !== 'undefined' && window.innerWidth < 1024) || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXVal = e.clientX - rect.left - width / 2;
    const mouseYVal = e.clientY - rect.top - height / 2;
    const rX = -(mouseYVal / (height / 2)) * 8;
    const rY = (mouseXVal / (width / 2)) * 8;
    setTilt({ x: rY, y: rX });
  };

  const handleCardMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const timelineItems = [
    { year: '2023 – Present', title: 'Bachelor of CSE Student', desc: 'Computer Science Engineering Student at TGPCET, Nagpur (CGPA 9.68).' },
    { year: '2023 – 2024', title: 'Java Full Stack Developer', desc: 'Proficient in Java Core, OOP design patterns, Spring Boot APIs, and React architectures.' },
    { year: '2024', title: 'Frontend Developer Intern', desc: 'Completed frontend engineering internship at Athenura Technologies building responsive UIs.' },
    { year: '2024', title: 'Hackathon Winner', desc: '1st Prize Winner at IT Vedant National Hackathon & 2nd Runner-Up at Athenura Technologies.' }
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

  const socialLinks = [
    { icon: FaGithub, href: "https://github.com/yaminibisen", label: "GitHub" },
    { icon: FaLinkedin, href: "https://linkedin.com/in/yaminibisen", label: "LinkedIn" },
    { icon: FaInstagram, href: "https://www.instagram.com/itz_yami_2005/", label: "Instagram" },
    { icon: FaEnvelope, href: "mailto:yaminibisen2005@gmail.com", label: "Email" }
  ];

  return (
    <section 
      id="about" 
      className="relative bg-[#020617] animate-theme-transition pt-20 pb-28 px-6 max-w-[1440px] mx-auto text-left"
    >
      {/* 1. Low-opacity grid pattern background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0" />

      {/* 2. Soft teal ambient background glow */}
      <div className="absolute top-1/4 left-10 w-[450px] h-[450px] rounded-full bg-[#14B8A6]/6 blur-[150px] pointer-events-none z-0" />
      <div className="absolute bottom-1/4 right-10 w-[450px] h-[450px] rounded-full bg-[#38E6B0]/5 blur-[160px] pointer-events-none z-0" />

      {/* 3. Floating decorative SVG hexagons */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-20">
        <motion.div 
          className="absolute top-[15%] right-[8%] w-14 h-14 text-[#38E6B0]"
          animate={shouldReduceMotion ? {} : { y: [0, -12, 0], rotate: [0, 45, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="50,5 90,27.5 90,72.5 50,95 10,72.5 10,27.5" />
          </svg>
        </motion.div>
        <motion.div 
          className="absolute bottom-[10%] left-[5%] w-20 h-20 text-[#38E6B0]"
          animate={shouldReduceMotion ? {} : { y: [0, 15, 0], rotate: [0, -30, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        >
          <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5">
            <polygon points="50,5 90,27.5 90,72.5 50,95 10,72.5 10,27.5" />
          </svg>
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10 space-y-12">
        
        {/* Section Heading at TOP CENTER */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center space-y-2"
        >
          <span className="px-3.5 py-1 bg-accent-primary/10 text-accent-primary border border-accent-primary/20 rounded-full text-[10px] font-space font-semibold uppercase tracking-widest inline-block">
            GET TO KNOW ME
          </span>
          <h2 className="font-orbitron font-extrabold text-4xl sm:text-5xl text-text-primary tracking-tight leading-none flex items-center justify-center gap-3">
            <span>About</span>
            <span className="bg-gradient-to-r from-[#38E6B0] to-[#22C55E] bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-[#38E6B0] to-transparent mx-auto rounded-full mt-2" />
        </motion.div>

        {/* Two-Column Layout */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* LEFT COLUMN: Personal Profile Card Only */}
          <motion.div 
            initial={{ opacity: 0, x: -60, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
            className="lg:col-span-5 relative flex flex-col items-center"
          >
            {/* Ambient teal glow behind card */}
            <div className="absolute -inset-6 rounded-[36px] bg-[radial-gradient(circle,rgba(56,230,176,0.15)_0%,transparent_70%)] pointer-events-none blur-2xl z-0" />

            {/* Profile Card Container with Floating Loop & Mouse Parallax */}
            <motion.div 
              ref={cardRef}
              onMouseMove={handleCardMouseMove}
              onMouseLeave={handleCardMouseLeave}
              animate={shouldReduceMotion ? {} : {
                rotateX: tilt.y,
                rotateY: tilt.x,
                y: [0, -6, 0]
              }}
              transition={{
                y: { duration: 5.5, repeat: Infinity, ease: "easeInOut" },
                rotateX: { type: "spring", stiffness: 200, damping: 15 },
                rotateY: { type: "spring", stiffness: 200, damping: 15 }
              }}
              className="relative w-full rounded-[28px] p-5 border border-white/10 hover:border-[#38E6B0]/40 bg-gradient-to-b from-[#0C1527]/90 via-[#070D18]/90 to-[#040810]/95 backdrop-blur-xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)] flex flex-col items-center text-center space-y-3.5 transition-colors duration-500 shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)] z-10 group"
              style={{ transformStyle: "preserve-3d", perspective: 1000 }}
            >
              {/* Floating hexagon icon overlay */}
              <motion.div
                className="absolute top-3.5 right-3.5 w-5 h-5 text-[#38E6B0]/30 pointer-events-none"
                animate={shouldReduceMotion ? {} : { y: [0, -4, 0], rotate: [0, 20, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              >
                <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polygon points="50,5 90,27.5 90,72.5 50,95 10,72.5 10,27.5" />
                </svg>
              </motion.div>

              {/* Photo Frame */}
              <div className="relative w-full aspect-[16/11] rounded-[18px] overflow-hidden border border-white/10 shadow-lg bg-black/30">
                <img
                  src={profileImage}
                  alt="Yamini Bisen"
                  className="w-full h-full object-cover object-[center_30%] scale-135 transition-transform duration-700 ease-out group-hover:scale-140"
                />
              </div>

              {/* Profile Information Block */}
              <div className="space-y-1 w-full pt-1">
                <h3 className="font-orbitron font-extrabold text-xl text-text-primary tracking-wide">
                  Yamini Bisen
                </h3>
                <p className="font-space text-xs text-[#38E6B0] font-bold tracking-widest uppercase">
                  Java Full Stack Developer
                </p>
                <p className="font-space text-[11px] text-text-secondary pt-0.5">
                  4th Year Computer Science Engineering Student
                </p>
                <p className="font-space text-[11px] text-text-muted">
                  TGPCET, Nagpur
                </p>
                <p className="font-space text-[11px] text-text-secondary pt-0.5">
                  Frontend Developer Intern @ <span className="text-[#38E6B0] font-semibold">Athenura Technologies</span>
                </p>

                {/* Status Badge */}
                <div className="pt-2">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-[#22C55E]/10 border border-[#22C55E]/30 rounded-full text-[#38E6B0] font-space text-[11px] font-bold uppercase tracking-wider shadow-[0_0_10px_rgba(34,197,94,0.15)]">
                    <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse shadow-[0_0_6px_#22C55E]" />
                    <span>Open to Work</span>
                  </span>
                </div>
              </div>

              {/* Social Media Row */}
              <div className="flex gap-3 justify-center pt-2.5 w-full border-t border-white/[0.06]">
                {socialLinks.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <motion.a
                      key={idx}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ 
                        y: -6, 
                        scale: 1.15, 
                        rotate: 5,
                        transition: { type: "spring", stiffness: 350, damping: 15 } 
                      }}
                      whileTap={{ scale: 0.92 }}
                      className="w-9 h-9 rounded-full bg-white/[0.03] border border-white/[0.08] hover:border-[#38E6B0] hover:text-[#38E6B0] flex items-center justify-center text-text-secondary transition-colors duration-300 hover:shadow-[0_0_15px_rgba(56,230,176,0.5)]"
                      title={item.label}
                    >
                      <Icon size={16} />
                    </motion.a>
                  );
                })}
              </div>

            </motion.div>
          </motion.div>

          {/* RIGHT COLUMN: Child Entrance Animation */}
          <motion.div 
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            {/* 1. Introduction Paragraph */}
            <p className="text-text-secondary font-space text-sm sm:text-base leading-relaxed font-light">
              Building scalable and responsive full-stack applications using Java, Spring Boot, React, MySQL, and modern web technologies. Specialized in designing high-performance backend pipelines, clean microservices, and interactive user interfaces.
            </p>

            {/* 2. Core Skills */}
            <div className="space-y-3">
              <h3 className="font-orbitron font-bold text-base text-text-primary uppercase tracking-wide flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#38E6B0]" />
                <span>Core Skills</span>
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {skills.map((skill, idx) => {
                  const Icon = skill.icon;
                  return (
                    <motion.div
                      key={idx}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="px-3.5 py-1.5 bg-white/[0.03] border border-white/[0.08] hover:border-[#38E6B0]/40 hover:bg-[#38E6B0]/10 rounded-full text-xs font-space font-medium text-text-secondary hover:text-text-primary flex items-center gap-2 transition-all duration-300 cursor-default shadow-sm"
                    >
                      <Icon size={13} style={{ color: skill.color }} />
                      <span>{skill.name}</span>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* 3. Professional Timeline */}
            <div className="space-y-3 pt-1">
              <h3 className="font-orbitron font-bold text-base text-text-primary uppercase tracking-wide flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#38E6B0]" />
                <span>Professional Timeline</span>
              </h3>
              
              <div className="relative pl-6 border-l-2 border-white/10 space-y-4 pt-1">
                {timelineItems.map((item, idx) => (
                  <motion.div 
                    key={idx} 
                    whileHover={{ x: 6 }}
                    className="relative pl-5 group cursor-pointer"
                  >
                    {/* Glowing timeline dot */}
                    <div className="absolute left-0 top-1.5 -translate-x-1/2 z-10 flex items-center justify-center">
                      <div className="w-3 h-3 rounded-full bg-[#0A111F] border-2 border-[#38E6B0] group-hover:bg-[#38E6B0] shadow-[0_0_10px_rgba(56,230,176,0.6)] transition-colors duration-300" />
                    </div>

                    <div className="space-y-0.5">
                      <span className="text-[10px] font-mono text-[#38E6B0] font-bold uppercase tracking-wider">
                        {item.year}
                      </span>
                      <h4 className="font-space text-xs sm:text-sm font-bold text-text-primary uppercase tracking-wide group-hover:text-[#38E6B0] transition-colors duration-300">
                        {item.title}
                      </h4>
                      <p className="text-text-secondary font-space text-xs font-light leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
