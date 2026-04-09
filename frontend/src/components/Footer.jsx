import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Instagram, Linkedin, Dribbble, Mail } from 'lucide-react';

const Footer = () => {
  const { t } = useLanguage();

  const socialLinks = [
    { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
    { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: Dribbble, href: 'https://dribbble.com', label: 'Behance' },
  ];

  return (
    <footer id="contact" className="py-20 px-6 lg:px-12 border-t border-white/10 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 mb-12">
          {/* Contact */}
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-4 uppercase tracking-wider">
              Get in Touch
            </h3>
            <a
              href="mailto:graficolucascontato@gmail.com"
              className="text-2xl md:text-3xl font-bold text-white hover:opacity-60 transition-opacity inline-flex items-center gap-2"
            >
              <Mail className="h-6 w-6" />
              graficolucascontato@gmail.com
            </a>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-sm font-medium text-gray-500 mb-4 uppercase tracking-wider">
              Follow
            </h3>
            <div className="flex gap-6">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:opacity-60 transition-opacity"
                  aria-label={social.label}
                >
                  <social.icon className="h-6 w-6" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">{t.footer.rights}</p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-sm font-medium text-white hover:opacity-60 transition-opacity"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;