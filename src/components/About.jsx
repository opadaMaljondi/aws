import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiMail, FiPhone, FiGithub, FiMapPin } from 'react-icons/fi';

const About = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="about" className="py-20 bg-white dark:bg-[#0A0E27] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.h2
            variants={itemVariants}
            className="text-4xl md:text-5xl font-bold text-center mb-12"
          >
            <span className="text-gradient dark:text-gradient-dark">About Me</span>
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Side - Info */}
            <motion.div variants={itemVariants} className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
                Software Engineer | Junior Full-Stack Developer
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                Full-stack Developer with two years of experience building scalable web applications — from backend APIs to responsive frontends. 
                Skilled in Node.js, NestJS, and Next.js, with a strong focus on performance, clean code, and software architecture.
              </p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                My expertise spans across backend development with NestJS, frontend development with Next.js and React, 
                and database management. I'm committed to writing clean code following SOLID principles
                and implementing best practices in software architecture.
              </p>
              
              <div className="flex flex-wrap gap-3 pt-4">
                <span className="px-4 py-2 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded-full text-sm font-semibold">
                  Back-end Development
                </span>
                <span className="px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm font-semibold">
                  Database Management
                </span>
                <span className="px-4 py-2 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 rounded-full text-sm font-semibold">
                  API Integration
                </span>
                <span className="px-4 py-2 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded-full text-sm font-semibold">
                  Problem Solving
                </span>
              </div>
            </motion.div>

            {/* Right Side - Contact Cards */}
            <motion.div variants={itemVariants} className="space-y-4">
              <motion.div
                whileHover={{ scale: 1.02, x: 10 }}
                className="p-6 bg-white/40 dark:bg-white/5 backdrop-blur-xl rounded-xl shadow-lg border border-white/20 dark:border-gray-700/30 hover:bg-white/60 dark:hover:bg-white/10 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full shadow-lg">
                    <FiMail className="text-white" size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Email</p>
                    <a
                      href="mailto:awsalkasem@gmail.com"
                      className="text-gray-800 dark:text-white font-semibold hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
                    >
                      awsalkasem@gmail.com
                    </a>
                  </div>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02, x: 10 }}
                className="p-6 bg-white/40 dark:bg-white/5 backdrop-blur-xl rounded-xl shadow-lg border border-white/20 dark:border-gray-700/30 hover:bg-white/60 dark:hover:bg-white/10 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full shadow-lg">
                    <FiPhone className="text-white" size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Phone</p>
                    <p className="text-gray-800 dark:text-white font-semibold">
                      +963 982 346 679
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02, x: 10 }}
                className="p-6 bg-white/40 dark:bg-white/5 backdrop-blur-xl rounded-xl shadow-lg border border-white/20 dark:border-gray-700/30 hover:bg-white/60 dark:hover:bg-white/10 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-gradient-to-r from-cyan-500 to-teal-500 rounded-full shadow-lg">
                    <FiMapPin className="text-white" size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Location</p>
                    <p className="text-gray-800 dark:text-white font-semibold">
                      Damascus, Syria
                    </p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02, x: 10 }}
                className="p-6 bg-white/40 dark:bg-white/5 backdrop-blur-xl rounded-xl shadow-lg border border-white/20 dark:border-gray-700/30 hover:bg-white/60 dark:hover:bg-white/10 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full shadow-lg">
                    <FiGithub className="text-white" size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">GitHub</p>
                    <a
                      href="http://www.github.com/awsalkasem"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-800 dark:text-white font-semibold hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                    >
                      github.com/awsalkasem
                    </a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

