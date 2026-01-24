import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Projects = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const carouselRef = useRef(null);

  const projects = [
    {
      id: 1,
      title: "E-commerce Platform for Second-hand Study Tools",
      description: "Created a platform to help students buy/sell used academic resources affordably with secure transactions.",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcn-FGC3G0GeWA4PJwVgdGPLuHJl3eBWpCWA&s",
      tech: ["React", "Node.js", "MongoDB", "Express", "JavaScript"],
      demoLink: "https://client-2handstuff.vercel.app/",
      codeLink: "https://github.com/shaikhmoiz3010/Client-2handstuff"
    },
    {
      id: 2,
      title: "Task Manager",
      description: "Built a full-stack task manager app with secure JWT authentication, responsive TailwindCSS UI, and full CRUD functionality using React, Node.js, Express, and MongoDB.",
      image: "https://www.chanty.com/blog/wp-content/uploads/2020/10/Task-manager-apps-1536x788.jpg",
      tech: ["React.js", "Tailwind CSS", "Node JS", "Express.js", "MongoDB"],
      demoLink: "https://client-task-manager-tau.vercel.app/",
      codeLink: "https://github.com/shaikhmoiz3010/client-TaskManager"
    },
    {
      id: 3,
      title: "1 Point 1 Solution",
      description: "Create a website that provides RTO Services, Passport assistance, certificate registration, and document management services.",
      image: "https://www.ttuhsc.edu/general-services/images/doc_svcs_wordcloud_1168x578.jpg",
      tech: ["React", "Node.js", "MongoDB", "Express", "JavaScript"],
      demoLink: "https://pointsolution-client.vercel.app",
      codeLink: ""
    },
    {
      id: 4,
      title: "Online Education Website",
      description: "Designed and developed a comprehensive web platform for online courses and educational content delivery.",
      image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=400&h=250&fit=crop",
      tech: ["HTML", "CSS", "JavaScript", "React", "Node.js"],
      demoLink: "",
      codeLink: ""
    },
    {
      id: 5,
      title: "Blood Management System",
      description: "Developed a desktop application to efficiently manage donor data and blood bank inventory.",
      image: "data:image/jpeg;base64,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",
      tech: ["Python", "PostgreSQL", "Desktop Application", "Database"],
      demoLink: "",
      codeLink: ""
    },
    {
      id: 6,
      title: "Self Obstacle-Avoiding Drone",
      description: "Built a drone capable of avoiding obstacles autonomously in real-time using sensors and advanced algorithms.",
      image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400&h=250&fit=crop",
      tech: ["IoT", "Sensors", "Python", "Embedded Systems"],
      demoLink: "",
      codeLink: ""
    },
  ];

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === projects.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? projects.length - 1 : prevIndex - 1
    );
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  return (
    <section id="projects" className="py-16 bg-black">
      <div className="container mx-auto px-6">
        <SectionHeader
          subtitle="MY WORK"
          title="Featured Projects"
          description="Some of my recent projects that showcase my skills and creativity in full-stack development and emerging technologies"
        />

        {/* Carousel Container */}
        <div className="relative max-w-2xl mx-auto">
          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 z-10 bg-purple-600 hover:bg-purple-700 text-white p-2 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 z-10 bg-purple-600 hover:bg-purple-700 text-white p-2 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
          >
            <ChevronRight size={20} />
          </button>

          {/* Carousel */}
          <div
            ref={carouselRef}
            className="overflow-hidden relative"
          >
            <motion.div
              className="flex"
              animate={{ x: `-${currentIndex * 100}%` }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {projects.map((project, index) => (
                <div
                  key={project.id}
                  className="w-full flex-shrink-0 px-3"
                >
                  <ProjectCard project={project} index={index} />
                </div>
              ))}
            </motion.div>
          </div>

          {/* Indicators */}
          <div className="flex justify-center mt-6 space-x-2">
            {projects.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${index === currentIndex
                  ? 'bg-purple-500 scale-125'
                  : 'bg-gray-600 hover:bg-gray-400'
                  }`}
              />
            ))}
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
    className="text-center mb-12"
  >
    <span className="text-purple-400 font-semibold tracking-wider text-sm">{subtitle}</span>
    <h2 className="text-3xl md:text-4xl font-black text-white mt-3 mb-3">
      {title}
    </h2>
    <p className="text-lg text-gray-400 max-w-2xl mx-auto">
      {description}
    </p>
  </motion.div>
);

const ProjectCard = ({ project, index }) => {
  // Check if both links are available
  const hasDemoLink = project.demoLink && project.demoLink.trim() !== "";
  const hasCodeLink = project.codeLink && project.codeLink.trim() !== "";
  const showButtons = hasDemoLink || hasCodeLink;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.02, y: -3 }}
      className="gradient-border rounded-xl overflow-hidden hover-glow cursor-pointer max-w-md mx-auto"
    >
      <div className="bg-gray-900 rounded-lg p-1">
        <div className="h-40 bg-gray-800 overflow-hidden rounded-t-lg">
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>

        <div className="p-4">
          <h3 className="text-lg font-bold text-white mb-2">{project.title}</h3>
          <p className="text-gray-300 mb-3 leading-relaxed text-sm">{project.description}</p>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="px-2 py-1 bg-purple-500/20 text-purple-300 text-xs rounded-full border border-purple-500/30"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Conditionally render buttons */}
          {showButtons && (
            <div className="flex space-x-3">
              {hasDemoLink && (
                <a
                  href={project.demoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white text-center py-2 px-3 rounded-lg transition-all duration-300 font-semibold text-sm"
                >
                  Live Demo
                </a>
              )}
              {hasCodeLink && (
                <a
                  href={project.codeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 glass border border-gray-700 hover:border-purple-500 text-gray-300 hover:text-white text-center py-2 px-3 rounded-lg transition-all duration-300 font-semibold text-sm"
                >
                  Source Code
                </a>
              )}
            </div>
          )}

          {/* Show message if no links are available */}
          {!showButtons && (
            <div className="text-center py-2">

            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default Projects;