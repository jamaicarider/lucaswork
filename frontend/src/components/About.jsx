import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const About = () => {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-32 px-6 lg:px-12 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">{t.about.title}</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              {t.about.text}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative aspect-square bg-gradient-to-br from-gray-200 to-gray-300 rounded-sm overflow-hidden"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-48 h-48 border-2 border-black/10 rounded-full" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;