import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.6 }
    }
  };

  return (
    <section id="about" className="py-20 bg-white" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: -50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center mb-12"
        >
          About <span className="text-blue-600">Me</span>
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-4xl mx-auto"
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div variants={itemVariants}>
              <motion.div
                whileHover={{ scale: 1.05, rotate: 2 }}
                className="relative"
              >
                <div className="w-full h-96 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl shadow-2xl overflow-hidden">
                  <img
                    src="https://media.licdn.com/dms/image/v2/D5603AQG9wAA5dpJ-qQ/profile-displayphoto-scale_200_200/B56Zh_QM24HUAk-/0/1754481612246?e=2147483647&v=beta&t=IkIUxakeGZykVmAiI_NUhfHEtXZy6xqG8qsTOBhQS6A"
                    alt="Mohit Patidar"
                    className="w-full h-full object-cover opacity-80"
                  />
                </div>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="absolute -bottom-6 -right-6 w-24 h-24 bg-blue-600 rounded-full opacity-50"
                />
              </motion.div>
            </motion.div>

            <div>
              <motion.p
                variants={itemVariants}
                className="text-lg mb-6 text-gray-700 leading-relaxed"
              >
                I'm a passionate <strong>Senior Frontend Developer</strong> with <strong>5 years</strong> of 
                professional experience in building modern, responsive, and user-friendly web applications.
              </motion.p>

              <motion.p
                variants={itemVariants}
                className="text-lg mb-6 text-gray-700 leading-relaxed"
              >
                My expertise lies in <strong>React.js, JavaScript (ES6+), Next.js, Vue.js</strong>, and 
                creating <strong>Progressive Web Applications</strong>. I have successfully delivered 
                numerous projects focusing on performance optimization and exceptional user experience.
              </motion.p>

              <motion.p
                variants={itemVariants}
                className="text-lg mb-6 text-gray-700 leading-relaxed"
              >
                I love solving complex problems and turning ideas into beautiful, functional interfaces 
                that users love to interact with.
              </motion.p>

              <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4 mt-8">
                {[
                  { label: 'Years of Experience', value: '5+' },
                  { label: 'Projects Completed', value: '10+' },
                  { label: 'Happy Company', value: '3+' },
                  { label: 'Technologies', value: '10+' }
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.05, backgroundColor: '#3B82F6' }}
                    className="bg-gray-100 p-4 rounded-lg text-center transition-colors"
                  >
                    <h3 className="text-3xl font-bold text-blue-600">{stat.value}</h3>
                    <p className="text-sm text-gray-600">{stat.label}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
