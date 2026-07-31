import { motion } from 'framer-motion';

const sectionVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.25, 1, 0.5, 1],
      staggerChildren: 0.15
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 1, 0.5, 1]
    }
  }
};

const Experience = () => {
  const experience = {
    title: 'Frontend Developer Intern',
    company: 'Athenura Technologies',
    duration: 'June 2026 – Present',
    type: 'Internship',
    location: 'Remote',
    description: 'Currently working as a Frontend Developer Intern at Athenura Technologies, developing modern, responsive and user-friendly web applications using React.js, Tailwind CSS and JavaScript. Collaborating with the development team to build reusable UI components, integrate REST APIs, and improve overall user experience.',
    responsibilities: [
      'Responsive UI Development',
      'REST API Integration',
      'Component-Based Architecture',
      'Performance Optimization',
      'Team Collaboration',
      'Git Version Control',
    ],
    technologies: ['React.js', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3', 'REST API', 'Git', 'GitHub'],
  };

  return (
    <motion.section 
      id="experience" 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-120px" }}
      variants={sectionVariants}
      className="section bg-background-dark py-28"
    >
      {/* Section Header */}
      <motion.div className="section-subtitle-container" variants={itemVariants}>
        <span className="section-tagline">EXPERIENCE</span>
        <p className="section-tagline-desc">Industry internships & work experience.</p>
        <h2 className="section-title flex items-center gap-2 justify-center">
          <span>💼</span> Professional Experience
        </h2>
        <div className="w-12 h-0.5 bg-gradient-to-r from-accent-primary to-accent-secondary mx-auto rounded-full mt-4" />
      </motion.div>
      
      <div className="max-w-[1400px] mx-auto px-4">
        <motion.div
          variants={itemVariants}
          className="glass-card p-8 md:p-12 relative overflow-hidden rounded-3xl border border-divider"
          whileHover={{
            y: -4,
            borderColor: 'rgba(52, 211, 153, 0.125)',
            boxShadow: '0 8px 30px rgba(0, 0, 0, 0.2)',
          }}
        >
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6 pb-6 border-b border-divider">
            <div className="flex items-center gap-4">
              <div className="text-4xl">💼</div>
              <div>
                <h3 className="font-orbitron font-semibold text-2xl text-text-primary mb-1">
                  {experience.title}
                </h3>
                <div className="text-accent-primary font-space text-lg font-semibold">
                  {experience.company}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="px-3.5 py-1.5 bg-accent-primary/5 text-accent-primary rounded-full text-xs font-space border border-divider flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-accent-primary rounded-full animate-pulse"></span>
                Currently Working
              </span>
            </div>
          </div>

          <div className="text-text-secondary font-space text-xs mb-8 flex items-center gap-3 font-light">
            <span>📍 {experience.location}</span>
            <span>•</span>
            <span>📅 {experience.duration}</span>
            <span>•</span>
            <span>💼 {experience.type}</span>
          </div>

          {/* Two Column Layout */}
          <div className="grid md:grid-cols-[65%_35%] gap-8">
            {/* Left Column */}
            <div className="space-y-6">
              {/* About */}
              <div className="space-y-2">
                <h4 className="font-orbitron font-semibold text-base text-text-primary uppercase tracking-wider">
                  About the Internship
                </h4>
                <p className="text-text-secondary font-space text-sm leading-relaxed font-light">
                  {experience.description}
                </p>
              </div>

              {/* Responsibilities */}
              <div className="space-y-3">
                <h4 className="font-orbitron font-semibold text-base text-text-primary uppercase tracking-wider">
                  Responsibilities
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {experience.responsibilities.map((responsibility, index) => (
                    <div
                      key={index}
                      className="glass-card p-4 flex items-center gap-3 border border-divider rounded-2xl hover:border-accent-primary/10 transition-colors duration-300"
                    >
                      <span className="text-accent-primary text-xs">✔</span>
                      <span className="text-text-secondary font-space text-xs font-light">
                        {responsibility}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Technologies */}
              <div className="space-y-3">
                <h4 className="font-orbitron font-semibold text-base text-text-primary uppercase tracking-wider">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {experience.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-background-dark border border-divider hover:border-accent-primary/20 text-text-secondary rounded-xl text-xs font-space font-light transition-colors duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Info Cards */}
            <div className="space-y-4">
              <div className="glass-card p-5 border border-divider rounded-2xl">
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-lg">🏢</span>
                  <span className="text-text-muted font-space text-[10px] uppercase tracking-wider font-semibold">Company</span>
                </div>
                <div className="text-text-primary font-space text-sm font-semibold">
                  {experience.company}
                </div>
              </div>

              <div className="glass-card p-5 border border-divider rounded-2xl">
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-lg">📍</span>
                  <span className="text-text-muted font-space text-[10px] uppercase tracking-wider font-semibold">Location</span>
                </div>
                <div className="text-text-primary font-space text-sm font-semibold">
                  {experience.location}
                </div>
              </div>

              <div className="glass-card p-5 border border-divider rounded-2xl">
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-lg">📅</span>
                  <span className="text-text-muted font-space text-[10px] uppercase tracking-wider font-semibold">Duration</span>
                </div>
                <div className="text-text-primary font-space text-sm font-semibold">
                  {experience.duration}
                </div>
              </div>

              <div className="glass-card p-5 border border-divider rounded-2xl">
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-lg">💼</span>
                  <span className="text-text-muted font-space text-[10px] uppercase tracking-wider font-semibold">Employment</span>
                </div>
                <div className="text-text-primary font-space text-sm font-semibold">
                  {experience.type}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Experience;
