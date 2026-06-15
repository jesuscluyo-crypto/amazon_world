'use client';

import { useEffect, useState } from 'react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 w-full h-20 flex justify-between items-center px-6 md:px-16 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-surface/95 backdrop-blur-xl border-b border-primary/20'
          : 'bg-gradient-to-b from-black/40 to-transparent'
      }`}
      id="main-header"
    >
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
          <span className="text-white text-xl">🌿</span>
        </div>
        <button
          onClick={() => scrollToSection('inicio')}
          className={`font-display-lg text-2xl tracking-tight font-bold hover:opacity-80 transition-colors ${
            scrolled ? 'text-primary' : 'text-white'
          }`}
          aria-label="Amazon World - Ir al inicio"
        >
          Amazon World
        </button>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex gap-10 font-button-text text-button-text uppercase tracking-widest text-11px">
        <button
          onClick={() => scrollToSection('inicio')}
          className={`transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-accent after:transition-all after:duration-300 hover:after:w-full ${
            scrolled ? 'text-primary hover:text-secondary' : 'text-white hover:text-white/80'
          }`}
          aria-label="Ir a Inicio"
        >
          Inicio
        </button>
        <button
          onClick={() => scrollToSection('nosotros')}
          className={`transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-accent after:transition-all after:duration-300 hover:after:w-full ${
            scrolled ? 'text-secondary hover:text-primary' : 'text-white/80 hover:text-white'
          }`}
          aria-label="Ir a Nosotros"
        >
          Nosotros
        </button>
        <button
          onClick={() => scrollToSection('aventuras')}
          className={`transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-accent after:transition-all after:duration-300 hover:after:w-full ${
            scrolled ? 'text-secondary hover:text-primary' : 'text-white/80 hover:text-white'
          }`}
          aria-label="Ir a Nuestras aventuras"
        >
          Nuestras aventuras
        </button>
      </nav>

      {/* CTA Button - WhatsApp - Always Filled */}
      <a
        href="https://wa.me/?text=Hola%20Amazon%20World%2C%20me%20gustaría%20obtener%20más%20información%20sobre%20las%20experiencias"
        target="_blank"
        rel="noopener noreferrer"
        className={`h-10 px-7 rounded-full font-button-text text-sm transition-all duration-300 active:scale-95 hidden md:flex items-center focus:outline-none focus:ring-2 focus:ring-offset-2 ${
          scrolled
            ? 'bg-accent text-white hover:bg-orange-600 focus:ring-accent'
            : 'bg-white text-primary hover:bg-white/90 focus:ring-white'
        }`}
        aria-label="Contactar asesor por WhatsApp"
      >
        Contactar Asesor
      </a>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileOpen(!mobileOpen)}
        className="md:hidden text-primary hover:text-primary-700 transition-colors p-2"
        aria-label="Toggle menu"
      >
        {mobileOpen ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        )}
      </button>

      {/* Mobile Navigation */}
      {mobileOpen && (
        <nav className="md:hidden absolute top-full left-0 right-0 bg-surface/95 backdrop-blur-md border-b border-outline-variant/20">
          <div className="px-6 py-4 flex flex-col gap-4">
            <button onClick={() => scrollToSection('inicio')} className="text-primary hover:text-primary-700 text-left">
              Inicio
            </button>
            <button onClick={() => scrollToSection('nosotros')} className="text-secondary hover:text-primary text-left">
              Nosotros
            </button>
            <button
              onClick={() => scrollToSection('aventuras')}
              className="text-secondary hover:text-primary text-left"
            >
              Nuestras aventuras
            </button>
            <a
              href="https://wa.me/?text=Hola%20Amazon%20World%2C%20me%20gustaría%20obtener%20más%20información%20sobre%20las%20experiencias"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-white px-6 py-2 rounded-full text-center w-full block hover:bg-primary-900 transition-colors"
            >
              Contactar Asesor
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
