'use client';

export default function WhyChooseUs() {
  const reasons = [
    {
      title: 'Expertos con Pasión',
      description: 'Nuestros guías combinan experiencia profesional con amor genuino por la Amazonía.',
    },
    {
      title: 'Sostenibilidad Real',
      description: 'Cada experiencia contribuye a la protección de bosques y comunidades locales.',
    },
    {
      title: 'Garantizado',
      description: 'Miles de viajeros regresan con perspectivas nuevas sobre naturaleza y vida.',
    },
  ];

  return (
    <section id="why-us" className="py-20 md:py-32 bg-surface">
      <div className="max-w-container mx-auto px-gutter">
        {/* Header */}
        <h2 className="text-4xl md:text-5xl font-bold text-river-deep mb-16 md:mb-20 font-display">
          Brindamos para el viajero con aventura
        </h2>

        {/* 3 Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
          {reasons.map((reason, idx) => (
            <div key={idx}>
              <h3 className="text-2xl font-semibold text-river-deep mb-3 font-display">
                {reason.title}
              </h3>
              <p className="text-body-md text-on-surface-variant leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
