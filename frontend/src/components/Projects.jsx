import React, { useRef } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const ProjectCard = ({ project, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group cursor-pointer"
    >
      <div className="border-t border-black/10 py-8 hover:bg-gray-50 transition-colors px-4 -mx-4">
        <div className="flex items-start justify-between gap-4 mb-4">
          <h3 className="text-2xl md:text-3xl font-bold group-hover:translate-x-2 transition-transform">
            {project.name}
          </h3>
          <ArrowUpRight className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
        </div>
        <p className="text-gray-600 leading-relaxed">
          {project.description}
        </p>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const { t } = useLanguage();
  const titleRef = useRef(null);
  const isTitleInView = useInView(titleRef, { once: true });

  return (
    <section id="work" className="py-32 px-6 lg:px-12">
      <div className="max-w-5xl mx-auto">
        <motion.h2
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isTitleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-16"
        >
          {t.projects.title}
        </motion.h2>

        <div>
          {t.projects.items.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;