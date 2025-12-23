import React from 'react';
import { motion } from 'framer-motion';
import { IoIosSchool } from 'react-icons/io';

const Education = () => {
  const education = [
    {
      degree: "Bachelor of Engineering in Computer Engineering",
      institution: "Theem College of Engineering, Boisar",
      university: "Mumbai University",
      duration: "Oct 2021 - May 2025",
      cgpa: "CGPA: 7.37",
      icon: IoIosSchool
    },
    {
      degree: "Honors Degree in Data Science",
      institution: "Theem College of Engineering, Boisar",
      university: "Mumbai University",
      duration: "June 2023 - May 2025",
      cgpa: "In Progress",
      icon: IoIosSchool
    }
  ];

  return (
    <section id="education" className="py-20 bg-gray-900">
      <div className="container mx-auto px-6">
        <SectionHeader
          subtitle="EDUCATION"
          title="Academic Journey"
          description="My educational background and qualifications that have shaped my skills and knowledge."
        />

        <div className="max-w-4xl mx-auto space-y-8">
          {education.map((edu, index) => (
            <EducationCard key={index} edu={edu} index={index} />
          ))}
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

const EducationCard = ({ edu, index }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ delay: index * 0.2 }}
    viewport={{ once: true }}
    className="glass rounded-2xl p-8 hover-glow transition-all duration-300"
  >
    <div className="flex items-start space-x-6">
      <div className="p-4 bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl">
        <edu.icon className="text-2xl text-white" />
      </div>
      <div className="flex-1">
        <h3 className="text-2xl font-bold text-white mb-2">{edu.degree}</h3>
        <p className="text-gray-300 mb-1">{edu.institution}</p>
        <p className="text-gray-400 mb-4">{edu.university}</p>
        <div className="flex justify-between items-center">
          <span className="text-purple-400 font-semibold">{edu.duration}</span>
        </div>
      </div>
    </div>
  </motion.div>
);

export default Education;