import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

export const translations = {
  en: {
    nav: {
      work: 'Work',
      about: 'About',
      contact: 'Contact',
      translate: 'Translate PT-BR'
    },
    hero: {
      headline: 'Creative Developer and Product Designer blending engineering, design, and business strategy to build high-impact digital experiences.',
      subtext: 'Strong background in React, TypeScript, and scalable front-end architecture, combined with expertise in art direction, branding, and motion design.'
    },
    about: {
      title: 'About',
      text: 'Proven ability to operate across the full product lifecycle — from concept and UX strategy to development and launch — in fast-paced, agile environments.'
    },
    projects: {
      title: 'Selected Projects',
      items: [
        {
          name: 'Champion Horse',
          description: 'Clothing brand with complete brand identity, e-commerce website, and original illustrations. Western-inspired streetwear aesthetic.',
          image: 'https://images.unsplash.com/photo-1678721938524-1a3ee398de2a',
          link: 'https://championhorse.com.br',
          year: '2024 — Present'
        },
        {
          name: 'Trama',
          description: 'Premium knitwear brand specializing in timeless, exclusive pieces. Led creative direction for product and packaging design.',
          image: 'https://images.unsplash.com/photo-1705201968175-6d9b2ecf23c0',
          link: 'https://tramabr.com.br',
          year: '2023'
        },
        {
          name: 'Beatnik Sons',
          description: 'High-end leather goods brand. Designed and developed web interfaces, created digital campaigns and brand assets.',
          image: 'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3',
          link: 'https://beatniksons.com.br',
          year: '2022 — 2023'
        },
        {
          name: 'Jovem Dionísio',
          description: 'Visual identity and artistic direction for the band\'s debut LP. Developed concept storytelling and album artwork.',
          image: 'https://images.unsplash.com/photo-1512608121467-72931bf816c0',
          link: '#',
          year: '2024'
        },
        {
          name: 'WPN Agency',
          description: 'Creative campaigns for global brands including Kibon and Ben & Jerry\'s. Art direction and performance-driven design.',
          image: 'https://images.unsplash.com/photo-1726594699522-d7c2f5459f52',
          link: '#',
          year: '2022 — 2023'
        }
      ]
    },
    footer: {
      email: 'hello@lucas.studio',
      rights: '© 2025 Lucas Studio. All rights reserved.'
    }
  },
  pt: {
    nav: {
      work: 'Trabalhos',
      about: 'Sobre',
      contact: 'Contato',
      translate: 'Translate EN'
    },
    hero: {
      headline: 'Desenvolvedor Criativo e Designer de Produto unindo engenharia, design e estratégia de negócios para construir experiências digitais de alto impacto.',
      subtext: 'Forte experiência em React, TypeScript e arquitetura front-end escalável, combinada com expertise em direção de arte, branding e motion design.'
    },
    about: {
      title: 'Sobre',
      text: 'Capacidade comprovada de operar em todo o ciclo de vida do produto — desde o conceito e estratégia de UX até o desenvolvimento e lançamento — em ambientes ágeis e acelerados.'
    },
    projects: {
      title: 'Projetos Selecionados',
      items: [
        {
          name: 'Champion Horse',
          description: 'Marca de roupas com identidade de marca completa, site e-commerce e ilustrações originais. Estética streetwear inspirada no western.',
          image: 'https://images.unsplash.com/photo-1678721938524-1a3ee398de2a',
          link: 'https://championhorse.com.br',
          year: '2024 — Presente'
        },
        {
          name: 'Trama',
          description: 'Marca premium de tricô especializada em peças atemporais e exclusivas. Liderei direção criativa para produto e embalagem.',
          image: 'https://images.unsplash.com/photo-1705201968175-6d9b2ecf23c0',
          link: 'https://tramabr.com.br',
          year: '2023'
        },
        {
          name: 'Beatnik Sons',
          description: 'Marca high-end de artigos em couro. Projetei e desenvolvi interfaces web, criei campanhas digitais e assets de marca.',
          image: 'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3',
          link: 'https://beatniksons.com.br',
          year: '2022 — 2023'
        },
        {
          name: 'Jovem Dionísio',
          description: 'Identidade visual e direção artística para o LP de estreia da banda. Desenvolvi narrativa conceitual e arte do álbum.',
          image: 'https://images.unsplash.com/photo-1512608121467-72931bf816c0',
          link: '#',
          year: '2024'
        },
        {
          name: 'WPN Agency',
          description: 'Campanhas criativas para marcas globais incluindo Kibon e Ben & Jerry\'s. Direção de arte e design orientado por performance.',
          image: 'https://images.unsplash.com/photo-1726594699522-d7c2f5459f52',
          link: '#',
          year: '2022 — 2023'
        }
      ]
    },
    footer: {
      email: 'ola@lucas.studio',
      rights: '© 2025 Lucas Studio. Todos os direitos reservados.'
    }
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'pt' : 'en');
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};