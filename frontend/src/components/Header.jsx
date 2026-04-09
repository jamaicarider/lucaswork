import React, { useState, useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from './ui/button';
import { Languages } from 'lucide-react';

const Header = () => {
  const { t, toggleLanguage } = useLanguage();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 backdrop-blur-md shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-2xl font-bold tracking-tight hover:opacity-70 transition-opacity"
          >
            Lucas Studio
          </button>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('work')}
              className="text-sm font-medium hover:opacity-60 transition-opacity"
            >
              {t.nav.work}
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="text-sm font-medium hover:opacity-60 transition-opacity"
            >
              {t.nav.about}
            </button>
            <button
              onClick={() => scrollToSection('experience')}
              className="text-sm font-medium hover:opacity-60 transition-opacity"
            >
              {t.nav.experience}
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-sm font-medium hover:opacity-60 transition-opacity"
            >
              {t.nav.contact}
            </button>
          </nav>

          {/* Translate Button */}
          <Button
            onClick={toggleLanguage}
            variant="outline"
            size="sm"
            className="gap-2 border-black hover:bg-black hover:text-white transition-colors"
          >
            <Languages className="h-4 w-4" />
            <span className="hidden sm:inline">{t.nav.translate}</span>
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;