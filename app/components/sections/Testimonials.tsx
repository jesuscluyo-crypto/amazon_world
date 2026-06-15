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
    <section id="testimonials" className="py-20 md:py-32 bg-white">
      <div className="max-w-container mx-auto px-gutter">
        {/* Header */}
        <h2 className="text-4xl md:text-5xl font-bold text-river-deep text-center mb-16 md:mb-20 font-display">
          Lo que dicen nuestros clientes
        </h2>

        {/* Testimonial */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="text-xl md:text-2xl text-on-surface-variant italic mb-8 leading-relaxed font-light">
            &quot;{testimonials[activeIndex].text}&quot;
          </p>
          <p className="text-lg font-semibold text-river-deep mb-2">
            {testimonials[activeIndex].author}
          </p>
          <p className="text-body-md text-tertiary font-medium">
            {testimonials[activeIndex].role}
          </p>
        </div>

        {/* Navigation Dots */}
        <div className="flex gap-3 justify-center">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`transition-all duration-300 rounded-full ${
                idx === activeIndex
                  ? 'w-8 h-2 bg-river-deep'
                  : 'w-2 h-2 bg-outline-variant hover:bg-river-deep/30'
              }`}
              aria-label={`Go to testimonial ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
