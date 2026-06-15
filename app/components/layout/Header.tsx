'use client';

import { useState } from 'react';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileOpen(false);
  };

  const navItems = [
    { label: 'Inicio', id: 'hero' },
    { label: 'Experiencias', id: 'experiences' },
    { label: 'Sobre Nosotros', id: 'about' },
    { label: 'Contacto', id: 'contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 h-[72px] backdrop-blur-sm bg-surface-glass border-b border-surface-container-high z-50">
      <div className="max-w-container mx-auto px-gutter h-full flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => scrollToSection('hero')}
          className="font-headline text-xl font-bold text-river-deep hover:text-primary-700 transition-colors"
        >
          Amazon World
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="text-on-surface hover:text-tertiary transition-colors font-sans text-body-md border-b-2 border-transparent hover:border-tertiary pb-1"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-on-surface hover:text-river-deep transition-colors p-2"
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
      </div>

      {/* Mobile Navigation Menu */}
      {mobileOpen && (
        <nav className="md:hidden absolute top-full left-0 right-0 bg-surface-glass border-b border-surface-container-high backdrop-blur-sm">
          <div className="max-w-container mx-auto px-gutter py-4 flex flex-col gap-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-on-surface hover:text-tertiary transition-colors text-body-md text-left py-2"
              >
                {item.label}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
