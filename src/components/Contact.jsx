import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiMail, FiPhone, FiGithub, FiMapPin, FiSend } from 'react-icons/fi';

const Contact = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const contactInfo = [
    {
      icon: FiMail,
      title: 'Email',
      content: 'awsalkasem@gmail.com',
      link: 'mailto:awsalkasem@gmail.com',
      color: 'from-purple-500 to-blue-500',
    },
    {
      icon: FiPhone,
      title: 'Phone',
      content: '+963 982 346 679',
      link: 'tel:+963982346679',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: FiGithub,
      title: 'GitHub',
      content: 'github.com/awsalkasem',
      link: 'http://www.github.com/awsalkasem',
      color: 'from-cyan-500 to-teal-500',
    },
    {
      icon: FiMapPin,
      title: 'Location',
      content: 'Damascus, Syria',
      link: null,
      color: 'from-teal-500 to-green-500',
    },
  ];

  return (
    <section id="contact" className="py-20 bg-gray-50 dark:bg-[#0d1229] transition-colors duration-300 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-5 dark:opacity-10">
        <div className="absolute top-10 left-10 w-64 h-64 bg-purple-500 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-64 h-64 bg-blue-500 rounded-full filter blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-8">
            <span className="text-gradient dark:text-gradient-dark">Get In Touch</span>
          </h2>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-16 max-w-2xl mx-auto">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactInfo.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -10 }}
              >
                {item.link ? (
                  <a
                    href={item.link}
                    target={item.link.startsWith('http') ? '_blank' : '_self'}
                    rel="noopener noreferrer"
                    className="block h-full"
                  >
                    <ContactCard item={item} />
                  </a>
                ) : (
                  <ContactCard item={item} />
                )}
              </motion.div>
            ))}
          </div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="max-w-3xl mx-auto text-center bg-gradient-to-r from-purple-600 to-blue-500 p-12 rounded-3xl shadow-2xl"
          >
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Let's Work Together!
            </h3>
            <p className="text-white/90 mb-8 text-lg">
              Have a project in mind? I'd love to hear about it. Let's create something amazing together.
            </p>
            <motion.a
              href="mailto:awsalkasem@gmail.com"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 px-8 py-4 bg-white text-purple-600 rounded-full font-bold shadow-lg hover:shadow-xl transition-shadow"
            >
              <FiSend size={20} />
              Send Me an Email
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const ContactCard = ({ item }) => {
  const Icon = item.icon;
  return (
    <div className="bg-white/40 dark:bg-white/5 backdrop-blur-xl p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all h-full border border-white/20 dark:border-gray-700/30">
      <div className={`w-14 h-14 bg-gradient-to-r ${item.color} rounded-xl flex items-center justify-center mb-4 shadow-lg`}>
        <Icon className="text-white" size={24} />
      </div>
      <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-2">
        {item.title}
      </h3>
      {Array.isArray(item.content) ? (
        item.content.map((line, i) => (
          <p key={i} className="text-gray-600 dark:text-gray-400 text-sm">
            {line}
          </p>
        ))
      ) : (
        <p className="text-gray-600 dark:text-gray-400 text-sm break-words">
          {item.content}
        </p>
      )}
    </div>
  );
};

export default Contact;

