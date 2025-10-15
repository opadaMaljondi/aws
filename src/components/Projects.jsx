import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiExternalLink, FiGithub } from 'react-icons/fi';

const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [filter, setFilter] = useState('All');

  const projects = [
    {
      name: 'FraktFinder',
      company: 'SveaSoft AB',
      role: 'Full-Stack Developer',
      description: 'A logistics supplier platform enabling businesses to compare, book, and manage shipments efficiently.',
      tags: ['NestJS', 'Next.js', 'Full Stack'],
      link: 'https://fraktfinder.se/en',
      color: 'from-purple-500 to-blue-500',
    },
    {
      name: 'Art Gallery App',
      company: 'Damascus University',
      role: 'Full-Stack Developer',
      description: 'Community app for artists and art lovers to showcase exhibitions, network, and sell artwork.',
      tags: ['Node.js', 'React.js', 'Full Stack'],
      link: null,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      name: 'DNA App',
      company: 'Damascus University',
      role: 'Full-Stack Developer',
      description: 'Lecture and learning platform for the DNA volunteer team in medical colleges.',
      tags: ['JavaScript', 'React.js', 'Full Stack'],
      link: null,
      color: 'from-cyan-500 to-teal-500',
    },
    {
      name: 'EGO Travel App',
      company: 'Damascus University',
      role: 'Full-Stack Developer',
      description: 'A travel booking app connecting agencies, hotels, and users interested in travel services.',
      tags: ['Next.js', 'Node.js', 'Full Stack'],
      link: null,
      color: 'from-teal-500 to-green-500',
    },
    {
      name: 'Freelance App',
      company: 'Personal Project',
      role: 'Full-Stack Developer',
      description: 'Platform connecting freelancers with clients, supporting project posting and collaboration.',
      tags: ['TypeScript', 'NestJS', 'Full Stack'],
      link: null,
      color: 'from-green-500 to-emerald-500',
    },
  ];

  const filters = ['All', 'Full Stack', 'NestJS', 'Next.js', 'Node.js', 'React.js', 'TypeScript'];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(project => project.tags.includes(filter));

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-[#0d1229] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-8">
            <span className="text-gradient dark:text-gradient-dark">Projects</span>
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
            A showcase of my work across web development, backend systems, and full-stack solutions
          </p>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {filters.map((item) => (
              <motion.button
                key={item}
                onClick={() => setFilter(item)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                  filter === item
                    ? 'bg-gradient-to-r from-purple-600 to-blue-500 text-white shadow-lg'
                    : 'bg-white/40 dark:bg-white/5 backdrop-blur-xl text-gray-700 dark:text-gray-300 hover:shadow-md border border-white/20 dark:border-gray-700/30'
                }`}
              >
                {item}
              </motion.button>
            ))}
          </div>

          {/* Projects Grid */}
          <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.name}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  whileHover={{ y: -10 }}
                  className="bg-white/40 dark:bg-white/5 backdrop-blur-xl rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group border border-white/20 dark:border-gray-700/30"
                >
                  {/* Gradient Header */}
                  <div className={`h-2 bg-gradient-to-r ${project.color}`}></div>
                  
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                        {project.name}
                      </h3>
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 bg-white/60 dark:bg-white/10 backdrop-blur-md rounded-lg hover:bg-purple-100 dark:hover:bg-purple-900/30 transition-colors border border-white/30 dark:border-gray-600/30"
                        >
                          <FiExternalLink className="text-purple-600 dark:text-purple-400" size={20} />
                        </a>
                      )}
                    </div>

                    <p className="text-sm text-purple-600 dark:text-purple-400 font-semibold mb-2">
                      {project.company}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-500 mb-4">
                      Role: {project.role}
                    </p>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-6 line-clamp-4">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-white/60 dark:bg-white/10 backdrop-blur-md text-gray-700 dark:text-gray-300 rounded-full text-xs font-semibold border border-white/30 dark:border-gray-600/30"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;

