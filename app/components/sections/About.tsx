'use client';

export default function About() {
  const pillars = [
    {
      title: 'Experiencias Auténticas',
      description: 'Diseñadas para reconectar con la naturaleza y la sabiduría ancestral amazónica.',
    },
    {
      title: 'Turismo Responsable',
      description: 'Cada experiencia beneficia directamente a comunidades locales y ecosistemas.',
    },
    {
      title: '30 Años de Legado',
      description: 'Pioneros del turismo sostenible en la Amazonía peruana desde 1995.',
    },
  ];

  return (
    <section id="about" className="py-20 md:py-32 bg-white">
      <div className="max-w-container mx-auto px-gutter">
        {/* 3 Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
          {pillars.map((pillar, idx) => (
            <div key={idx} className="flex flex-col">
              <h3 className="text-2xl font-semibold text-river-deep mb-4 font-display">
                {pillar.title}
              </h3>
              <p className="text-body-md text-on-surface-variant leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
