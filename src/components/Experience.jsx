import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiBriefcase } from 'react-icons/fi';

const Experience = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const experiences = [
    {
      period: 'Apr 2023 - Apr 2025',
      company: 'SveaSoft',
      location: 'Damascus, Syria',
      role: 'Full-Stack Developer',
      color: 'from-purple-500 to-blue-500',
      description: 'Developed and maintained a logistics supplier platform using NestJS, ensuring robust and scalable backend architecture. Designed and optimized database schemas to boost performance and handle growing data volumes. Integrated third-party APIs for seamless data exchange and enhanced backend efficiency with advanced query optimization and best practices.',
    },
  ];

  return (
    <section id="experience" className="py-20 bg-gray-50 dark:bg-[#0d1229] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            <span className="text-gradient dark:text-gradient-dark">Experience</span>
          </h2>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-purple-500 via-blue-500 to-cyan-500"></div>

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  } flex-row`}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 -translate-x-1/2">
                    <motion.div
                      whileHover={{ scale: 1.2 }}
                      className={`w-4 h-4 rounded-full bg-gradient-to-r ${exp.color} ring-4 ring-white dark:ring-[#0A0E27]`}
                    />
                  </div>

                  {/* Content Card */}
                  <div className={`ml-20 md:ml-0 md:w-5/12 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                    <motion.div
                      whileHover={{ scale: 1.05, y: -5 }}
                      className="bg-white/40 dark:bg-white/5 backdrop-blur-xl p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-white/20 dark:border-gray-700/30"
                    >
                      <div className="flex items-start gap-4">
                        <div className={`p-3 rounded-lg bg-gradient-to-r ${exp.color}`}>
                          <FiBriefcase className="text-white" size={24} />
                        </div>
                        <div className="flex-1">
                          <span className="text-sm text-gray-500 dark:text-gray-400 font-semibold">
                            {exp.period}
                          </span>
                          <h3 className="text-xl font-bold text-gray-800 dark:text-white mt-1">
                            {exp.role}
                          </h3>
                          <p className="text-purple-600 dark:text-purple-400 font-semibold mt-1">
                            {exp.company}
                          </p>
                          <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                            {exp.location}
                          </p>
                          {exp.description && (
                            <p className="text-gray-600 dark:text-gray-400 text-sm mt-3 leading-relaxed">
                              {exp.description}
                            </p>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;

