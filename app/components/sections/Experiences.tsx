'use client';

export default function Experiences() {
  const experiences = [
    {
      id: 1,
      title: 'Tours por el Río Ucayali',
      description: 'Recorre el majestuoso río en botes privados, observando fauna silvestre única.',
      icon: '🚣',
    },
    {
      id: 2,
      title: 'Laguna Imiría',
      description: 'Avistamiento de delfines rosados y exploración de la laguna más mística.',
      icon: '🐬',
    },
    {
      id: 3,
      title: 'Comunidades Indígenas',
      description: 'Encuentra la autenticidad de las comunidades nativas y sus tradiciones.',
      icon: '🏛️',
    },
  ];

  return (
    <section id="experiences" className="py-20 md:py-32 bg-surface">
      <div className="max-w-container mx-auto px-gutter">
        {/* Header */}
        <div className="mb-16 md:mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-river-deep mb-4 font-display">
            Para quienes Valoran
          </h2>
          <p className="text-xl text-on-surface-variant font-light">
            con la selva
          </p>
        </div>

        {/* Grid de Experiencias */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {experiences.map((exp) => (
            <div key={exp.id} className="flex flex-col">
              {/* Icon */}
              <div className="text-5xl mb-6">{exp.icon}</div>

              {/* Title */}
              <h3 className="text-2xl font-semibold text-river-deep mb-4 font-display">
                {exp.title}
              </h3>

              {/* Description */}
              <p className="text-body-md text-on-surface-variant leading-relaxed flex-grow">
                {exp.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
