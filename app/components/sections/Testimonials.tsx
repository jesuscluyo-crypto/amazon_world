'use client';

export default function Testimonials() {
  const testimonials = [
    {
      text: 'Una experiencia que transformó mi vida. La conexión con la naturaleza fue profunda y auténtica. Los guías son expertos y atentos a cada detalle.',
      author: 'María González',
      location: 'Lima, Perú',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80&auto=format&fit=crop',
      rating: 5,
    },
    {
      text: 'Los guías son expertos apasionados que comparten sabiduría ancestral con respeto genuino. Superó todas mis expectativas.',
      author: 'Carlos Mendez',
      location: 'Buenos Aires, Argentina',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80&auto=format&fit=crop',
      rating: 5,
    },
    {
      text: 'El compromiso con la sostenibilidad es evidente en cada detalle de sus operaciones. Una compañía que realmente se preocupa.',
      author: 'Sofía Rodríguez',
      location: 'Bogotá, Colombia',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80&auto=format&fit=crop',
      rating: 5,
    },
    {
      text: 'Fue exactamente lo que necesitaba. Una pausa para reconectarme con lo importante y la naturaleza en su forma más pura.',
      author: 'David Torres',
      location: 'Santiago, Chile',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80&auto=format&fit=crop',
      rating: 5,
    },
  ];

  return (
    <section className="py-section-gap px-6 md:px-16 bg-surface">
      <div className="max-w-container-max mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="font-label-upper text-primary uppercase mb-4 block tracking-widest">
            • TESTIMONIALES
          </span>
          <h2 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary leading-tight">
            Happy clients <span className="italic font-light">observation</span>
          </h2>
        </div>

        {/* Grid de Testimonios */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, idx) => (
            <div
              key={idx}
              className="bg-surface-container-low rounded-3xl p-8 flex flex-col"
            >
              {/* Top: Image + Quote */}
              <div className="flex gap-6 mb-6">
                {/* Image */}
                <img
                  src={testimonial.image}
                  alt={testimonial.author}
                  className="w-20 h-20 rounded-3xl object-cover flex-shrink-0"
                />

                {/* Quote Box */}
                <div className="flex-1">
                  {/* Rating */}
                  <div className="flex gap-1 mb-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-lg">
                        ⭐
                      </span>
                    ))}
                  </div>
                  {/* Quote start */}
                  <p className="text-sm text-on-surface-variant leading-relaxed">
                    &quot;{testimonial.text}&quot;
                  </p>
                </div>
              </div>

              {/* Bottom: Name + Location */}
              <div className="border-t border-outline-variant/20 pt-4">
                <p className="font-headline-sm text-primary mb-1">{testimonial.author}</p>
                <p className="font-button-text text-secondary">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
