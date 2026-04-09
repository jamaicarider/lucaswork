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
          details: [
            'Complete brand creation from concept to execution',
            'E-commerce website development and design',
            'Original illustration and graphic design',
            'Western-inspired streetwear aesthetic direction'
          ],
          images: [
            'https://drive.google.com/thumbnail?id=1d0rK8U1cBq5gbOc8D_PiEUlECH--_iqt&sz=w2000',
            'https://drive.google.com/thumbnail?id=1m5HnKjH_A55MZrkYV06evaOXQW0VGN_J&sz=w2000',
            'https://drive.google.com/thumbnail?id=1c_auwrOYCXWFQreXh5SBAu1TZ7xm6E9z&sz=w2000',
            'https://drive.google.com/thumbnail?id=1KVK5eYz6aMIi1PmqnIce9aNZfMU74sCQ&sz=w2000'
          ],
          link: 'https://championhorse.com.br',
          year: '2024 — Present'
        },
        {
          name: 'Trama',
          description: 'Creative Director / Product',
          details: [
            'Led creative direction for product and packaging development',
            'Built strategic visual identity aligned with product positioning',
            'Directed concept through execution with multidisciplinary team'
          ],
          images: [
            'https://drive.google.com/thumbnail?id=1lczEb5QFA1KNSANsq8ajeaALpjo37Ch4&sz=w2000',
            'https://drive.google.com/thumbnail?id=17jqeH58KKgqoaX5ldDhHLkENjOhKy-kU&sz=w2000',
            'https://drive.google.com/thumbnail?id=1BXeZH_POeGmjFbZfdBghrb1k5yjNEzUv&sz=w2000'
          ],
          link: 'https://tramabr.com.br',
          year: '2023'
        },
        {
          name: 'Beatnik Sons / TORÓ',
          description: 'Designer & Web',
          details: [
            'Created web layouts and interfaces (HTML/CSS)',
            'Developed digital campaigns and social media content',
            'Built visual identity for product lines'
          ],
          images: [
            'https://drive.google.com/thumbnail?id=1x1GvbWrdOUXzzfsTYlvAFNLyqdzcTAGf&sz=w2000',
            'https://drive.google.com/thumbnail?id=1tS4EdbbqEyRsZOZxVAy2qmBF5nxsZuDL&sz=w2000',
            'https://drive.google.com/thumbnail?id=1qw1vCACyCqDSwD_T-CwiyIQHODy1pSfq&sz=w2000',
            'https://drive.google.com/thumbnail?id=1UF-EvgXQzuFoynBB10H95hIkFvYmwdoD&sz=w2000',
            'https://drive.google.com/thumbnail?id=1loM4yWOCEwBNdkF1qEO-YGkPgGEki7Fg&sz=w2000',
            'https://drive.google.com/thumbnail?id=1ZhMc-IPQUdQscbNUb-hK8E2UWTShxaYy&sz=w2000'
          ],
          link: 'https://beatniksons.com.br',
          year: '2022 — 2023'
        },
        {
          name: 'Jovem Dionísio',
          description: 'Designer / Art Direction',
          details: [
            'Created visual identity for the band\'s debut LP',
            'Developed artistic direction and concept storytelling',
            'Collaborated with multidisciplinary creative team'
          ],
          images: [
            'https://drive.google.com/thumbnail?id=1Xg8jtt8esnxUK852A-g0jKyTCH4MvBV2&sz=w2000',
            'https://drive.google.com/thumbnail?id=1y2Rjt8kjfb8AMtQNOltBKI7daaFq5yz7&sz=w2000',
            'https://drive.google.com/thumbnail?id=1otywUva9tCUGw2EW2Y9tX2SrTT9sXaF3&sz=w2000'
          ],
          link: '#',
          year: '2024'
        },
        {
          name: 'WPN Agency',
          description: 'Junior Art Director',
          details: [
            'Worked with global brands including Kibon, Ben & Jerry\'s, and Zorba',
            'Created monthly campaigns and digital assets',
            'Strategic participation in meetings and performance analysis'
          ],
          images: [
            'https://drive.google.com/thumbnail?id=1bNxKn1o6uLXlMdXNoY_Ts7r-6EpBEt_d&sz=w2000',
            'https://drive.google.com/thumbnail?id=1bMENXsW_gAnTvRxvmAe0Mh78kTJRHRTm&sz=w2000',
            'https://drive.google.com/thumbnail?id=1B22k4bMvdxDHqca-V3eWns5lahUEvR7K&sz=w2000'
          ],
          link: '#',
          year: '2022 — 2023'
        }
      ]
    },
    footer: {
      email: 'graficolucascontato@gmail.com',
      rights: '© 2025 Lucas. All rights reserved.'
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
          description: 'Marca de roupas com identidade de marca completa, site e-commerce e ilustrações originais.',
          details: [
            'Criação completa da marca do conceito à execução',
            'Desenvolvimento e design do site e-commerce',
            'Ilustração original e design gráfico',
            'Direção estética streetwear inspirada no western'
          ],
          images: [
            'https://drive.google.com/thumbnail?id=1d0rK8U1cBq5gbOc8D_PiEUlECH--_iqt&sz=w2000',
            'https://drive.google.com/thumbnail?id=1m5HnKjH_A55MZrkYV06evaOXQW0VGN_J&sz=w2000',
            'https://drive.google.com/thumbnail?id=1c_auwrOYCXWFQreXh5SBAu1TZ7xm6E9z&sz=w2000',
            'https://drive.google.com/thumbnail?id=1KVK5eYz6aMIi1PmqnIce9aNZfMU74sCQ&sz=w2000'
          ],
          link: 'https://championhorse.com.br',
          year: '2024 — Presente'
        },
        {
          name: 'Trama',
          description: 'Diretor Criativo / Produto',
          details: [
            'Liderança criativa no desenvolvimento de embalagens',
            'Construção de identidade visual alinhada ao produto',
            'Direção do conceito até execução'
          ],
          images: [
            'https://drive.google.com/thumbnail?id=1lczEb5QFA1KNSANsq8ajeaALpjo37Ch4&sz=w2000',
            'https://drive.google.com/thumbnail?id=17jqeH58KKgqoaX5ldDhHLkENjOhKy-kU&sz=w2000',
            'https://drive.google.com/thumbnail?id=1BXeZH_POeGmjFbZfdBghrb1k5yjNEzUv&sz=w2000'
          ],
          link: 'https://tramabr.com.br',
          year: '2023'
        },
        {
          name: 'BeatnikSons / TORÓ',
          description: 'Designer & Web',
          details: [
            'Criação de layouts web (HTML/CSS)',
            'Campanhas digitais e redes sociais',
            'Desenvolvimento de identidade visual de produtos'
          ],
          images: [
            'https://drive.google.com/thumbnail?id=1x1GvbWrdOUXzzfsTYlvAFNLyqdzcTAGf&sz=w2000',
            'https://drive.google.com/thumbnail?id=1tS4EdbbqEyRsZOZxVAy2qmBF5nxsZuDL&sz=w2000',
            'https://drive.google.com/thumbnail?id=1qw1vCACyCqDSwD_T-CwiyIQHODy1pSfq&sz=w2000',
            'https://drive.google.com/thumbnail?id=1UF-EvgXQzuFoynBB10H95hIkFvYmwdoD&sz=w2000',
            'https://drive.google.com/thumbnail?id=1loM4yWOCEwBNdkF1qEO-YGkPgGEki7Fg&sz=w2000',
            'https://drive.google.com/thumbnail?id=1ZhMc-IPQUdQscbNUb-hK8E2UWTShxaYy&sz=w2000'
          ],
          link: 'https://beatniksons.com.br',
          year: '2022 — 2023'
        },
        {
          name: 'Jovem Dionísio',
          description: 'Designer / Direção de Arte',
          details: [
            'Criação da identidade visual do primeiro LP',
            'Desenvolvimento conceitual e artístico do projeto',
            'Colaboração com equipe criativa multidisciplinar'
          ],
          images: [
            'https://drive.google.com/thumbnail?id=1Xg8jtt8esnxUK852A-g0jKyTCH4MvBV2&sz=w2000',
            'https://drive.google.com/thumbnail?id=1y2Rjt8kjfb8AMtQNOltBKI7daaFq5yz7&sz=w2000',
            'https://drive.google.com/thumbnail?id=1otywUva9tCUGw2EW2Y9tX2SrTT9sXaF3&sz=w2000'
          ],
          link: '#',
          year: '2024'
        },
        {
          name: 'WPN Agency',
          description: 'Diretor de Arte Jr',
          details: [
            'Atendimento a marcas como Kibon, Ben & Jerry\'s e Zorba',
            'Criação de campanhas mensais e peças digitais',
            'Participação estratégica em reuniões e análise de performance'
          ],
          images: [
            'https://drive.google.com/thumbnail?id=1bNxKn1o6uLXlMdXNoY_Ts7r-6EpBEt_d&sz=w2000',
            'https://drive.google.com/thumbnail?id=1bMENXsW_gAnTvRxvmAe0Mh78kTJRHRTm&sz=w2000',
            'https://drive.google.com/thumbnail?id=1B22k4bMvdxDHqca-V3eWns5lahUEvR7K&sz=w2000'
          ],
          link: '#',
          year: '2022 — 2023'
        }
      ]
    },
    footer: {
      email: 'graficolucascontato@gmail.com',
      rights: '© 2025 Lucas. Todos os direitos reservados.'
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