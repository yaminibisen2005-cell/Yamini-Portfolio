import { motion, useReducedMotion } from 'framer-motion';
import { 
  FaBuilding, 
  FaUserTie, 
  FaUserShield, 
  FaProjectDiagram, 
  FaCalendarAlt, 
  FaGlobe, 
  FaCheckCircle,
  FaExternalLinkAlt,
  FaGithub,
  FaCode
} from 'react-icons/fa';

const Experience = () => {
  const shouldReduceMotion = useReducedMotion();

  const keyContributions = [
    'Led frontend development as Team Leader',
    'Assigned and reviewed team tasks',
    'Built responsive React components',
    'Integrated REST APIs',
    'Collaborated using Git & GitHub',
    'Optimized UI performance',
    'Improved reusable component architecture',
    'Participated in client-oriented development',
  ];

  const projectsDelivered = [
    {
      title: 'AI Sign Language Translator',
      role: 'Frontend Developer',
      status: 'Completed',
      description: 'Developed an AI-powered Sign Language Translator with a modern React frontend, responsive UI, real-time gesture recognition integration, and accessibility-focused user experience during my internship at Athenura Technologies.',
      technologies: ['React', 'FastAPI', 'Python', 'AI/ML'],
      demoUrl: 'https://ai-sign-language-translator-pro-2hxa.onrender.com/',
      githubUrl: 'https://github.com/yaminibisen2005-cell/sign-language-translator-frontend',
    },
    {
      title: 'Fashion Oasis',
      role: 'Frontend Team Leader',
      status: 'Completed',
      description: 'Worked as Frontend Team Leader to build a premium jewellery e-commerce platform using React, Tailwind CSS, Framer Motion, responsive design, reusable components, and modern UI/UX.',
      technologies: ['React', 'Tailwind CSS', 'Framer Motion', 'GitHub'],
      demoUrl: 'https://fashion-oasis-zeta.vercel.app/',
      githubUrl: 'https://github.com/yaminibisen2005-cell/Fashion-oasis',
    },
  ];

  const companyDetails = [
    { label: 'Company', value: 'Athenura Technologies', icon: FaBuilding },
    { label: 'Role', value: 'Frontend Developer Intern', icon: FaUserTie },
    { label: 'Leadership', value: 'Frontend Team Leader', icon: FaUserShield },
    { label: 'Projects Completed', value: '2 Delivered', icon: FaProjectDiagram },
    { label: 'Duration', value: 'June 2026 – Present', icon: FaCalendarAlt },
    { label: 'Work Mode', value: 'Remote', icon: FaGlobe },
  ];

  return (
    <section 
      id="experience" 
      className="relative overflow-hidden bg-[#020617] animate-theme-transition pt-20 pb-28 px-6 max-w-[1440px] mx-auto text-left"
    >
      {/* 1. Low-opacity grid pattern background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0" />

      {/* 2. Soft teal ambient background glow */}
      <div className="absolute top-1/4 left-10 w-[500px] h-[500px] rounded-full bg-[#14B8A6]/6 blur-[160px] pointer-events-none z-0" />
      <div className="absolute bottom-10 right-10 w-[450px] h-[450px] rounded-full bg-[#38E6B0]/5 blur-[160px] pointer-events-none z-0" />

      {/* 3. Floating decorative SVG hexagons */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-20">
        <motion.div 
          className="absolute top-[10%] right-[8%] w-16 h-16 text-[#38E6B0]"
          animate={shouldReduceMotion ? {} : { y: [0, -14, 0], rotate: [0, 45, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="50,5 90,27.5 90,72.5 50,95 10,72.5 10,27.5" />
          </svg>
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10 space-y-12">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center space-y-3 max-w-4xl mx-auto"
        >
          <span className="px-3.5 py-1 bg-accent-primary/10 text-accent-primary border border-accent-primary/20 rounded-full text-[10px] font-space font-semibold uppercase tracking-widest inline-block">
            INDUSTRY EXPERIENCE
          </span>

          <h2 className="font-orbitron font-extrabold text-4xl sm:text-5xl text-text-primary tracking-tight leading-none flex items-center justify-center gap-3">
            <span>Professional</span>
            <span className="bg-gradient-to-r from-white via-[#F1F5F9] to-[#38E6B0] bg-clip-text text-transparent">Experience</span>
          </h2>

          {/* Badges Row */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
            <span className="px-3.5 py-1 bg-[#38E6B0]/10 text-[#38E6B0] border border-[#38E6B0]/30 rounded-full font-space text-[10.5px] font-bold uppercase tracking-wider shadow-[0_0_10px_rgba(56,230,176,0.2)]">
              Frontend Developer Intern @ Athenura Technologies
            </span>
            <span className="px-3.5 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/30 rounded-full font-space text-[10.5px] font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-[0_0_10px_rgba(245,158,11,0.2)]">
              <FaUserShield size={11} />
              <span>Team Leader</span>
            </span>
            <span className="px-3.5 py-1 bg-[#22C55E]/10 text-[#38E6B0] border border-[#22C55E]/30 rounded-full font-space text-[10.5px] font-bold uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse shadow-[0_0_8px_#22C55E]" />
              <span>Currently Working</span>
            </span>
          </div>

          <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-[#38E6B0] to-transparent mx-auto rounded-full mt-2" />
        </motion.div>

        {/* Main Experience Card (2 Columns) */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
          className="relative p-6 sm:p-10 rounded-[28px] bg-gradient-to-br from-[#0F172A]/90 via-[#0A111F]/85 to-[#040810]/95 backdrop-blur-xl border border-white/10 hover:border-[#38E6B0]/50 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7),inset_0_1px_1px_rgba(255,255,255,0.1)] transition-colors duration-500 space-y-8"
        >
          {/* Top Reflection Glare */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#38E6B0]/50 to-transparent pointer-events-none" />

          {/* Intro Description */}
          <div className="space-y-2 border-b border-white/[0.08] pb-6">
            <h3 className="font-orbitron font-extrabold text-2xl text-text-primary flex items-center gap-3">
              <FaBuilding className="text-[#38E6B0]" size={20} />
              <span>Athenura Technologies Internship</span>
            </h3>
            <p className="text-text-secondary font-space text-xs sm:text-sm font-light leading-relaxed pt-1">
              Working as a Frontend Developer Intern at Athenura Technologies, contributing to production-ready React applications while leading frontend development for multiple real-world projects. Responsible for UI architecture, responsive design, Git collaboration, and team coordination.
            </p>
          </div>

          {/* 2 Column Layout: Left Key Contributions & Right Company Summary */}
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Key Contributions */}
            <div className="lg:col-span-7 space-y-4">
              <h4 className="font-orbitron font-bold text-xs uppercase tracking-wider text-text-primary flex items-center gap-2">
                <FaCheckCircle className="text-[#38E6B0]" size={13} />
                <span>KEY CONTRIBUTIONS</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {keyContributions.map((item, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ scale: 1.02, x: 3 }}
                    className="p-3 rounded-xl bg-white/[0.03] border border-white/10 hover:border-[#38E6B0]/50 flex items-center gap-2.5 transition-colors duration-300"
                  >
                    <span className="text-[#38E6B0] font-bold text-xs">✔</span>
                    <span className="text-text-secondary font-space text-xs font-light leading-snug">
                      {item}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right Column: Company & Leadership Overview Cards */}
            <div className="lg:col-span-5 space-y-2.5">
              <h4 className="font-orbitron font-bold text-xs uppercase tracking-wider text-text-primary flex items-center gap-2 mb-3">
                <FaUserShield className="text-[#38E6B0]" size={13} />
                <span>Role Summary</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {companyDetails.map((det, dIdx) => {
                  const Icon = det.icon;
                  return (
                    <div 
                      key={dIdx} 
                      className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 hover:border-[#38E6B0]/40 space-y-1 transition-colors duration-300"
                    >
                      <div className="flex items-center gap-2 text-text-muted font-space text-[10px] uppercase font-semibold tracking-wider">
                        <Icon className="text-[#38E6B0]" size={11} />
                        <span>{det.label}</span>
                      </div>
                      <div className="text-text-primary font-space text-xs font-bold truncate">
                        {det.value}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </motion.div>

        {/* Projects Delivered at Athenura */}
        <div className="space-y-6 pt-4">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-3">
            <h3 className="font-orbitron font-extrabold text-2xl text-text-primary flex items-center gap-2.5">
              <FaCode className="text-[#38E6B0]" size={20} />
              <span>Projects Delivered at Athenura</span>
            </h3>
            <span className="px-3 py-1 bg-white/[0.04] border border-white/10 rounded-full font-space text-xs text-[#38E6B0] font-semibold">
              2 Production Ready
            </span>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {projectsDelivered.map((project, pIdx) => (
              <motion.div
                key={pIdx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: pIdx * 0.15 }}
                whileHover={{ 
                  y: -8, 
                  scale: 1.02,
                  transition: { type: "spring", stiffness: 350, damping: 18 } 
                }}
                className="group relative p-6 rounded-2xl bg-gradient-to-br from-[#0F172A]/90 via-[#0A111F]/85 to-[#040810]/95 backdrop-blur-xl border border-white/10 hover:border-[#38E6B0] shadow-[0_15px_35px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.08)] hover:shadow-[0_20px_50px_rgba(56,230,176,0.25)] transition-all duration-300 flex flex-col justify-between space-y-4"
              >
                {/* Top Reflection Glare */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#38E6B0]/50 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 bg-amber-500/10 text-amber-400 border border-amber-500/30 rounded-full font-space text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                      <FaUserShield size={9} />
                      <span>{project.role}</span>
                    </span>
                    <span className="px-2.5 py-0.5 bg-[#22C55E]/10 text-[#38E6B0] border border-[#22C55E]/30 rounded-full font-space text-[10px] font-bold uppercase tracking-wider">
                      ✔ {project.status}
                    </span>
                  </div>

                  <h4 className="font-orbitron font-extrabold text-xl text-text-primary group-hover:text-[#38E6B0] transition-colors duration-300">
                    {project.title}
                  </h4>

                  <p className="text-text-secondary font-space text-xs font-light leading-relaxed pt-1">
                    {project.description}
                  </p>
                </div>

                {/* Tech Chips */}
                <div className="space-y-3 pt-2">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((t, tIdx) => (
                      <span 
                        key={tIdx} 
                        className="px-2.5 py-0.5 bg-white/[0.04] border border-white/10 rounded-full font-space text-[10px] text-text-secondary font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Buttons: View Project & GitHub */}
                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/btn relative inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-gradient-to-r from-[#22C55E] via-[#38E6B0] to-[#22C55E] bg-[length:200%_auto] text-[#020617] font-space font-extrabold text-xs uppercase tracking-wider rounded-xl border border-[#38E6B0]/60 shadow-[0_5px_15px_rgba(56,230,176,0.3)] hover:shadow-[0_10px_25px_rgba(56,230,176,0.5)] transition-all duration-300 cursor-pointer overflow-hidden"
                    >
                      <FaExternalLinkAlt size={10} className="text-[#020617] group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform duration-300" />
                      <span>View Project</span>
                    </a>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-white/[0.04] hover:bg-white/[0.08] text-text-primary border border-white/10 hover:border-[#38E6B0] font-space font-extrabold text-xs uppercase tracking-wider rounded-xl transition-colors duration-300 cursor-pointer"
                    >
                      <FaGithub size={12} className="text-[#38E6B0]" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Experience;
