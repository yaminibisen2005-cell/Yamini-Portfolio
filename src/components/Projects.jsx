import { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useMotionValueEvent, useTransform } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaCheck } from 'react-icons/fa';
import retailBillingImage from '../project/RetailBillingSoftware.jpg.png';
import fashionOasisImage from '../project/fashion-oasis.png';
import signLanguageImage from '../project/AI-Sign-Language-Translator.png';
import studentManagementImage from '../project/StudenMangement.png';
import krishiMitraImage from '../project/krishimitra.jpg.png';
import portfolioImage from '../project/PersonalPorfolio.jpg.png';

const Projects = () => {
  const projects = [
    {
      title: 'Personal Portfolio',
      description: 'A modern cyberpunk-inspired developer portfolio built with React, Vite, Tailwind CSS, and Framer Motion.',
      tech: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
      features: [
        'Cyberpunk Theme',
        'Responsive Design',
        'Smooth Animations',
        'Glassmorphism UI',
        'Interactive Components',
        'Performance Optimized'
      ],
      github: 'https://github.com/yaminibisen2005-cell/Yamini-Portfolio',
      demo: 'https://yamini-portfolio-y9cd.vercel.app/',
      image: portfolioImage,
      badgeText: 'PERSONAL PROJECT'
    },
    {
      title: 'BillNova Retail Billing Software',
      description: 'A full-stack retail billing and inventory management system with billing, inventory tracking, customer management, analytics dashboard, and reporting.',
      tech: ['React', 'Spring Boot', 'MySQL'],
      features: [
        'Billing System',
        'Inventory Management',
        'Customer Management',
        'Dashboard Analytics',
        'Sales Reports',
        'Invoice Generation'
      ],
      github: 'https://github.com/yaminibisen2005-cell/Reta',
      demo: 'https://reta-kappa.vercel.app',
      image: retailBillingImage,
      badgeText: 'PERSONAL PROJECT'
    },
    {
      title: 'Student Management System',
      description: 'A comprehensive academic portal for student registration, course enrollment, fee payments, and grade reports with role-based access.',
      tech: ['React', 'Spring Boot', 'MySQL', 'REST API'],
      features: [
        'Student Registration',
        'Course Enrollment',
        'Fee Payments Portal',
        'Academic Reports',
        'Role-based Security',
        'Database Logging'
      ],
      github: 'https://github.com/yaminibisen2005-cell/StudentManagementSystem',
      demo: 'Coming Soon',
      image: studentManagementImage,
      badgeText: 'PERSONAL PROJECT'
    },
    {
      title: 'KrishiMitra – AI Farmer Assistant',
      description: 'An AI-powered smart farming platform that provides crop recommendations, weather forecasting, disease detection, and market price insights.',
      tech: ['React', 'Spring Boot', 'MySQL', 'REST API'],
      features: [
        'Crop Recommendations',
        'Weather Forecasting',
        'Disease Detection',
        'Market Price Updates',
        'AI Assistance',
        'Farmer Dashboard'
      ],
      github: 'https://github.com/yaminibisen2005-cell/KrishiMitra_new',
      demo: 'https://krishi-mitra-tan.vercel.app',
      image: krishiMitraImage,
      badgeText: 'PERSONAL PROJECT'
    },
    {
      title: 'AI Sign Language Translator',
      role: 'Frontend Developer',
      description: 'Developed an AI-powered Sign Language Translator with a modern React frontend, responsive UI, real-time gesture recognition integration, and accessibility-focused user experience during my internship at Athenura Technologies.',
      tech: ['React', 'FastAPI', 'Python', 'AI/ML'],
      features: [
        'Real-time Detection',
        'AI Prediction',
        'Hand Gesture Recognition',
        'Live Camera Support',
        'Accessible Interface',
        'Responsive UI'
      ],
      github: 'https://github.com/yaminibisen2005-cell/sign-language-translator-frontend',
      demo: 'https://ai-sign-language-translator-pro-2hxa.onrender.com/',
      image: signLanguageImage,
      badgeText: 'ATHENURA INTERNSHIP PROJECT'
    },
    {
      title: 'Fashion Oasis',
      role: 'Frontend Team Leader',
      description: 'Worked as Frontend Team Leader to build a premium jewellery e-commerce platform using React, Tailwind CSS, Framer Motion, responsive design, reusable components, and modern UI/UX.',
      tech: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
      features: [
        'Luxury Jewellery UI',
        'Responsive Design',
        'Product Categories',
        'Interactive Components',
        'Premium Animations',
        'Mobile Friendly'
      ],
      github: 'https://github.com/yaminibisen2005-cell/Fashion-oasis',
      demo: 'https://fashion-oasis-zeta.vercel.app/',
      image: fashionOasisImage,
      badgeText: 'ATHENURA INTERNSHIP PROJECT'
    },
  ];

  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const [activeIndex, setActiveIndex] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const index = Math.min(
      projects.length - 1,
      Math.floor(latest * projects.length)
    );
    setActiveIndex(index);
  });

  // Slow parallax effect for background relative to scrolling past this section
  const bgY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const prevIndex = Math.max(0, activeIndex - 1);

  // Math mapping for scroll-driven stacked card overlaps
  const getCardTransforms = (index) => {
    const segment = 1 / projects.length;
    const center = index * segment;
    
    const enterStart = center - segment * 0.8;
    const enterEnd = center;
    const exitStart = center + segment;
    const exitEnd = center + segment + segment * 0.8;
    const fadeOut = center + segment + segment * 1.5;
    
    const k0 = Math.max(0, enterStart);
    const k1 = Math.max(0, enterEnd);
    const k2 = Math.min(1, exitStart);
    const k3 = Math.min(1, exitEnd);
    const k4 = Math.min(1, fadeOut);
    
    const keyframes = Array.from(new Set([k0, k1, k2, k3, k4])).sort((a, b) => a - b);
    
    const getY = (val) => {
      if (val < k1) {
        const pct = (val - k0) / (k1 - k0 || 1);
        return 450 - pct * 450;
      } else if (val <= k2) {
        return 0;
      } else if (val < k3) {
        const pct = (val - k2) / (k3 - k2 || 1);
        return -pct * 25;
      } else {
        return -25;
      }
    };
    
    const getScale = (val) => {
      if (val <= k2) {
        return 1.0;
      } else if (val < k3) {
        const pct = (val - k2) / (k3 - k2 || 1);
        return 1.0 - pct * 0.05;
      } else {
        return 0.95;
      }
    };
    
    const getOpacity = (val) => {
      if (val < k0) return 0;
      if (val < k1) {
        return (val - k0) / (k1 - k0 || 1);
      }
      if (val <= k2) return 1;
      if (val < k3) {
        const pct = (val - k2) / (k3 - k2 || 1);
        return 1.0 - pct * 0.60;
      }
      if (val < k4) {
        const pct = (val - k3) / (k4 - k3 || 1);
        return 0.40 - pct * 0.40;
      }
      return 0;
    };
    
    return {
      keyframes,
      yValues: keyframes.map(getY),
      scaleValues: keyframes.map(getScale),
      opacityValues: keyframes.map(getOpacity)
    };
  };

  const t0 = getCardTransforms(0);
  const y0 = useTransform(scrollYProgress, t0.keyframes, t0.yValues);
  const s0 = useTransform(scrollYProgress, t0.keyframes, t0.scaleValues);
  const o0 = useTransform(scrollYProgress, t0.keyframes, t0.opacityValues);

  const t1 = getCardTransforms(1);
  const y1 = useTransform(scrollYProgress, t1.keyframes, t1.yValues);
  const s1 = useTransform(scrollYProgress, t1.keyframes, t1.scaleValues);
  const o1 = useTransform(scrollYProgress, t1.keyframes, t1.opacityValues);

  const t2 = getCardTransforms(2);
  const y2 = useTransform(scrollYProgress, t2.keyframes, t2.yValues);
  const s2 = useTransform(scrollYProgress, t2.keyframes, t2.scaleValues);
  const o2 = useTransform(scrollYProgress, t2.keyframes, t2.opacityValues);

  const t3 = getCardTransforms(3);
  const y3 = useTransform(scrollYProgress, t3.keyframes, t3.yValues);
  const s3 = useTransform(scrollYProgress, t3.keyframes, t3.scaleValues);
  const o3 = useTransform(scrollYProgress, t3.keyframes, t3.opacityValues);

  const t4 = getCardTransforms(4);
  const y4 = useTransform(scrollYProgress, t4.keyframes, t4.yValues);
  const s4 = useTransform(scrollYProgress, t4.keyframes, t4.scaleValues);
  const o4 = useTransform(scrollYProgress, t4.keyframes, t4.opacityValues);

  const t5 = getCardTransforms(5);
  const y5 = useTransform(scrollYProgress, t5.keyframes, t5.yValues);
  const s5 = useTransform(scrollYProgress, t5.keyframes, t5.scaleValues);
  const o5 = useTransform(scrollYProgress, t5.keyframes, t5.opacityValues);

  const cardTransforms = [
    { y: y0, scale: s0, opacity: o0 },
    { y: y1, scale: s1, opacity: o1 },
    { y: y2, scale: s2, opacity: o2 },
    { y: y3, scale: s3, opacity: o3 },
    { y: y4, scale: s4, opacity: o4 },
    { y: y5, scale: s5, opacity: o5 }
  ];

  return (
    <section 
      id="projects"
      ref={containerRef} 
      style={{ backgroundColor: "rgba(8, 17, 29, 0.55)" }} 
      className="relative h-[480vh] w-full scroll-mt-24"
    >
      
      {/* 1. Ambient parallax background of the previous project screenshot (blur 6px, opacity 6%) */}
      <div className="absolute inset-0 pointer-events-none select-none z-0 overflow-hidden opacity-[0.04] sm:opacity-[0.06]">
        <AnimatePresence mode="wait">
          <motion.img
            key={prevIndex}
            src={projects[prevIndex].image}
            style={{ y: bgY }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 w-full h-full object-cover blur-[6px]"
          />
        </AnimatePresence>
      </div>

      {/* 2. Pinning Sticky Container */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center items-center overflow-hidden">
        <div className="relative z-10 w-full flex flex-col items-center mx-auto px-6 md:px-12 h-full justify-center">
          
          {/* Header Area */}
          <div className="text-center z-20">
            <span className="px-3.5 py-1 bg-accent-primary/10 text-accent-primary border border-accent-primary/20 rounded-full text-[9px] font-space font-semibold uppercase tracking-widest inline-block mb-3">
              PORTFOLIO
            </span>
            <p className="text-text-secondary font-space text-[10px] sm:text-xs leading-relaxed max-w-xl mx-auto font-normal uppercase tracking-widest mb-3">
              Curated end-to-end full stack architecture.
            </p>
            <h2 className="font-orbitron font-extrabold text-3xl sm:text-4xl text-text-primary tracking-tight leading-none mb-3">
              Featured Projects
            </h2>
            <div className="w-12 h-0.5 bg-[#38E6B0] mx-auto rounded-full mt-4" />
          </div>

          {/* Centered Stack Container (perfectly centered below header) */}
          <div className="relative w-full max-w-[900px] h-[500px] mx-auto mt-[90px]">
            {projects.map((project, index) => {
              const { y, scale, opacity } = cardTransforms[index];
              const isActive = index === activeIndex;
              
              return (
                <motion.div
                  key={index}
                  style={{
                    y,
                    scale,
                    opacity,
                    zIndex: index,
                    pointerEvents: isActive ? "auto" : "none"
                  }}
                  className="group/card absolute inset-0 w-full h-full bg-[#0C1423]/85 backdrop-blur-[18px] border-[1.5px] border-[#34D399]/45 hover:border-[#38E6B0]/70 rounded-[28px] overflow-hidden shadow-[0_25px_80px_rgba(0,0,0,0.45),0_0_25px_rgba(16,185,129,0.15),inset_0_0_0_1px_rgba(255,255,255,0.06)] hover:shadow-[0_30px_90px_rgba(0,0,0,0.55),0_0_35px_rgba(16,185,129,0.25),inset_0_0_0_1px_rgba(255,255,255,0.1)] transition-all duration-300 flex flex-col"
                >
                  {/* Top: 55% Project Image Panel */}
                  <div className="w-full h-[55%] relative overflow-hidden group rounded-t-[28px]">
                    <motion.img 
                      src={project.image} 
                      alt={project.title}
                      whileHover={isActive ? { scale: 1.03 } : {}}
                      transition={{ duration: 0.4 }}
                      className="w-full h-full object-cover transition-transform duration-750 ease-out"
                    />
                    
                    {/* Subtle bottom gradient overlay for readability */}
                    <div 
                      className="absolute inset-x-0 bottom-0 h-1/4 pointer-events-none" 
                      style={{
                        background: "linear-gradient(to top, rgba(0,0,0,.55), rgba(0,0,0,.12), transparent)"
                      }}
                    />
                    
                    {/* Top-Left Badge */}
                    <div className="absolute top-5 left-5 px-2.5 py-0.5 bg-accent-primary/10 border border-accent-primary/30 backdrop-blur-md rounded-full">
                      <span className="text-[8px] font-space text-accent-primary uppercase tracking-wider font-semibold">
                        {project.badgeText}
                      </span>
                    </div>

                    {/* Top-Right Pill */}
                    <div className="absolute top-5 right-5 px-3 py-1 bg-background-card/90 border border-white/5 backdrop-blur-md rounded-full">
                      <span className="flex items-center gap-1.5 text-[9px] font-space text-accent-primary uppercase tracking-wider font-semibold">
                        <span className="w-1.5 h-1.5 bg-accent-primary rounded-full animate-pulse" />
                        LIVE WEBSITE
                      </span>
                    </div>
                  </div>

                  {/* Bottom: 45% Details Dashboard */}
                  <div className="w-full h-[45%] p-4 md:px-6 md:py-4 flex flex-col justify-center text-left">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center h-full">
                      
                      {/* Left Block: Title, Description, Tech */}
                      <div className="md:col-span-7 space-y-3">
                        <div>
                          <h3 className="font-orbitron font-extrabold text-xl sm:text-2xl text-text-primary leading-tight">
                            {project.title}
                          </h3>
                          {project.role && (
                            <span className="text-[10px] font-space text-accent-secondary font-bold tracking-wider uppercase inline-block mt-0.5">
                              {project.role}
                            </span>
                          )}
                        </div>

                        <p className="text-text-secondary font-space text-xs leading-relaxed font-light line-clamp-3 md:line-clamp-2">
                          {project.description}
                        </p>

                        {/* Tech stack pills */}
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {project.tech.map((badge, bIdx) => (
                            <span
                              key={bIdx}
                              className="px-2 py-0.5 bg-accent-primary/5 text-accent-primary border border-white/[0.05] rounded text-[10px] font-space font-medium inline-block"
                            >
                              {badge}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Right Block: Key Features & Action Buttons */}
                      <div className="md:col-span-5 flex flex-col justify-between h-full space-y-4">
                        <div>
                          <h4 className="font-space font-semibold text-text-primary text-[10px] mb-2 uppercase tracking-wide">Key Features:</h4>
                          <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5">
                            {project.features.slice(0, 4).map((feature, fIdx) => (
                              <li
                                key={fIdx}
                                className="text-text-secondary font-space text-[10px] flex items-center font-light leading-tight"
                              >
                                <FaCheck className="text-accent-primary mr-1.5 flex-shrink-0" size={6} />
                                <span className="truncate" title={feature}>{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Action buttons */}
                        <div className="flex gap-3 pt-3 border-t border-white/[0.05]">
                          <motion.a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 h-9.5 rounded-xl border border-white/10 hover:border-[#38E6B0]/50 text-text-secondary hover:text-[#38E6B0] flex items-center justify-center space-x-2 text-[10px] font-semibold cursor-pointer transition-all duration-300 hover:-translate-y-0.5"
                            whileTap={{ scale: 0.98 }}
                          >
                            <FaGithub size={11} />
                            <span>GitHub</span>
                          </motion.a>

                          {project.demo && project.demo !== 'Coming Soon' ? (
                            <motion.a
                              href={project.demo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex-1 h-9.5 rounded-xl bg-gradient-to-r from-[#22C55E] to-[#38E6B0] text-black hover:shadow-[0_0_20px_rgba(56,230,176,0.4)] flex items-center justify-center space-x-2 text-[10px] font-bold cursor-pointer transition-all duration-300 hover:-translate-y-0.5"
                              whileTap={{ scale: 0.98 }}
                            >
                              <FaExternalLinkAlt size={9} />
                              <span>Live Demo</span>
                            </motion.a>
                          ) : (
                            <div
                              className="flex-1 h-9.5 rounded-xl bg-white/[0.04] border border-white/10 text-text-muted flex items-center justify-center space-x-2 text-[10px] font-semibold cursor-not-allowed opacity-60"
                              title="Live Demo Coming Soon"
                            >
                              <FaExternalLinkAlt size={9} />
                              <span>Coming Soon</span>
                            </div>
                          )}
                        </div>
                      </div>

                    </div>
                  </div>
                </motion.div>
              );
            })}

            {/* Right Side: Navigator Column (Absolutely placed next to centered card) */}
            <div className="hidden lg:block absolute left-[calc(100%+32px)] top-1/2 -translate-y-1/2 w-[280px] shrink-0">
              <div className="flex flex-col gap-4 text-left font-space border-l border-white/[0.05] pl-6 py-2">
                {projects.map((proj, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <div 
                      key={idx} 
                      onClick={() => {
                        if (containerRef.current) {
                          const rect = containerRef.current.getBoundingClientRect();
                          const sectionHeight = rect.height;
                          const targetScroll = window.pageYOffset + rect.top + (idx / projects.length) * sectionHeight;
                          window.scrollTo({ top: targetScroll, behavior: 'smooth' });
                        }
                      }}
                      className="group cursor-pointer flex items-center gap-3 transition-all duration-300 select-none"
                    >
                      <span className="flex items-center gap-2">
                        {isActive && (
                          <motion.span 
                            layoutId="lineIndicator"
                            className="w-4 h-0.5 bg-[#38E6B0]"
                          />
                        )}
                        <span className={`text-[10px] font-mono tracking-wider transition-colors duration-300 ${
                          isActive ? 'text-[#38E6B0] font-bold' : 'text-text-muted/30 group-hover:text-text-muted/65'
                        }`}>
                          {`0${idx + 1}`}
                        </span>
                      </span>
                      <span className={`text-xs tracking-wide transition-all duration-300 whitespace-normal break-words leading-snug flex-1 ${
                        isActive 
                          ? 'text-text-primary font-semibold translate-x-1' 
                          : 'text-text-muted/40 group-hover:text-text-muted/70 group-hover:translate-x-0.5'
                      }`}>
                        {idx === 4 ? 'KrishiMitra – AI Farmer Assistant' : proj.title}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Projects;
