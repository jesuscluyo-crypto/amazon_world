'use client';

import { useState, useEffect } from 'react';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      text: 'Una experiencia que transformó mi vida. La conexión con la naturaleza fue profunda y auténtica.',
      author: 'María González',
      role: 'Viajera',
    },
    {
      text: 'Los guías son expertos apasionados que comparten sabiduría ancestral con respeto genuino.',
      author: 'Carlos Mendez',
      role: 'Fotógrafo',
    },
    {
      text: 'El compromiso con la sostenibilidad es evidente en cada detalle de sus operaciones.',
      author: 'Sofía Rodríguez',
      role: 'Ecologista',
    },
    {
      text: 'Fue exactamente lo que necesitaba. Una pausa para reconectarme con lo importante.',
      author: 'David Torres',
      role: 'Ejecutivo',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-section-gap px-6 md:px-16 bg-surface-bright">
      <div className="max-w-container-max mx-auto">
        {/* Header */}
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <span className="font-label-upper text-primary uppercase mb-4 block tracking-widest">
            • Testimonios
          </span>
          <h2 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary leading-tight">
            Historias que transforman <span className="italic font-light">vidas.</span>
          </h2>
        </div>

        {/* Testimonial Card */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="font-body-lg text-body-lg text-on-surface-variant italic mb-8 leading-relaxed">
            &quot;{testimonials[activeIndex].text}&quot;
          </p>
          <p className="font-headline-sm text-primary mb-2">{testimonials[activeIndex].author}</p>
          <p className="font-button-text text-secondary">{testimonials[activeIndex].role}</p>
        </div>

        {/* Navigation Dots */}
        <div className="flex gap-3 justify-center">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`transition-all duration-300 rounded-full ${
                idx === activeIndex ? 'w-8 h-2 bg-primary' : 'w-2 h-2 bg-outline-variant hover:bg-primary/30'
              }`}
              aria-label={`Go to testimonial ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
