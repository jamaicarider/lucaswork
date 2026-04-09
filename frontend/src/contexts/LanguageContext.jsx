import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

export const translations = {
  en: {
    nav: {
      work: 'Work',
      about: 'About',
      experience: 'Experience',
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
          name: 'SkyBlue Viagens',
          description: 'Built a scalable front-end using React, TypeScript, and MUI. Led UI/UX decisions aligned with brand direction. Delivered production-ready application via Vercel.'
        },
        {
          name: 'BC Coworking',
          description: 'Designed and developed a fully responsive platform. Improved usability and navigation across devices.'
        },
        {
          name: 'Descomplica Medicina',
          description: 'Developed the platform from scratch. Refactored architecture for scalability and maintainability.'
        },
        {
          name: 'Gasoline Speed Shop',
          description: 'Designed and optimized e-commerce experience. Focused on conversion strategy and user journey improvements.'
        }
      ]
    },
    experience: {
      title: 'Experience',
      items: [
        {
          role: 'Creative Developer & Product Designer',
          company: 'Projects',
          period: '2025 — Present',
          description: []
        },
        {
          role: 'Mid-Level Art Director & Motion Designer',
          company: 'OUTCAST Agency',
          period: '2024',
          description: [
            'Created digital campaigns for food and lifestyle brands',
            'Produced high-performing video and social media content',
            'Delivered creative assets for product launches and events'
          ]
        },
        {
          role: 'Creative Director / Product',
          company: 'Trama',
          period: '2023',
          description: [
            'Led end-to-end creative direction for product and packaging',
            'Built strategic visual identities aligned with positioning',
            'Translated business goals into design execution'
          ]
        },
        {
          role: 'Junior Art Director',
          company: 'WPN Agency',
          period: '2022 – 2023',
          description: [
            'Worked with global brands including Kibon and Ben & Jerry\'s',
            'Designed recurring campaign assets and digital experiences',
            'Contributed to performance-driven creative decisions'
          ]
        },
        {
          role: 'Designer (Art Direction)',
          company: 'Jovem Dionísio',
          period: '2024',
          description: [
            'Created the visual identity for the band\'s debut LP',
            'Developed artistic direction and concept storytelling'
          ]
        },
        {
          role: 'Designer & Web',
          company: 'BeatnikSons / TORÓ',
          period: '2022 – 2023',
          description: [
            'Designed and coded web interfaces (HTML/CSS)',
            'Created digital campaigns and brand assets'
          ]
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
      experience: 'Experiência',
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
          name: 'SkyBlue Viagens',
          description: 'Construí um front-end escalável usando React, TypeScript e MUI. Liderei decisões de UI/UX alinhadas com a direção da marca. Entreguei aplicação pronta para produção via Vercel.'
        },
        {
          name: 'BC Coworking',
          description: 'Projetei e desenvolvi uma plataforma totalmente responsiva. Melhorei a usabilidade e navegação em todos os dispositivos.'
        },
        {
          name: 'Descomplica Medicina',
          description: 'Desenvolvi a plataforma do zero. Refatorei a arquitetura para escalabilidade e manutenibilidade.'
        },
        {
          name: 'Gasoline Speed Shop',
          description: 'Projetei e otimizei a experiência de e-commerce. Foco em estratégia de conversão e melhorias na jornada do usuário.'
        }
      ]
    },
    experience: {
      title: 'Experiência',
      items: [
        {
          role: 'Desenvolvedor Criativo & Designer de Produto',
          company: 'Projetos',
          period: '2025 — Presente',
          description: []
        },
        {
          role: 'Diretor de Arte & Motion Designer Pleno',
          company: 'OUTCAST Agency',
          period: '2024',
          description: [
            'Criei campanhas digitais para marcas de alimentação e lifestyle',
            'Produzi conteúdo de vídeo e redes sociais de alto desempenho',
            'Entreguei assets criativos para lançamentos de produtos e eventos'
          ]
        },
        {
          role: 'Diretor Criativo / Produto',
          company: 'Trama',
          period: '2023',
          description: [
            'Liderei direção criativa end-to-end para produto e embalagem',
            'Construí identidades visuais estratégicas alinhadas com posicionamento',
            'Traduzi objetivos de negócio em execução de design'
          ]
        },
        {
          role: 'Diretor de Arte Júnior',
          company: 'WPN Agency',
          period: '2022 – 2023',
          description: [
            'Trabalhei com marcas globais incluindo Kibon e Ben & Jerry\'s',
            'Projetei assets de campanha recorrentes e experiências digitais',
            'Contribuí para decisões criativas orientadas por performance'
          ]
        },
        {
          role: 'Designer (Direção de Arte)',
          company: 'Jovem Dionísio',
          period: '2024',
          description: [
            'Criei a identidade visual para o LP de estreia da banda',
            'Desenvolvi direção artística e narrativa conceitual'
          ]
        },
        {
          role: 'Designer & Web',
          company: 'BeatnikSons / TORÓ',
          period: '2022 – 2023',
          description: [
            'Projetei e codifiquei interfaces web (HTML/CSS)',
            'Criei campanhas digitais e assets de marca'
          ]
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