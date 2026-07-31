import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaEnvelope, FaMapMarkerAlt, FaPhone, FaPaperPlane } from 'react-icons/fa';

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

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      console.log('Form submitted:', formData);
      alert('Thank you for reaching out! Your message was sent successfully.');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  const contactInfo = [
    {
      icon: FaEnvelope,
      label: 'Email',
      value: 'yaminibisen2005@gmail.com',
      href: 'mailto:yaminibisen2005@gmail.com',
    },
    {
      icon: FaPhone,
      label: 'Phone',
      value: '+91 7972766519',
      href: 'tel:+917972766519',
    },
    {
      icon: FaMapMarkerAlt,
      label: 'Location',
      value: 'Nagpur, Maharashtra',
      href: null,
    },
  ];

  const socials = [
    { icon: FaGithub, href: 'https://github.com/yaminibisen', label: 'GitHub' },
    { icon: FaLinkedin, href: 'https://linkedin.com/in/yaminibisen', label: 'LinkedIn' },
  ];

  return (
    <motion.section 
      id="contact" 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-120px" }}
      variants={sectionVariants}
      className="section relative overflow-hidden bg-background-dark py-28"
    >
      {/* Subtle ambient lighting */}
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-radial-gradient from-accent-primary/2 to-transparent pointer-events-none" />

      <div className="relative z-10 space-y-16">
        
        {/* Section Header */}
        <motion.div className="section-subtitle-container" variants={itemVariants}>
          <span className="section-tagline">CONNECT</span>
          <p className="section-tagline-desc">Let's discuss collaborations or opportunities.</p>
          <h2 className="section-title flex items-center gap-2 justify-center">
            <span>📬</span> Get In Touch
          </h2>
          <div className="w-12 h-0.5 bg-gradient-to-r from-accent-primary to-accent-secondary mx-auto rounded-full mt-4" />
        </motion.div>

        <div className="grid lg:grid-cols-[45%_55%] gap-12 max-w-6xl mx-auto px-4 items-start">
          
          {/* Left Column: Contact Cards & Socials */}
          <motion.div
            variants={itemVariants}
            className="space-y-8"
          >
            <div className="space-y-3">
              <h3 className="font-orbitron font-bold text-2xl text-text-primary tracking-wide">
                Contact Information
              </h3>
              <p className="text-text-secondary font-space text-base leading-relaxed font-light">
                Feel free to contact me directly via email, phone, or LinkedIn. I will respond to your queries within 24 hours.
              </p>
            </div>
            
            {/* Quick Info Grid */}
            <div className="space-y-4 pt-2">
              {contactInfo.map((info, index) => {
                const Icon = info.icon;
                return (
                  <div
                    key={index}
                    className="glass-card p-5 flex items-center space-x-4 border border-divider rounded-2xl transition-all duration-300 hover:border-accent-primary/10"
                  >
                    <div className="w-11 h-11 bg-accent-primary/5 border border-divider rounded-xl flex items-center justify-center flex-shrink-0 text-accent-primary">
                      <Icon size={14} />
                    </div>
                    <div className="flex-1">
                      <div className="font-space text-[9px] uppercase tracking-wider text-text-muted font-semibold">
                        {info.label}
                      </div>
                      {info.href ? (
                        <a
                          href={info.href}
                          className="text-text-primary hover:text-accent-primary font-space text-sm transition-colors duration-300"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <div className="text-text-primary font-space text-sm">
                          {info.value}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Social profiles row */}
            <div className="space-y-3 pt-4">
              <h4 className="font-orbitron font-bold text-[10px] uppercase tracking-widest text-text-muted">
                Connect Digitally
              </h4>
              <div className="flex gap-3">
                {socials.map((soc, sIdx) => {
                  const Icon = soc.icon;
                  return (
                    <motion.a
                      key={sIdx}
                      href={soc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 px-4 py-2 border border-divider rounded-xl bg-background-card/50 text-xs font-semibold font-space text-accent-primary hover:border-accent-primary hover:bg-accent-primary/5 transition-all duration-300"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      aria-label={soc.label}
                    >
                      <Icon size={12} />
                      <span>{soc.label}</span>
                    </motion.a>
                  );
                })}
              </div>
            </div>

          </motion.div>

          {/* Right Column: Contact Message Form */}
          <motion.div
            variants={itemVariants}
          >
            <form onSubmit={handleSubmit} className="glass-card p-8 md:p-10 border border-divider rounded-3xl space-y-6">
              <div>
                <h3 className="font-orbitron font-bold text-xl text-text-primary mb-1">
                  Send a Message
                </h3>
                <p className="text-text-muted font-space text-xs font-light">
                  Required fields are marked *
                </p>
              </div>
              
              <div className="space-y-4">
                {/* Name */}
                <div className="space-y-1.5">
                  <label className="block font-space text-text-secondary text-xs uppercase tracking-wider font-semibold">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3.5 bg-background-dark/50 border border-divider hover:border-accent-primary/20 rounded-xl text-text-primary font-space text-sm focus:outline-none focus:border-accent-primary focus:ring-1 focus:ring-accent-primary/20 transition-all duration-300"
                    placeholder="John Doe"
                  />
                </div>
                
                {/* Email */}
                <div className="space-y-1.5">
                  <label className="block font-space text-text-secondary text-xs uppercase tracking-wider font-semibold">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3.5 bg-background-dark/50 border border-divider hover:border-accent-primary/20 rounded-xl text-text-primary font-space text-sm focus:outline-none focus:border-accent-primary focus:ring-1 focus:ring-accent-primary/20 transition-all duration-300"
                    placeholder="john@example.com"
                  />
                </div>
                
                {/* Subject */}
                <div className="space-y-1.5">
                  <label className="block font-space text-text-secondary text-xs uppercase tracking-wider font-semibold">
                    Subject *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3.5 bg-background-dark/50 border border-divider hover:border-accent-primary/20 rounded-xl text-text-primary font-space text-sm focus:outline-none focus:border-accent-primary focus:ring-1 focus:ring-accent-primary/20 transition-all duration-300"
                    placeholder="Job Opportunity / Project Collaboration"
                  />
                </div>
                
                {/* Message */}
                <div className="space-y-1.5">
                  <label className="block font-space text-text-secondary text-xs uppercase tracking-wider font-semibold">
                    Message Body *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-3.5 bg-background-dark/50 border border-divider hover:border-accent-primary/20 rounded-xl text-text-primary font-space text-sm focus:outline-none focus:border-accent-primary focus:ring-1 focus:ring-accent-primary/20 transition-all duration-300 resize-none"
                    placeholder="Hi Yamini, I would like to discuss..."
                  />
                </div>
                
                {/* Submit button */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary w-full flex items-center justify-center space-x-2 py-3.5 px-6 rounded-xl text-xs font-semibold cursor-pointer"
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                >
                  <FaPaperPlane size={10} />
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>

      </div>
    </motion.section>
  );
};

export default Contact;
