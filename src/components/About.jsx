import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaUsers, 
  FaCode, 
  FaHandsHelping, 
  FaCalendarAlt,
  FaMicrophone,
  FaTimes
} from 'react-icons/fa';

const About = () => {
  const [selectedActivity, setSelectedActivity] = useState(null);

  const stats = [
    { number: '05', label: 'Projects Completed' },
    { number: '5+', label: 'Technologies' },
    { number: '100%', label: 'Passion' },
  ];

  const activities = [
    {
      icon: FaUsers,
      title: "IIC Student Coordinator",
      shortDesc: "Innovation & Entrepreneurship",
      longDesc: "Led initiatives promoting innovation and entrepreneurship among students at Institution's Innovation Council. Organized workshops, hackathons, and mentorship programs to foster creative thinking and startup culture among the student community.",
      color: "from-purple-500 to-pink-500",
      achievements: [
        "Led student innovation programs and initiatives",
        "Organized technical workshops and hackathons",
        "Mentored aspiring entrepreneurs and innovators",
        "Coordinated with faculty and industry experts"
      ]
    },
    {
      icon: FaCode,
      title: "TPC Member",
      shortDesc: "Theem Programmer's Club Member",
      longDesc: "Member of Theem Programmer's Club, engaging in peer learning sessions, coding competitions, and collaborative project development. Participated in knowledge sharing and skill development activities.",
      color: "from-blue-500 to-cyan-500",
      achievements: [
        "Participated in peer coding sessions",
        "Collaborated on technical projects",
        "Attended programming workshops",
        "Engaged in code reviews and knowledge sharing"
      ]
    },
    {
      icon: FaHandsHelping,
      title: "NSS Volunteer",
      shortDesc: "Social Service",
      longDesc: "Participated in National Service Scheme activities, contributing to various social service initiatives including blood donation camps, community awareness programs, and environmental conservation efforts.",
      color: "from-green-500 to-emerald-500",
      achievements: [
        "Volunteered in blood donation camps",
        "Participated in community awareness programs",
        "Engaged in environmental initiatives",
        "Contributed to social welfare activities"
      ]
    },
    {
      icon: FaCalendarAlt,
      title: "Event Organizer",
      shortDesc: "Event Management",
      longDesc: "Successfully organized multiple technical and cultural events, handling everything from initial planning and coordination to execution and post-event analysis. Managed logistics, schedules, and team coordination.",
      color: "from-orange-500 to-red-500",
      achievements: [
        "Organized technical festivals and events",
        "Managed cultural programs and functions",
        "Coordinated team activities and schedules",
        "Handled event logistics and planning"
      ]
    },
    {
      icon: FaMicrophone,
      title: "Anchoring",
      shortDesc: "Public Speaking",
      longDesc: "Anchored many college events and functions with confidence and clarity, engaging audiences and ensuring smooth event flow. Developed strong public speaking and audience engagement skills.",
      color: "from-indigo-500 to-purple-500",
      achievements: [
        "Anchored college events and functions",
        "Developed public speaking skills",
        "Engaged with diverse audiences",
        "Ensured smooth event flow and timing"
      ]
    }
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-black"></div>
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >
          <SectionHeader
            subtitle="ABOUT ME"
            title="Crafting Digital Excellence"
            description="Passionate developer creating innovative solutions with cutting-edge technologies"
          />

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="space-y-6">
              <AboutContent />
              <StatsGrid stats={stats} />
            </div>

            {/* Extracurricular Activities */}
            <ExtracurricularActivities 
              activities={activities}
              onCardClick={setSelectedActivity}
            />
          </div>
        </motion.div>
      </div>

      {/* Modal/Popup Window */}
      <ActivityModal 
        activity={selectedActivity}
        onClose={() => setSelectedActivity(null)}
      />
    </section>
  );
};

const SectionHeader = ({ subtitle, title, description }) => (
  <div className="text-center mb-16">
    <motion.span
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ delay: 0.2 }}
      viewport={{ once: true }}
      className="text-purple-400 font-semibold tracking-wider"
    >
      {subtitle}
    </motion.span>
    <h2 className="text-4xl md:text-5xl font-black text-white mt-4 mb-4">
      {title}
    </h2>
    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
      {description}
    </p>
  </div>
);

