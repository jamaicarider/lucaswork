import React, { useRef, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { motion, useInView } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const ProjectCard = ({ project, index }) => {
  const ref = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="group"
    >
      <a
        href={project.link}
        target={project.link !== '#' ? '_blank' : '_self'}
        rel="noopener noreferrer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="block"
      >
        {/* Image Container */}
        <div className="relative aspect-[4/3] overflow-hidden bg-gray-100 mb-6">
          <motion.img
            src={project.image}
            alt={project.name}
            className="w-full h-full object-cover"
            animate={{ scale: isHovered ? 1.05 : 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          />
          
          {/* Overlay */}
          <motion.div
            className="absolute inset-0 bg-black"
            initial={{ opacity: 0 }}
            animate={{ opacity: isHovered ? 0.3 : 0 }}
            transition={{ duration: 0.3 }}
          />

          {/* Link Icon */}
          {project.link !== '#' && (
            <motion.div
              className="absolute top-4 right-4 bg-white rounded-full p-2"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1 : 0.8 }}
              transition={{ duration: 0.3 }}
            >
              <ExternalLink className="h-5 w-5 text-black" />
            </motion.div>
          )}

          {/* Year Badge */}
          <div className="absolute bottom-4 left-4 bg-white px-3 py-1 text-xs font-medium">
            {project.year}
          </div>
        </div>

        {/* Content */}
        <div>
          <h3 className="text-2xl md:text-3xl font-bold mb-3 group-hover:translate-x-2 transition-transform duration-300">
            {project.name}
          </h3>
          <p className="text-gray-600 leading-relaxed">
            {project.description}
          </p>
        </div>
      </a>
    </motion.div>
  );
};

const Projects = () => {
  const { t } = useLanguage();
  const titleRef = useRef(null);
  const isTitleInView = useInView(titleRef, { once: true });

  return (
    <section id="work" className="py-32 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isTitleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold mb-20"
        >
          {t.projects.title}
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-16 md:gap-20">
          {t.projects.items.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
