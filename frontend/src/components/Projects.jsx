import React, { useRef, useState, useCallback } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { motion, useInView } from 'framer-motion';
import { ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';

const ImageCarousel = ({ images }) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'center' });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  React.useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi, onSelect]);

  if (images.length === 1) {
    return (
      <div className="relative w-full min-h-[400px] md:min-h-[600px] flex items-center justify-center bg-black">
        <img
          src={images[0]}
          alt="Project"
          className="max-w-full max-h-[600px] md:max-h-[800px] w-auto h-auto object-contain"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div className="relative">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {images.map((image, index) => (
            <div key={index} className="flex-[0_0_100%] min-w-0">
              <div className="relative w-full min-h-[400px] md:min-h-[600px] flex items-center justify-center bg-black">
                <img
                  src={image}
                  alt={`Slide ${index + 1}`}
                  className="max-w-full max-h-[600px] md:max-h-[800px] w-auto h-auto object-contain"
                  loading="lazy"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Buttons */}
      {images.length > 1 && (
        <>
          <button
            onClick={scrollPrev}
            className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 md:p-3 rounded-full shadow-lg transition-all z-10 touch-manipulation"
            aria-label="Previous image"
          >
            <ChevronLeft className="h-5 w-5 md:h-6 md:w-6 text-black" />
          </button>
          <button
            onClick={scrollNext}
            className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 md:p-3 rounded-full shadow-lg transition-all z-10 touch-manipulation"
            aria-label="Next image"
          >
            <ChevronRight className="h-5 w-5 md:h-6 md:w-6 text-black" />
          </button>

          {/* Dots Indicator */}
          <div className="absolute bottom-4 md:bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => emblaApi?.scrollTo(index)}
                className={`h-2 rounded-full transition-all touch-manipulation ${
                  index === selectedIndex ? 'w-8 bg-white' : 'w-2 bg-white/50'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};

const ProjectCard = ({ project, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      className="mb-20 md:mb-32 last:mb-0"
    >
      {/* Image Carousel Container */}
      <div className="relative mb-6 md:mb-8">
        <ImageCarousel images={project.images} />

        {/* Link Icon */}
        {project.link !== '#' && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute top-4 md:top-6 right-4 md:right-6 bg-white rounded-full p-2 md:p-3 hover:scale-110 transition-transform z-20 touch-manipulation"
          >
            <ExternalLink className="h-5 w-5 md:h-6 md:w-6 text-black" />
          </a>
        )}

        {/* Year Badge */}
        <div className="absolute bottom-4 md:bottom-6 left-4 md:left-6 bg-white px-3 md:px-4 py-1.5 md:py-2 text-xs md:text-sm font-medium z-20">
          {project.year}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 md:px-6">
        <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2 md:mb-4 text-white">
          {project.name}
        </h3>
        <p className="text-lg md:text-xl text-gray-400 mb-4 md:mb-6">
          {project.description}
        </p>
        
        {/* Details with bullet points */}
        {project.details && project.details.length > 0 && (
          <ul className="space-y-2 md:space-y-3">
            {project.details.map((detail, idx) => (
              <li key={idx} className="flex items-start gap-3 text-gray-300 text-base md:text-lg">
                <span className="inline-block w-1.5 h-1.5 bg-white rounded-full mt-2 flex-shrink-0" />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const { t } = useLanguage();
  const titleRef = useRef(null);
  const isTitleInView = useInView(titleRef, { once: true });

  return (
    <section id="work" className="py-20 md:py-32 px-4 md:px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          ref={titleRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isTitleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-16 md:mb-24 text-white"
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
