import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-[#063a7c] text-white fixed w-full top-0 z-50 shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center space-x-3 hover:opacity-80 transition-opacity duration-300"
          >
            <img 
              src="https://i.ibb.co/cSFD9qDp/nova-logo-ATUIALIZADA.png" 
              alt="Canellas Rinaldi Advocacia" 
              className="h-10 w-auto"
            />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <button 
              onClick={() => scrollToSection('historia')}
              className="text-white hover:text-blue-200 transition-colors duration-300 text-lg font-medium"
            >
              História
            </button>
            <button 
              onClick={() => scrollToSection('equipe')}
              className="text-white hover:text-blue-200 transition-colors duration-300 text-lg font-medium"
            >
              Equipe
            </button>
            <button 
              onClick={() => scrollToSection('areas-atuacao')}
              className="text-white hover:text-blue-200 transition-colors duration-300 text-lg font-medium"
            >
              Áreas de Atuação
            </button>
            <button 
              onClick={() => scrollToSection('depoimentos')}
              className="text-white hover:text-blue-200 transition-colors duration-300 text-lg font-medium"
            >
              Depoimentos
            </button>
            <button 
              onClick={() => scrollToSection('contato')}
              className="text-white hover:text-blue-200 transition-colors duration-300 text-lg font-medium"
            >
              Contato
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-blue-600 pt-4">
            <div className="flex flex-col space-y-3">
              <button 
                onClick={() => scrollToSection('historia')}
                className="text-white hover:text-blue-200 transition-colors duration-300 text-lg font-medium text-left"
              >
                História
              </button>
              <button 
                onClick={() => scrollToSection('equipe')}
                className="text-white hover:text-blue-200 transition-colors duration-300 text-lg font-medium text-left"
              >
                Equipe
              </button>
              <button 
                onClick={() => scrollToSection('areas-atuacao')}
                className="text-white hover:text-blue-200 transition-colors duration-300 text-lg font-medium text-left"
              >
                Áreas de Atuação
              </button>
              <button 
                onClick={() => scrollToSection('depoimentos')}
                className="text-white hover:text-blue-200 transition-colors duration-300 text-lg font-medium text-left"
              >
                Depoimentos
              </button>
              <button 
                onClick={() => scrollToSection('contato')}
                className="text-white hover:text-blue-200 transition-colors duration-300 text-lg font-medium text-left"
              >
                Contato
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;