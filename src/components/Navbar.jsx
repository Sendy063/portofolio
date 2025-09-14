import React, { useState, useEffect } from 'react';

function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'glass-effect shadow-lg' : 'bg-transparent'
    }`}>
      <div className="container-max px-4 py-4">
        <div className="flex justify-between items-center">
          <div className="text-2xl font-bold gradient-text cursor-pointer" onClick={() => scrollToSection('hero')}>
            Portofolio
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            <button
              onClick={() => scrollToSection('hero')}
              className="text-secondary text-white hover:text-primary transition-colors duration-300 font-medium"
            >
              Beranda
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="text-secondary text-white hover:text-primary transition-colors duration-300 font-medium"
            >
              Tentang
            </button>
            <button
              onClick={() => scrollToSection('projects')}
              className="text-secondary text-white hover:text-primary transition-colors duration-300 font-medium"
            >
              Proyek
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="text-secondary text-white hover:text-primary transition-colors duration-300 font-medium"
            >
              Kontak
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-secondary hover:text-primary transition-colors duration-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-secondary/30">
            <div className="flex flex-col space-y-4 pt-4">
              <button
                onClick={() => scrollToSection('hero')}
                className="text-left text-secondary hover:text-primary transition-colors duration-300 font-medium"
              >
                Beranda
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="text-left text-secondary hover:text-primary transition-colors duration-300 font-medium"
              >
                Tentang
              </button>
              <button
                onClick={() => scrollToSection('projects')}
                className="text-left text-secondary hover:text-primary transition-colors duration-300 font-medium"
              >
                Proyek
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="text-left text-secondary hover:text-primary transition-colors duration-300 font-medium"
              >
                Kontak
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
