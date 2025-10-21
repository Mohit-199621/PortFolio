import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaReact, FaJs, FaVuejs, FaGitAlt, FaNodeJs, FaCss3Alt } from 'react-icons/fa';
import { SiNextdotjs, SiTypescript, SiTailwindcss, SiRedux, SiMongodb, SiPwa } from 'react-icons/si';


const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });


  const skills = [
    { name: 'React.js', icon: FaReact, color: '#61DAFB', level: 95 },
    { name: 'JavaScript', icon: FaJs, color: '#F7DF1E', level: 90 },
    { name: 'Next.js', icon: SiNextdotjs, color: '#000000', level: 85 },
    { name: 'Vue.js', icon: FaVuejs, color: '#4FC08D', level: 80 },
    { name: 'TypeScript', icon: SiTypescript, color: '#3178C6', level: 75 },
    { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4', level: 90 },
    { name: 'Redux', icon: SiRedux, color: '#764ABC', level: 85 },
    { name: 'Git', icon: FaGitAlt, color: '#F05032', level: 88 },
    { name: 'Node.js', icon: FaNodeJs, color: '#339933', level: 70 },
    { name: 'MongoDB', icon: SiMongodb, color: '#47A248', level: 75 },
    { name: 'PWA', icon: SiPwa, color: '#5A0FC8', level: 80 },
    { name: 'CSS3', icon: FaCss3Alt, color: '#1572B6', level: 92 }
  ];


  return (
    <section id="skills" className="py-20 bg-gray-50" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: -50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center mb-4"
        >
          Skills & <span className="text-blue-600">Technologies</span>
        </motion.h2>


        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center text-gray-600 mb-12 text-lg"
        >
          Technologies I've been working with
        </motion.p>


        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ 
                scale: 1.1, 
                rotateY: 180,
                transition: { duration: 0.5 }
              }}
              className="relative group"
            >
              <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 h-full flex flex-col items-center justify-center">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                >
                  <skill.icon 
                    className="text-6xl mb-4" 
                    style={{ color: skill.color }}
                  />
                </motion.div>
                <h3 className="text-lg font-semibold text-center">{skill.name}</h3>
                
                {/* Progress bar */}
                <div className="w-full mt-4 bg-gray-200 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${skill.level}%` } : {}}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    className="h-2 rounded-full"
                    style={{ backgroundColor: skill.color }}
                  />
                </div>
                <p className="text-sm text-gray-500 mt-2">{skill.level}%</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};


export default Skills;
