import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { SiNodedotjs, SiNestjs, SiNextdotjs, SiReact, SiJavascript, SiTypescript, SiMongodb, SiMysql, SiLaravel, SiGit, SiLinux } from 'react-icons/si';

const Skills = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const backendSkills = [
    'Node.js & NestJS',
    'JavaScript (ES6) & TypeScript',
    'RESTful API Development',
    'Database Design & Optimization',
    'MongoDB & SQL/MySQL',
    'Authentication & Authorization',
    'Clean Architecture',
    'Design Patterns',
    'Third-party API Integration',
    'Query Optimization',
    'Performance Tuning',
    'Testing & Debugging',
    'Git/GitHub/GitLab',
    'Agile & Scrum',
  ];

  const frontendSkills = [
    'React.js & Next.js',
    'JavaScript (ES6) & TypeScript',
    'Responsive Web Design',
    'Modern CSS & Styling',
    'State Management',
    'Component Architecture',
    'API Integration',
    'Performance Optimization',
    'User Experience (UX)',
    'Cross-browser Compatibility',
    'Version Control (Git)',
    'Testing & Quality Assurance',
    'Build Tools & Bundlers',
    'Deployment & Hosting',
  ];

  const technologies = [
    { name: 'Node.js', icon: SiNodedotjs, color: 'text-green-500' },
    { name: 'NestJS', icon: SiNestjs, color: 'text-red-500' },
    { name: 'Next.js', icon: SiNextdotjs, color: 'text-gray-700 dark:text-gray-300' },
    { name: 'React', icon: SiReact, color: 'text-blue-500' },
    { name: 'JavaScript', icon: SiJavascript, color: 'text-yellow-500' },
    { name: 'TypeScript', icon: SiTypescript, color: 'text-blue-600' },
    { name: 'MongoDB', icon: SiMongodb, color: 'text-green-600' },
    { name: 'MySQL', icon: SiMysql, color: 'text-blue-600' },
    { name: 'Laravel', icon: SiLaravel, color: 'text-red-500' },
    { name: 'Git', icon: SiGit, color: 'text-orange-500' },
    { name: 'Linux', icon: SiLinux, color: 'text-gray-700 dark:text-gray-300' },
  ];

  return (
    <section id="skills" className="py-20 bg-white dark:bg-[#0A0E27] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
            <span className="text-gradient dark:text-gradient-dark">Skills & Technologies</span>
          </h2>

          {/* Technology Icons */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-8 mb-16"
          >
            {technologies.map((tech, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.2, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                className="flex flex-col items-center gap-2"
              >
                <div className="p-4 bg-white/40 dark:bg-white/5 backdrop-blur-xl rounded-xl shadow-lg hover:shadow-2xl transition-shadow border border-white/20 dark:border-gray-700/30">
                  <tech.icon className={`${tech.color}`} size={48} />
                </div>
                <span className="text-sm text-gray-600 dark:text-gray-400 font-semibold">
                  {tech.name}
                </span>
              </motion.div>
            ))}
          </motion.div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Backend Skills */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-white/40 dark:bg-white/5 backdrop-blur-xl p-8 rounded-2xl shadow-xl border border-white/20 dark:border-gray-700/30"
            >
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-3">
                <SiNodedotjs className="text-green-500" size={32} />
                Backend Development
              </h3>
              <div className="space-y-3">
                {backendSkills.map((skill, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.3, delay: 0.5 + index * 0.05 }}
                    whileHover={{ x: 10 }}
                    className="flex items-center gap-3 p-3 bg-white/60 dark:bg-white/10 backdrop-blur-md rounded-lg shadow hover:shadow-md transition-shadow border border-white/30 dark:border-gray-600/30"
                  >
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-gray-700 dark:text-gray-300">{skill}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Frontend Skills */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-white/40 dark:bg-white/5 backdrop-blur-xl p-8 rounded-2xl shadow-xl border border-white/20 dark:border-gray-700/30"
            >
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6 flex items-center gap-3">
                <SiReact className="text-blue-500" size={32} />
                Frontend Development
              </h3>
              <div className="space-y-3">
                {frontendSkills.map((skill, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.3, delay: 0.5 + index * 0.05 }}
                    whileHover={{ x: -10 }}
                    className="flex items-center gap-3 p-3 bg-white/60 dark:bg-white/10 backdrop-blur-md rounded-lg shadow hover:shadow-md transition-shadow border border-white/30 dark:border-gray-600/30"
                  >
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-gray-700 dark:text-gray-300">{skill}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;