const AboutContent = () => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ delay: 0.3 }}
    viewport={{ once: true }}
    className="glass rounded-2xl p-8 hover-glow transition-all duration-300"
  >
    <h3 className="text-2xl font-bold text-white mb-4">My Journey</h3>
    <p className="text-gray-300 leading-relaxed mb-4">
      I'm a passionate Computer Engineer with hands-on expertise in Python, full-stack web development, MERN Stack development,
      and database management. I specialize in emerging technologies including Machine Learning, 
      Artificial Intelligence, IoT, and Prompt Engineering.
    </p>
    <p className="text-gray-300 leading-relaxed">
      Proficient with modern tools like VS Code, GitHub, Postman, and Canva, I have a strong ability to design, 
      develop, and deploy innovative tech solutions that solve real-world problems.
    </p>
  </motion.div>
);

const StatsGrid = ({ stats }) => (
  <div className="grid grid-cols-3 gap-4">
    {stats.map((stat, index) => (
      <motion.div
        key={stat.label}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 + index * 0.1 }}
        viewport={{ once: true }}
        className="glass rounded-xl p-6 text-center hover-glow"
      >
        <div className="text-2xl font-black gradient-text mb-2">{stat.number}</div>
        <div className="text-gray-400 text-sm">{stat.label}</div>
      </motion.div>
    ))}
  </div>
);

const ExtracurricularActivities = ({ activities, onCardClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.4 }}
      viewport={{ once: true }}
      className="space-y-6"
    >
      <h3 className="text-2xl font-bold text-white mb-6 flex items-center">
        <div className="w-2 h-8 bg-gradient-to-b from-purple-500 to-blue-500 rounded-full mr-4"></div>
        Activities
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {activities.map((activity, index) => (
          <ActivityCard 
            key={activity.title} 
            activity={activity} 
            index={index}
            onClick={() => onCardClick(activity)}
          />
        ))}
      </div>
    </motion.div>
  );
};

const ActivityCard = ({ activity, index, onClick }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.4 + index * 0.1 }}
    viewport={{ once: true }}
    // whileHover={{ scale: 1.02, y: -2 }}
    whileTap={{ scale: 0.98 }}
    onClick={onClick}
    className={`glass rounded-xl p-4 cursor-pointer transition-all duration-300 border-2 border-transparent bg-gradient-to-br  bg-opacity-5 hover:bg-opacity-10 hover:border-opacity-30 hover:shadow-xl group`}
  >
    <div className="flex items-center space-x-4">

      <div className="flex-1">
        <h4 className="text-white font-bold text-lg mb-1">{activity.title}</h4>
        <p className="text-gray-400 text-sm">{activity.shortDesc}</p>
        <div className="flex items-center mt-2">
          <span className="text-xs text-purple-400 font-medium">Click for details →</span>
        </div>
      </div>
    </div>
  </motion.div>
);

const ActivityModal = ({ activity, onClose }) => {
  if (!activity) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ type: "spring", damping: 25 }}
          className={`relative glass rounded-2xl max-w-md w-full max-h-[80vh] overflow-y-auto border-2 ${activity.color.replace('from-', 'border-').replace('to-', '').split(' ')[0]}/30`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="sticky top-0 glass-dark rounded-t-2xl p-6 border-b border-gray-700">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className={`p-2 rounded-lg bg-gradient-to-r ${activity.color} bg-opacity-20`}>
                  <activity.icon className={`text-xl bg-gradient-to-r ${activity.color} bg-clip-text text-transparent`} />
                </div>
                <h3 className="text-xl font-bold text-white">{activity.title}</h3>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors duration-200"
              >
                <FaTimes className="text-gray-400 hover:text-white text-lg" />
              </button>
            </div>
            <p className="text-gray-400 text-sm mt-2">{activity.shortDesc}</p>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            {/* Description */}
            <div>
              <h4 className="text-white font-semibold mb-3 text-lg">About this Role</h4>
              <p className="text-gray-300 leading-relaxed">{activity.longDesc}</p>
            </div>

            {/* Achievements */}
            <div>
              <h4 className="text-white font-semibold mb-3 text-lg">Key Contributions</h4>
              <div className="space-y-3">
                {activity.achievements.map((achievement, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start space-x-3"
                  >
                    <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${activity.color} mt-2 flex-shrink-0`}></div>
                    <p className="text-gray-300 text-sm leading-relaxed">{achievement}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Skills Gained */}
            
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default About;