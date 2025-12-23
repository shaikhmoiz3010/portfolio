import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaPython, 
  FaJs, 
  FaReact, 
  FaNodeJs,
  FaGithub,
  FaHtml5,
  FaCss3Alt,
  FaMicrosoft
} from 'react-icons/fa';
import { 
  SiPostgresql,
  SiMongodb,
  SiMysql,
  SiExpress,
  SiVercel,
  SiPostman,
  SiCanva
} from 'react-icons/si';
import { AiOutlineRobot, AiOutlineCloudServer } from 'react-icons/ai';
import { VscVscode } from 'react-icons/vsc';

const Skills = () => {
  const programmingLanguages = [
    { name: "Python", icon: FaPython },
    { name: "JavaScript", icon: FaJs },
  ];

  const frontendSkills = [
    { name: "HTML", icon: FaHtml5 },
    { name: "CSS", icon: FaCss3Alt },
    { name: "React JS", icon: FaReact },
  ];

  const backendSkills = [
    { name: "Node JS", icon: FaNodeJs },
    { name: "Express JS", icon: SiExpress },
  ];

  const databaseSkills = [
    { name: "PostgreSQL", icon: SiPostgresql },
    { name: "MySQL", icon: SiMysql },
    { name: "MongoDB", icon: SiMongodb },
  ];

  const emergingTech = [
    { name: "Machine Learning", icon: AiOutlineRobot, description: "AI/ML Algorithms" },
    { name: "Artificial Intelligence", icon: AiOutlineRobot, description: "Neural Networks" },
    { name: "IoT", icon: AiOutlineCloudServer, description: "Embedded Systems" },
    { name: "Prompt Engineering", icon: AiOutlineRobot, description: "AI Optimization" },
  ];

  const toolsSoftware = [
    { name: "VS Code", icon: VscVscode },
    { name: "GitHub", icon: FaGithub },
    { name: "Postman", icon: SiPostman },
    { name: "Canva", icon: SiCanva },
    { name: "Microsoft Office", icon: FaMicrosoft },
    { name: "AI Tools", icon: AiOutlineRobot },
    { name: "Vercel", icon: SiVercel },
    { name: "MongoDB Atlas", icon: SiMongodb },
  ];

  const softSkills = [
    "Communication & Presentation",
    "Problem Solving",
    "Leadership & Initiative",
    "Team Collaboration",
    "Time Management"
  ];

  return (
    <section id="skills" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-black to-gray-900"></div>
      <div className="container mx-auto px-6 relative z-10">
        <SectionHeader
          subtitle="SKILLS & TECHNOLOGIES"
          title="My Tech Stack"
          description="Technologies and tools I use to bring ideas to life"
        />

        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left Column */}
            <div className="space-y-8">
              {/* Programming Languages */}
              <SkillsCategory 
                title="Programming Languages" 
                skills={programmingLanguages}
                gradient="from-purple-500 to-blue-500"
              />
              
              {/* Frontend Skills */}
              <SkillsCategory 
                title="Frontend Development" 
                skills={frontendSkills}
                gradient="from-blue-500 to-cyan-500"
              />
              
              {/* Backend Skills */}
              <SkillsCategory 
                title="Backend Development" 
                skills={backendSkills}
                gradient="from-cyan-500 to-green-500"
              />
              
              {/* Database Skills */}
              <SkillsCategory 
                title="Database Management" 
                skills={databaseSkills}
                gradient="from-green-500 to-yellow-500"
              />
            </div>

            {/* Right Column */}
            <div className="space-y-8">
              {/* Emerging Technologies */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
              >
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                  <div className="w-2 h-8 bg-gradient-to-b from-cyan-500 to-blue-500 rounded-full mr-4"></div>
                  Emerging Technologies
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {emergingTech.map((item, index) => (
                    <TechCard key={item.name} item={item} index={index} />
                  ))}
                </div>
              </motion.div>

              {/* Tools & Software */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
              >
                <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
                  <div className="w-2 h-8 bg-gradient-to-b from-orange-500 to-red-500 rounded-full mr-4"></div>
                  Tools & Software
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {toolsSoftware.map((item, index) => (
                    <ToolCard key={item.name} item={item} index={index} />
                  ))}
                </div>
              </motion.div>

              {/* Soft Skills */}
              <SoftSkillsSection skills={softSkills} />
            </div>
          </div>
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

const SkillsCategory = ({ title, skills, gradient }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.6 }}
    viewport={{ once: true }}
  >
    <h3 className="text-xl font-bold text-white mb-6 flex items-center">
      <div className={`w-2 h-6 bg-gradient-to-b ${gradient} rounded-full mr-4`}></div>
      {title}
    </h3>
    <div className="grid grid-cols-3 gap-4">
      {skills.map((skill, index) => (
        <SkillCard key={skill.name} skill={skill} index={index} gradient={gradient} />
      ))}
    </div>
  </motion.div>
);

const SkillCard = ({ skill, index, gradient }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ delay: index * 0.1 }}
    viewport={{ once: true }}
    whileHover={{ scale: 1.05, y: -5 }}
    className="glass rounded-xl p-3 text-center hover-glow cursor-pointer border border-gray-700"
  >
    <skill.icon className="text-3xl text-white mx-auto mb-3" />
    <div className="text-white font-semibold text-sm">{skill.name}</div>
  </motion.div>
);

const TechCard = ({ item, index }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ delay: index * 0.1 }}
    viewport={{ once: true }}
    whileHover={{ scale: 1.05, y: -5 }}
    className="glass rounded-xl p-3 text-center hover-glow cursor-pointer border border-cyan-500/20"
  >
    <item.icon className="text-3xl text-cyan-400 mx-auto mb-2" />
    <div className="text-white font-semibold text-sm mb-1">{item.name}</div>
    <div className="text-cyan-300 text-xs">{item.description}</div>
  </motion.div>
);

const ToolCard = ({ item, index }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.8 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ delay: index * 0.1 }}
    viewport={{ once: true }}
    whileHover={{ scale: 1.05, y: -5 }}
    className="glass rounded-lg p-3 text-center hover-glow cursor-pointer border border-orange-500/20">
    <item.icon className="text-2xl text-orange-400 mx-auto mb-2" />
    <div className="text-white font-semibold text-xs">{item.name}</div>
  </motion.div>
);

const SoftSkillsSection = ({ skills }) => (
  <motion.div
    initial={{ opacity: 0, x: 20 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.6, delay: 0.4 }}
    viewport={{ once: true }}
  >
    <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
      <div className="w-2 h-8 bg-gradient-to-b from-green-500 to-cyan-500 rounded-full mr-4"></div>
      Soft Skills
    </h3>
    <div className="flex flex-wrap gap-3">
      {skills.map((skill, index) => (
        <SoftSkillChip key={skill} skill={skill} index={index} />
      ))}
    </div>
  </motion.div>
);

const SoftSkillChip = ({ skill, index }) => (
  <motion.span
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    transition={{ delay: index * 0.1 }}
    viewport={{ once: true }}
    whileHover={{ scale: 1.05 }}
    className="px-4 py-2 bg-gradient-to-r from-green-500/10 to-cyan-500/10 text-green-300 rounded-full text-sm border border-green-500/20 hover:border-green-400/40 transition-all duration-300 cursor-default"
  >
    {skill}
  </motion.span>
);

export default Skills;