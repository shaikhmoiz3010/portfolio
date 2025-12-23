import React from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope } from 'react-icons/fa';
import { IoIosRocket } from 'react-icons/io';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen relative flex items-center justify-center overflow-hidden py-20">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-gray-900"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/30 via-transparent to-transparent"></div>
      
      {/* Floating Elements */}
      <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-purple-500 rounded-full blur-xl opacity-40 floating"></div>
      <div className="absolute top-1/3 right-1/4 w-6 h-6 bg-blue-500 rounded-full blur-xl opacity-30 floating" style={{ animationDelay: '1s' }}></div>
      <div className="absolute bottom-1/4 left-1/3 w-8 h-8 bg-cyan-500 rounded-full blur-xl opacity-20 floating" style={{ animationDelay: '2s' }}></div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          {/* Avatar */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
            className="w-32 h-32 mx-auto mb-8 gradient-border rounded-full"
          >
            <div className="w-full h-full rounded-full flex items-center justify-center text-white text-5xl font-bold bg-gray-900">
              MS
            </div>
          </motion.div>
          
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="inline-flex items-center space-x-2 glass px-4 py-2 rounded-full mb-6"
          >
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium">Available for new projects</span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl font-black text-white mb-6">
            Hi, I'm <span className="gradient-text">Abdul Moiz</span>
          </h1>
          
          <div className="text-2xl md:text-4xl font-bold text-gray-300 mb-8 h-12">
            <span className="typewriter-text">
              Computer Engineer
            </span>
          </div>
          
          <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
            Crafting digital experiences with <span className="text-purple-400">modern technologies</span>, 
            specializing in <span className="text-blue-400">full-stack development, MERN Stack Development</span> and 
            emerging tech like <span className="text-cyan-400">AI & IoT</span>.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="group relative overflow-hidden bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold py-4 px-8 rounded-xl shadow-2xl transition-all duration-300"
            >
              <span className="relative z-10 flex items-center space-x-2">
                <IoIosRocket className="text-lg" />
                <span>Explore My Work</span>
              </span>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="group relative overflow-hidden bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold py-4 px-8 rounded-xl shadow-2xl transition-all duration-300"
            >
              <span className="flex items-center space-x-2">
                <FaEnvelope className="text-lg" />
                <span>Get In Touch</span>
              </span>
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      {/* <ScrollIndicator /> */}
    </section>
  );
};


export default Hero;