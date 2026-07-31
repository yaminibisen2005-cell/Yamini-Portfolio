import { useState, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { 
  FaGithub, 
  FaLinkedin, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaPhone, 
  FaPaperPlane, 
  FaInstagram, 
  FaFileDownload,
  FaCheckCircle,
  FaSpinner,
  FaClock,
  FaExclamationTriangle
} from 'react-icons/fa';

// Environment variables for EmailJS
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

// Magnetic spring wrapper for smooth cursor follow
const Magnetic = ({ children }) => {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * 0.25, y: middleY * 0.25 });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  const { x, y } = position;
  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x, y }}
      transition={{ type: "spring", stiffness: 350, damping: 15, mass: 0.1 }}
    >
      {children}
    </motion.div>
  );
};

const Contact = () => {
  const shouldReduceMotion = useReducedMotion();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successToast, setSuccessToast] = useState(false);
  const [errorToast, setErrorToast] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (errorMessage) setErrorMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // 1. Validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMessage('Please fill in all required fields.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');
    setSuccessToast(false);
    setErrorToast(false);

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      subject: formData.subject || `New Inquiry from ${formData.name}`,
      message: formData.message,
      to_name: 'Yamini Bisen'
    };

    try {
      // 2. Send via EmailJS using environment variables
      if (EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY && EMAILJS_SERVICE_ID !== 'service_portfolio') {
        await emailjs.send(
          EMAILJS_SERVICE_ID,
          EMAILJS_TEMPLATE_ID,
          templateParams,
          EMAILJS_PUBLIC_KEY
        );
      } else {
        // Fallback send via FormSubmit API to yaminibisen2005@gmail.com
        const response = await fetch("https://formsubmit.co/ajax/yaminibisen2005@gmail.com", {
          method: "POST",
          headers: { 
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify(templateParams)
        });

        if (!response.ok) {
          throw new Error('API Send Failed');
        }
      }

      setIsSubmitting(false);
      setIsSubmitted(true);
      setSuccessToast(true);
      setFormData({ name: '', email: '', subject: '', message: '' });

      setTimeout(() => {
        setIsSubmitted(false);
        setSuccessToast(false);
      }, 6000);

    } catch {
      // 3. Fallback: Launch default mail client with pre-filled message
      const mailtoUrl = `mailto:yaminibisen2005@gmail.com?subject=${encodeURIComponent(formData.subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`)}`;
      window.location.href = mailtoUrl;

      setIsSubmitting(false);
      setErrorToast(true);
      setTimeout(() => setErrorToast(false), 5000);
    }
  };

  const contactCards = [
    {
      icon: FaEnvelope,
      label: 'Email',
      value: 'yaminibisen2005@gmail.com',
      href: 'mailto:yaminibisen2005@gmail.com',
      external: false
    },
    {
      icon: FaPhone,
      label: 'Phone',
      value: '+91 7972766519',
      href: 'tel:+917972766519',
      external: false
    },
    {
      icon: FaMapMarkerAlt,
      label: 'Location',
      value: 'Gondia, Maharashtra - 441601',
      href: 'https://maps.google.com/?q=Gondia,Maharashtra,India',
      external: true
    },
  ];

  const socialLinks = [
    { icon: FaGithub, href: 'https://github.com/yaminibisen', label: 'GitHub Profile' },
    { icon: FaLinkedin, href: 'https://linkedin.com/in/yaminibisen', label: 'LinkedIn Profile' },
    { icon: FaInstagram, href: 'https://www.instagram.com/itz_yami_2005/', label: 'Instagram Profile' },
    { icon: FaEnvelope, href: 'mailto:yaminibisen2005@gmail.com', label: 'Email Me' },
    { icon: FaFileDownload, href: '/resume/Yamini_Devraj_Bisen_Resume.pdf', label: 'Download Resume', download: true },
  ];

  const availabilityItems = [
    'Full-Time Opportunities',
    'Frontend Development',
    'Java Full Stack Development',
    'Freelance Projects'
  ];

  return (
    <section 
      id="contact" 
      className="relative overflow-hidden bg-[#020617] animate-theme-transition pt-20 pb-28 px-6 max-w-[1440px] mx-auto text-left"
    >
      {/* 1. Grid pattern background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none z-0" />

      {/* 2. Soft teal ambient background glow */}
      <div className="absolute bottom-10 left-10 w-[500px] h-[500px] rounded-full bg-[#14B8A6]/6 blur-[160px] pointer-events-none z-0" />
      <div className="absolute top-20 right-10 w-[450px] h-[450px] rounded-full bg-[#38E6B0]/5 blur-[160px] pointer-events-none z-0" />

      {/* 3. Floating decorative SVG hexagons */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-20">
        <motion.div 
          className="absolute top-[12%] right-[6%] w-16 h-16 text-[#38E6B0]"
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
          className="text-center space-y-2.5 max-w-3xl mx-auto"
        >
          <span className="px-3.5 py-1 bg-accent-primary/10 text-accent-primary border border-accent-primary/20 rounded-full text-[10px] font-space font-semibold uppercase tracking-widest inline-block">
            LET'S CONNECT
          </span>
          <h2 className="font-orbitron font-extrabold text-4xl sm:text-5xl text-text-primary tracking-tight leading-none flex items-center justify-center gap-3">
            <span>Get In</span>
            <span className="bg-gradient-to-r from-white via-[#F1F5F9] to-[#38E6B0] bg-clip-text text-transparent">Touch</span>
          </h2>
          <p className="text-text-secondary font-space text-xs sm:text-sm font-light leading-relaxed pt-1">
            I'm currently open to Full-Time Opportunities, Frontend Development Roles, Java Full Stack positions, and exciting collaborations.
          </p>
          <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-[#38E6B0] to-transparent mx-auto rounded-full mt-2" />
        </motion.div>

        {/* 2-Column Grid Layout */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* LEFT COLUMN: Contact Cards, Availability Card & Social Links */}
          <motion.div 
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Contact Information Heading */}
            <div className="space-y-1.5">
              <h3 className="font-orbitron font-bold text-xl text-text-primary tracking-wide">
                Contact Information
              </h3>
              <p className="text-text-secondary font-space text-xs font-light leading-relaxed">
                Reach out directly via email, phone, or digital channels. I usually respond within 24 hours.
              </p>
            </div>

            {/* 3 Premium Glass Contact Cards */}
            <div className="space-y-3.5">
              {contactCards.map((info, idx) => {
                const Icon = info.icon;
                return (
                  <motion.a
                    key={idx}
                    href={info.href}
                    target={info.external ? "_blank" : undefined}
                    rel={info.external ? "noopener noreferrer" : undefined}
                    whileHover={{ 
                      y: -8, 
                      scale: 1.02,
                      transition: { type: "spring", stiffness: 350, damping: 18 } 
                    }}
                    whileTap={{ scale: 0.98 }}
                    className="group relative flex items-center gap-4 p-4.5 rounded-2xl bg-[#0A111F]/80 backdrop-blur-xl border border-white/10 hover:border-[#38E6B0] transition-colors duration-300 shadow-[0_10px_30px_-5px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.08)] hover:shadow-[0_15px_35px_rgba(56,230,176,0.25)] cursor-pointer overflow-hidden"
                  >
                    {/* Glass card inner gradient highlight */}
                    <div className="absolute inset-0 bg-gradient-to-r from-white/[0.04] via-transparent to-transparent rounded-2xl pointer-events-none" />

                    <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/10 group-hover:border-[#38E6B0]/60 group-hover:bg-[#38E6B0]/10 flex items-center justify-center text-[#38E6B0] transition-all duration-300 group-hover:rotate-6 flex-shrink-0">
                      <Icon size={16} />
                    </div>

                    <div className="flex-1 min-w-0 space-y-0.5">
                      <span className="block font-space text-[10px] uppercase tracking-wider text-text-muted font-semibold">
                        {info.label}
                      </span>
                      <span className="block font-space text-xs sm:text-sm text-text-primary group-hover:text-[#38E6B0] transition-colors duration-300 truncate font-medium">
                        {info.value}
                      </span>
                    </div>
                  </motion.a>
                );
              })}
            </div>

            {/* Availability Card */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="p-5 rounded-2xl bg-gradient-to-b from-[#0C1527]/90 via-[#070D18]/90 to-[#040810]/95 backdrop-blur-xl border border-white/10 hover:border-[#38E6B0]/40 shadow-lg space-y-3 transition-colors duration-300 shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)]"
            >
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5">
                <h4 className="font-orbitron font-bold text-xs uppercase tracking-wider text-text-primary flex items-center gap-2">
                  <span>Available For</span>
                </h4>
                <div className="flex items-center gap-2 px-2.5 py-0.5 bg-[#22C55E]/10 border border-[#22C55E]/30 rounded-full">
                  <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse shadow-[0_0_8px_#22C55E]" />
                  <span className="text-[#38E6B0] font-space text-[9.5px] font-bold uppercase tracking-wider">Open</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-0.5">
                {availabilityItems.map((item, aIdx) => (
                  <div key={aIdx} className="flex items-center gap-2 text-text-secondary font-space text-xs font-light">
                    <span className="text-[#38E6B0] font-bold">✔</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-white/[0.06] flex items-center gap-2 text-text-muted font-space text-[10.5px]">
                <FaClock className="text-[#38E6B0]" size={11} />
                <span>Response Time: Usually replies within 24 hours.</span>
              </div>
            </motion.div>

            {/* Social Links Dock */}
            <div className="space-y-2.5 pt-1">
              <h4 className="font-orbitron font-bold text-xs text-text-primary uppercase tracking-wider">
                Digital Channels
              </h4>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((soc, sIdx) => {
                  const Icon = soc.icon;
                  return (
                    <Magnetic key={sIdx}>
                      <motion.a
                        href={soc.href}
                        target={soc.href.startsWith('mailto:') ? undefined : '_blank'}
                        rel="noopener noreferrer"
                        download={soc.download ? true : undefined}
                        whileHover={{ 
                          scale: 1.15, 
                          y: -4, 
                          rotate: 8,
                          transition: { type: "spring", stiffness: 350, damping: 15 } 
                        }}
                        whileTap={{ scale: 0.92 }}
                        className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/[0.12] hover:border-[#38E6B0] hover:text-[#38E6B0] flex items-center justify-center text-text-secondary transition-colors duration-300 hover:shadow-[0_0_18px_rgba(56,230,176,0.6)] cursor-pointer"
                        title={soc.label}
                        aria-label={soc.label}
                      >
                        <Icon size={16} />
                      </motion.a>
                    </Magnetic>
                  );
                })}
              </div>
            </div>

          </motion.div>

          {/* RIGHT COLUMN: Contact Message Form */}
          <motion.div 
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
            className="lg:col-span-7"
          >
            <form 
              onSubmit={handleSubmit} 
              className="relative p-6 sm:p-8 rounded-[28px] bg-gradient-to-b from-[#0C1527]/90 via-[#070D18]/90 to-[#040810]/95 backdrop-blur-xl border border-white/10 hover:border-white/20 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)] space-y-5 transition-colors duration-500 shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)]"
            >
              <div>
                <h3 className="font-orbitron font-extrabold text-2xl text-text-primary mb-1">
                  Send a Message
                </h3>
                <p className="text-text-muted font-space text-xs font-light">
                  Fill in the details below. Required fields are marked with *
                </p>
              </div>

              {/* Green Success Toast Notification */}
              {successToast && (
                <motion.div 
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className="p-4 rounded-xl bg-[#22C55E]/15 border border-[#22C55E]/40 text-[#38E6B0] font-space text-xs space-y-1 shadow-[0_10px_25px_rgba(34,197,94,0.2)]"
                >
                  <div className="flex items-center gap-2 font-bold text-sm text-[#22C55E]">
                    <FaCheckCircle size={15} />
                    <span>✓ Message Sent Successfully</span>
                  </div>
                  <p className="text-text-secondary font-light text-[11px]">
                    Your message has been delivered successfully. I will get back to you within 24 hours.
                  </p>
                </motion.div>
              )}

              {/* Red Error Toast Notification */}
              {errorToast && (
                <motion.div 
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  className="p-4 rounded-xl bg-red-500/15 border border-red-500/40 text-red-400 font-space text-xs space-y-1 shadow-[0_10px_25px_rgba(239,68,68,0.2)]"
                >
                  <div className="flex items-center gap-2 font-bold text-sm text-red-400">
                    <FaExclamationTriangle size={15} />
                    <span>Something went wrong.</span>
                  </div>
                  <p className="text-text-secondary font-light text-[11px]">
                    Please try again or contact directly at yaminibisen2005@gmail.com.
                  </p>
                </motion.div>
              )}

              {/* Validation Warning */}
              {errorMessage && (
                <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 font-space text-xs">
                  {errorMessage}
                </div>
              )}
              
              <div className="space-y-4">
                {/* Full Name Field */}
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
                    disabled={isSubmitting}
                    className="w-full px-4 py-3.5 bg-white/[0.03] border border-white/10 hover:border-white/20 focus:border-[#38E6B0] focus:bg-white/[0.06] rounded-xl text-text-primary font-space text-sm focus:outline-none focus:ring-2 focus:ring-[#38E6B0]/30 transition-all duration-300 placeholder:text-white/20 disabled:opacity-50"
                    placeholder="Yamini Bisen"
                  />
                </div>
                
                {/* Email Address Field */}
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
                    disabled={isSubmitting}
                    className="w-full px-4 py-3.5 bg-white/[0.03] border border-white/10 hover:border-white/20 focus:border-[#38E6B0] focus:bg-white/[0.06] rounded-xl text-text-primary font-space text-sm focus:outline-none focus:ring-2 focus:ring-[#38E6B0]/30 transition-all duration-300 placeholder:text-white/20 disabled:opacity-50"
                    placeholder="yaminibisen2005@gmail.com"
                  />
                </div>
                
                {/* Subject Field */}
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
                    disabled={isSubmitting}
                    className="w-full px-4 py-3.5 bg-white/[0.03] border border-white/10 hover:border-white/20 focus:border-[#38E6B0] focus:bg-white/[0.06] rounded-xl text-text-primary font-space text-sm focus:outline-none focus:ring-2 focus:ring-[#38E6B0]/30 transition-all duration-300 placeholder:text-white/20 disabled:opacity-50"
                    placeholder="Full-Time Opportunity / Project Collaboration"
                  />
                </div>
                
                {/* Message Field */}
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
                    disabled={isSubmitting}
                    className="w-full px-4 py-3.5 bg-white/[0.03] border border-white/10 hover:border-white/20 focus:border-[#38E6B0] focus:bg-white/[0.06] rounded-xl text-text-primary font-space text-sm focus:outline-none focus:ring-2 focus:ring-[#38E6B0]/30 transition-all duration-300 resize-none placeholder:text-white/20 disabled:opacity-50"
                    placeholder="Hi Yamini, I would like to discuss a job opportunity..."
                  />
                </div>
                
                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="group relative w-full h-14 bg-gradient-to-r from-[#22C55E] via-[#38E6B0] to-[#22C55E] bg-[length:200%_auto] text-[#020617] font-space font-extrabold text-sm uppercase tracking-wider rounded-xl border border-[#38E6B0]/60 shadow-[0_10px_30px_-5px_rgba(56,230,176,0.4)] hover:shadow-[0_20px_45px_rgba(56,230,176,0.65)] hover:border-[#38E6B0] transition-all duration-300 cursor-pointer overflow-hidden flex items-center justify-center gap-2 mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
                  whileHover={isSubmitting ? {} : { y: -3, scale: 1.02 }}
                  whileTap={isSubmitting ? {} : { scale: 0.97 }}
                >
                  <span className="absolute inset-0 bg-gradient-to-tr from-white/20 via-transparent to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  
                  {isSubmitting ? (
                    <>
                      <FaSpinner size={15} className="animate-spin relative z-10 text-[#020617]" />
                      <span className="relative z-10">Sending...</span>
                    </>
                  ) : isSubmitted ? (
                    <>
                      <FaCheckCircle size={15} className="relative z-10 text-[#020617]" />
                      <span className="relative z-10">Message Sent!</span>
                    </>
                  ) : (
                    <>
                      <FaPaperPlane size={14} className="relative z-10 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                      <span className="relative z-10">Send Message</span>
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Contact;
