import React, { useRef } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { motion, useInView } from 'framer-motion';

const ExperienceItem = ({ item, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative pl-8 pb-16 border-l-2 border-black/10 last:pb-0"
    >
      <div className="absolute left-0 top-0 w-4 h-4 -ml-[9px] bg-black rounded-full" />
      
      <div className="mb-2">
        <h3 className="text-xl md:text-2xl font-bold mb-1">{item.role}</h3>
        <p className="text-lg font-medium text-gray-700">{item.company}</p>
        <p className="text-sm text-gray-500 mt-1">{item.period}</p>
      </div>

      {item.description.length > 0 && (
        <ul className="mt-4 space-y-2">
          {item.description.map((desc, idx) => (
            <li key={idx} className="text-gray-600 leading-relaxed flex items-start gap-2">
              <span className="inline-block w-1.5 h-1.5 bg-black rounded-full mt-2 flex-shrink-0" />
              <span>{desc}</span>
            </li>
          ))}
        </ul>
      )}
    </motion.div>
  );
};

const Experience = () => {
  const { t } = useLanguage();
  const titleRef = useRef(null);
  const isTitleInView = useInView(titleRef, { once: true });

  return (
    <section id="experience" className="py-32 px-6 lg:px-12 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isTitleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold mb-16"
        >
          {t.experience.title}
        </motion.h2>

        <div>
          {t.experience.items.map((item, index) => (
            <ExperienceItem key={index} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;