import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';


const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });


  const projects = [
    {
      title: 'NextBurb',
      description: 'AI-powered neighborhood discovery platform for real estate with smart listings, advanced filtering system (200+ filters), and dedicated home search specialists. Helps buyers find their perfect home with personalized recommendations.',
      tech: ['React', 'Next.js', 'AI/ML', 'Google Maps API', 'Redux'],
      github: 'https://github.com/mohitpatidar',
      demo: 'https://nr.nextburb.com/',
      image: 'https://nr.nextburb.com/hs-fs/hubfs/logo.png?width=272&height=60&name=logo.png',
      bgColor: 'bg-blue-100'
    },
    {
      title: 'TractorGyan',
      description: 'Leading online tractor information platform providing comprehensive details about all tractor models, brands, prices, comparisons, and financing options. Empowers farmers with authentic tractor data and buying/selling solutions.',
      tech: ['React', 'Vue.js', 'Node.js', 'MongoDB', 'SEO Optimization'],
      github: 'https://github.com/mohitpatidar',
      demo: 'https://tractorgyan.com/',
      image: 'https://tractorgyan.com/_next/image?url=https%3A%2F%2Fimages.tractorgyan.com%2Fuploads%2F115211%2F66e80b3c6d9ea-TractorGyan-logo.webp&w=640&q=75',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Marble Box',
      description: 'E-commerce platform for marble and stone products with advanced product catalog, real-time inventory management, payment gateway integration, and admin dashboard for seamless business operations.',
      tech: ['React', 'Next.js', 'Redux', 'Tailwind CSS', 'Stripe API'],
      github: 'https://github.com/mohitpatidar',
      demo: 'https://demo.com',
      image: 'https://marblebox.in/wp-content/themes/marblebox/assets/img/logo-final.svg?v=1.1',
      bgColor: 'bg-purple-100'
    },
    {
      title: 'Wishmaster',
      description: 'White-label advertising platform with anti-fraud traffic analysis, complex filtering system, and efficient digital advertising solutions for ad networks, media buyers, and publishers with real-time analytics.',
      tech: ['React', 'TypeScript', 'Chart.js', 'WebSockets', 'API Integration'],
      github: 'https://github.com/mohitpatidar',
      demo: 'https://wishmasters.in',
      image: 'https://wishmasters.in/_nuxt/wm-logo-primary.CqnpZcUK.svg',
      bgColor: 'bg-orange-100'
    },
    {
      title: 'TML Kiosk',
      description: 'Interactive kiosk application for Tata Motors dealerships with real-time vehicle information, digital brochures, customer registration system, and seamless integration with CRM for enhanced customer experience.',
      tech: ['React', 'Electron.js', 'Redux', 'Offline Mode', 'Touch UI'],
      github: 'https://github.com/mohitpatidar',
      demo: 'https://demo.com',
      image: 'https://www.tatamotors.com/wp-content/themes/TataMotors/images/Tata-Motors-thumbnail-og.jpg',
      bgColor: 'bg-indigo-100'
    },
    {
      title: 'JK Cement PWA',
      description: 'Progressive Web App for JK Cement with offline functionality, service workers, IndexDB integration, dealer locator, product catalog, and push notifications for seamless mobile experience.',
      tech: ['React', 'Next.js', 'PWA', 'Service Workers', 'IndexDB'],
      github: 'https://github.com/mohitpatidar',
      // demo: 'https://demo.com',
      image: 'https://images.crunchbase.com/image/upload/c_pad,h_256,w_256,f_auto,q_auto:eco,dpr_1/cfxrntd3mlebfcqoxpbf',
      bgColor: 'bg-cyan-100'
    }
  ];


  return (
    <section id="projects" className="py-20 bg-white" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: -50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center mb-4"
        >
          Featured <span className="text-blue-600">Projects</span>
        </motion.h2>


        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center text-gray-600 mb-12 text-lg"
        >
          Some of my recent professional work
        </motion.p>


        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className={`${project.bgColor} rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300`}
            >
              <motion.div 
                className="relative h-48 overflow-hidden"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br opacity-90`} />
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full p-2 object-contain"
                />
              </motion.div>


              <div className="p-6">
                <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                <p className="text-gray-600 mb-4 line-clamp-3">{project.description}</p>


                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, i) => (
                    <motion.span
                      key={i}
                      whileHover={{ scale: 1.1 }}
                      className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>


                <div className="flex space-x-4">
                  <motion.a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition"
                  >
                    <FaExternalLinkAlt className="text-xl" />
                    <span>Live Demo</span>
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};


export default Projects;
