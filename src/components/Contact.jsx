import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaGithub, 
  FaLinkedin, 
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaFileDownload,
  FaInstagram
} from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-black"></div>
      <div className="container mx-auto px-6 relative z-10">
        <SectionHeader
          subtitle="GET IN TOUCH"
          title="Let's Work Together"
          description="Ready to bring your ideas to life? Let's connect and create something amazing."
        />

        <div className="max-w-6xl mx-auto">
          <ContactInfo />
        </div>
      </div>
    </section>
  );
};

const SectionHeader = ({ subtitle, title, description }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    viewport={{ once: true }}
    className="text-center mb-16"
  >
    <span className="text-purple-400 font-semibold tracking-wider">{subtitle}</span>
    <h2 className="text-4xl md:text-5xl font-black text-white mt-4 mb-4">
      {title}
    </h2>
    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
      {description}
    </p>
  </motion.div>
);

const ContactInfo = () => {
  const contactMethods = [
    {
      icon: FaEnvelope,
      label: "Email",
      value: "Shaikhmoiz3010@gmail.com",
      link: "mailto:Shaikhmoiz3010@gmail.com",
      color: "text-purple-400"
    },
    {
      icon: FaPhone,
      label: "Phone",
      value: "+91 8262832969",
      link: "tel:+918262832969",
      color: "text-green-400"
    },
    {
      icon: FaMapMarkerAlt,
      label: "Location",
      value: "Bhiwandi, Maharashtra",
      link: "https://maps.google.com/?q=Bhiwandi+Maharashtra+India",
      color: "text-red-400"
    }
  ];

  const socialLinks = [
    {
      icon: FaGithub,
      label: "GitHub",
      link: "https://github.com/shaikhmoiz3010",
      color: "hover:text-gray-300",
      bgColor: "hover:bg-gray-800",
      iconColor: "text-gray-400"
    },
    {
      icon: FaLinkedin,
      label: "LinkedIn",
      link: "https://www.linkedin.com/in/moiz-shaikh-7b61b2342/",
      color: "hover:text-blue-400",
      bgColor: "hover:bg-blue-500/10",
      iconColor: "text-blue-400"
    },
    {
      icon: FaInstagram,
      label: "Instagram",
      link: "https://www.instagram.com/abmoiz.73?igsh=NzFka3NkY21xc2lh",
      color: "hover:text-pink-400",
      bgColor: "hover:bg-pink-500/10",
      iconColor: "text-pink-400"
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="grid lg:grid-cols-3 gap-8"
    >
      {/* Contact Information */}
      <div className="lg:col-span-2 space-y-8">
        {/* Contact Methods */}
        <div className="glass rounded-2xl p-8 hover-glow">
          <div className="flex items-center mb-8">
            <div className="w-2 h-8 bg-gradient-to-b from-purple-500 to-blue-500 rounded-full mr-4"></div>
            <h3 className="text-2xl font-bold text-white">Contact Information</h3>
          </div>
          <div className="space-y-4">
            {contactMethods.map((method, index) => (
              <ContactMethod key={method.label} method={method} index={index} />
            ))}
          </div>
        </div>

        {/* Social Links */}
        <div className="glass rounded-2xl p-8 hover-glow">
          <div className="flex items-center mb-8">
            <div className="w-2 h-8 bg-gradient-to-b from-cyan-500 to-blue-500 rounded-full mr-4"></div>
            <h3 className="text-2xl font-bold text-white">Connect With Me</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {socialLinks.map((social, index) => (
              <SocialLink key={social.label} social={social} index={index} />
            ))}
          </div>
        </div>
      </div>

      {/* Resume & Status Section */}
      <div className="space-y-8">
        {/* Resume Download Button */}
        <ResumeDownloadButton />
      </div>
    </motion.div>
  );
};

const ResumeDownloadButton = () => (
  <motion.a
    href="/Resume.pdf"
    download="Abdul-Moiz-Shakeel-Shaikh-Resume.pdf"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    viewport={{ once: true }}
    whileHover={{ scale: 1.03, y: -2 }}
    whileTap={{ scale: 0.98 }}
    className="glass rounded-2xl p-6 border-2 border-purple-500/30 hover:border-purple-500/50 hover:shadow-xl hover-glow transition-all duration-300 cursor-pointer block text-center group"
  >
    <div className="flex flex-col items-center space-y-4">
      <div className="relative">
        <div className="p-4 rounded-xl bg-gradient-to-r from-purple-500/10 to-blue-500/10 group-hover:from-purple-500/20 group-hover:to-blue-500/20 transition-all duration-300">
          <FaFileDownload className="text-3xl text-purple-400 group-hover:text-purple-300 transition-colors duration-300" />
        </div>
        <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full flex items-center justify-center">
          <span className="text-white text-xs font-bold">PDF</span>
        </div>
      </div>
      
      <div>
        <h4 className="text-xl font-bold text-white mb-2">Download Resume</h4>
        <p className="text-gray-400 text-sm mb-4">
          Comprehensive overview of skills, experience & projects
        </p>
      </div>
      
      <div className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg group-hover:from-purple-700 group-hover:to-blue-700 transition-all duration-300 w-full justify-center">
        <FaFileDownload className="text-lg" />
        <span className="font-semibold">Download Now</span>
      </div>
    </div>
  </motion.a>
);

const ContactMethod = ({ method, index }) => (
  <motion.a
    href={method.link}
    target="_blank"
    rel="noopener noreferrer"
    initial={{ opacity: 0, x: 20 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ delay: index * 0.1 }}
    viewport={{ once: true }}
    whileHover={{ x: 5 }}
    className="flex items-center space-x-4 p-4 rounded-xl bg-gray-800/30 hover:bg-gray-700/30 transition-all duration-300 group"
  >
    <div className={`p-3 rounded-lg bg-gray-800 group-hover:scale-110 transition-transform duration-300 ${method.color}`}>
      <method.icon className="text-xl" />
    </div>
    <div className="flex-1 min-w-0">
      <div className="text-gray-400 text-sm">{method.label}</div>
      <div className="text-white font-medium truncate">{method.value}</div>
    </div>
    <div className="text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
      </svg>
    </div>
  </motion.a>
);

const SocialLink = ({ social, index }) => (
  <motion.a
    href={social.link}
    target="_blank"
    rel="noopener noreferrer"
    initial={{ opacity: 0, scale: 0 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ delay: index * 0.1 }}
    viewport={{ once: true }}
    whileHover={{ scale: 1.05, y: -2 }}
    className={`p-4 rounded-xl glass border border-gray-700 ${social.bgColor} transition-all duration-300 hover-glow text-center`}
  >
    <div className={`${social.iconColor} mb-3`}>
      <social.icon className="text-2xl mx-auto" />
    </div>
    <div className="text-white font-medium text-sm">{social.label}</div>
  </motion.a>
);

export default Contact;