import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaBriefcase } from 'react-icons/fa';

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const experiences = [
    {
      year: 'April 2025 - Present',
      title: 'Senior Frontend Developer',
      company: 'psychx86 technologies llp',
      description: 'Led frontend development for enterprise applications using React and Next.js. Mentored junior developers and implemented best practices.',
      achievements: [
        'Improved application performance by 40%',
        'Led team of 5 developers',
        'Implemented CI/CD pipeline'
      ]
    },
    {
      year: 'Feb 2023 - April 2025',
      title: 'Frontend Developer',
      company: 'Rapsa technoloy Pvt Ltd.',
      description: 'Developed responsive web applications using React, Next.js, and modern JavaScript frameworks.',
      achievements: [
        'Built Product tractorgyan',
        'Reduced load time by 50%',
        'Integrated RESTful APIs'
      ]
    },
    {
      year: 'Jan 2021 - Feb 2023',
      title: 'Junior Frontend Developer',
      company: 'SixWallz.inc',
      description: 'Started career building UI components and learning modern web development practices.',
      achievements: [
        'Learned React and Next.js',
        'Contributed In product Development NExtburb',
        'Mastered responsive design'
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-gray-50" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: -50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center mb-4"
        >
          Work <span className="text-blue-600">Experience</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center text-gray-600 mb-12 text-lg"
        >
          My professional journey
        </motion.p>

        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative mb-12 last:mb-0"
            >
              <div className="flex items-center mb-4">
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                  className="bg-blue-600 text-white p-3 rounded-full mr-4"
                >
                  <FaBriefcase className="text-xl" />
                </motion.div>
                <div>
                  <motion.h3
                    whileHover={{ x: 10 }}
                    className="text-2xl font-bold"
                  >
                    {exp.title}
                  </motion.h3>
                  <p className="text-blue-600 font-semibold">{exp.company}</p>
                  <p className="text-gray-500 text-sm">{exp.year}</p>
                </div>
              </div>

              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={isInView ? { height: 'auto', opacity: 1 } : {}}
                transition={{ duration: 0.6, delay: index * 0.2 + 0.3 }}
                className="ml-16 bg-white p-6 rounded-lg shadow-lg"
              >
                <p className="text-gray-700 mb-4">{exp.description}</p>
                <ul className="space-y-2">
                  {exp.achievements.map((achievement, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.4, delay: index * 0.2 + 0.4 + i * 0.1 }}
                      className="flex items-center text-gray-600"
                    >
                      <span className="text-blue-600 mr-2">✓</span>
                      {achievement}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>

              {index !== experiences.length - 1 && (
                <motion.div
                  initial={{ height: 0 }}
                  animate={isInView ? { height: '3rem' } : {}}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="w-1 bg-blue-200 ml-6 my-4"
                />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
