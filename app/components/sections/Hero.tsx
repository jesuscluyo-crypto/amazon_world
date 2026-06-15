'use client';

import { useEffect, useState } from 'react';

export default function Hero() {
  const [reveal, setReveal] = useState(false);

  useEffect(() => {
    setReveal(true);
  }, []);

  const scrollToSection = (sectionId: string) => {
    if (typeof window === 'undefined') return;
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="inicio"
      className="relative h-screen flex items-center justify-center overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: `url('https://lh3.googleusercontent.com/aida/AP1WRLsb_9zX8NwA0J4QWddfsfKOyDyG9Pi-HCupd5tW4lQE9fXqZXalE6ArouSJU23htjax7NImc51liP3lVMseMVCmKhtzsrFJT-VwnSuVa73AMy8Hp2aSAXgAbIN1f_PHdwsCd73ZQoOtEsr0g0i813HH7Tf0IqWEURF74VjhS5jzs0hdHZuwb1TWs9qSKUTfmhb6EzDlelBPNtmlmxOJZ8nGKsroMoK4T592SnMOlynuY5h2uUWmlVg1d-8')`,
      }}
    >
      {/* Overlay with gradient */}
      <div className="absolute inset-0 bg-black/40 bg-gradient-to-b from-black/60 via-transparent to-black/60"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Label */}
        <div className={`transition-all duration-700 ${reveal ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block text-12px font-bold uppercase tracking-widest text-primary-fixed mb-6 px-4 py-1.5 border border-white/20 rounded-full bg-white/5 backdrop-blur-sm">
            Experiencias Inmersivas
          </span>
        </div>

        {/* Main Heading */}
        <h1
          className={`font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-white mb-8 transition-all duration-700 ${
            reveal ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '200ms' }}
        >
          Pucallpa no se visita, <span className="italic font-light text-primary-fixed-dim">se vive</span>
        </h1>

        {/* Description */}
        <p
          className={`font-body-lg text-body-lg text-river-mist mb-12 max-w-2xl mx-auto opacity-90 transition-all duration-700 ${
            reveal ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '400ms' }}
        >
          Pioneros en ecoturismo y experiencias auténticas en la Amazonía peruana. Más de 30 años conectando al mundo
          con la esencia del Ucayali.
        </p>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row gap-6 justify-center transition-all duration-700 ${
            reveal ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ transitionDelay: '600ms' }}
        >
          <button
            onClick={() => scrollToSection('aventuras')}
            className="bg-white text-primary px-10 py-5 rounded-full font-button-text transition-all duration-300 hover:scale-105 hover:shadow-lg active:scale-95 flex items-center justify-center gap-3"
          >
            Descubre la Selva
            <span>→</span>
          </button>
          <button
            onClick={() => scrollToSection('nosotros')}
            className="bg-transparent border border-white/30 text-white backdrop-blur-md px-10 py-5 rounded-full font-button-text hover:bg-white/10 transition-colors"
          >
            Conócenos
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-10px uppercase tracking-widest font-bold">Scroll</span>
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
}
