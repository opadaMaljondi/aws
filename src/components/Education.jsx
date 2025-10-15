import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiAward, FiBookOpen } from 'react-icons/fi';

const Education = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const certifications = [
    {
      name: 'DevOps Fundamentals',
      issuer: 'Damascus University',
      icon: '🚀',
    },
    {
      name: 'Flutter Development Certificate',
      issuer: 'Hassan Flihh Course',
      icon: '📱',
    },
  ];

  const languages = [
    { name: 'Arabic', level: 'Native', percentage: 100 },
    { name: 'English', level: 'Advanced', percentage: 90 },
  ];

  return (
    <section id="education" className="py-20 bg-white dark:bg-[#0A0E27] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            <span className="text-gradient dark:text-gradient-dark">Education & Certifications</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Education */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileHover={{ scale: 1.02 }}
              className="bg-white/40 dark:bg-white/5 backdrop-blur-xl p-8 rounded-2xl shadow-xl border border-white/20 dark:border-gray-700/30"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-4 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl">
                  <FiBookOpen className="text-white" size={32} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
                    Damascus University
                  </h3>
                  <p className="text-purple-600 dark:text-purple-400 font-semibold">
                    Information Technology Engineering - Software Engineering
                  </p>
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-gray-600 dark:text-gray-400">
                  <span className="font-semibold">Period:</span> 2019 - 2024
                </p>
                <p className="text-gray-600 dark:text-gray-400">
                  <span className="font-semibold">Degree:</span> Bachelor's Degree
                </p>
                <p className="text-gray-600 dark:text-gray-400">
                  Acquired strong theoretical and practical foundations in programming fundamentals, data structures & algorithms, 
                  software development life cycle (SDLC), database management, and software architecture & design patterns.
                </p>
              </div>
            </motion.div>

            {/* Languages */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white/40 dark:bg-white/5 backdrop-blur-xl p-8 rounded-2xl shadow-xl border border-white/20 dark:border-gray-700/30"
            >
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
                Languages
              </h3>
              <div className="space-y-6">
                {languages.map((lang, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-700 dark:text-gray-300 font-semibold">
                        {lang.name}
                      </span>
                      <span className="text-gray-600 dark:text-gray-400">
                        {lang.level}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${lang.percentage}%` } : {}}
                        transition={{ duration: 1, delay: 0.4 + index * 0.2 }}
                        className="bg-gradient-to-r from-blue-500 to-cyan-500 h-3 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
           
          
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;

