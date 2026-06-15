'use client';

export default function Experiences() {
  const adventures = [
    {
      id: 1,
      title: 'Laguna de los Milagros',
      description:
        'Navega por aguas místicas rodeado de una biodiversidad sin igual. Una experiencia sensorial entre el canto de aves y el aroma de la selva virgen.',
      tag: 'Expedición',
      image:
        'https://images.unsplash.com/photo-1769794305664-cfb57957246f?w=1000&q=80&auto=format&fit=crop',
      featured: true,
    },
    {
      id: 2,
      title: 'Cultura Viva',
      description: 'Conexión genuina con comunidades Shipibo-Konibo y sus tradiciones milenarias.',
      tag: 'Cultura',
      image:
        'https://images.unsplash.com/photo-1764620757878-742dc20d4e43?w=600&q=80&auto=format&fit=crop',
    },
    {
      id: 3,
      title: 'Ruta de Biodiversidad',
      description: 'Avistamiento de fauna exótica en su hábitat natural, guiado por expertos rastreadores certificados.',
      tag: 'Naturaleza',
      image:
        'https://images.unsplash.com/photo-1470114716159-e389f8712fda?w=600&q=80&auto=format&fit=crop',
    },
    {
      id: 4,
      title: 'Fotografía de Naturaleza',
      description: 'Captura la esencia del Ucayali con guías fotográficos profesionales y óptica de última generación.',
      tag: 'Arte',
      image:
        'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&q=80&auto=format&fit=crop',
    },
  ];

  return (
    <section id="aventuras" className="py-section-gap px-6 md:px-16 bg-surface">
      <div className="max-w-container-max mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="font-label-upper text-primary uppercase mb-4 block tracking-widest">
            Aventuras Destacadas
          </span>
          <h2 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary max-w-4xl mx-auto leading-tight">
            Diseñando para el <span className="italic font-light">futuro Eco.</span>
          </h2>
        </div>

        {/* Featured Adventure */}
        <div className="bg-surface-container-low rounded-3xl overflow-hidden mb-6 flex flex-col md:flex-row">
          <div className="md:w-2/3 h-64 md:h-80 overflow-hidden">
            <img
              alt={adventures[0].title}
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              src={adventures[0].image}
            />
          </div>
          <div className="md:w-1/3 p-8 flex flex-col justify-center">
            <span className="font-label-upper text-primary text-10px mb-4 block uppercase tracking-widest">
              {adventures[0].tag}
            </span>
            <h3 className="font-headline-md text-primary mb-6">{adventures[0].title}</h3>
            <p className="text-secondary text-body-md leading-relaxed mb-8">{adventures[0].description}</p>
          </div>
        </div>

        {/* Grid Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {adventures.slice(1).map((adventure) => (
            <div key={adventure.id} className="bg-surface-container-low rounded-3xl overflow-hidden flex flex-col">
              <div className="h-64 overflow-hidden">
                <img alt={adventure.title} className="w-full h-full object-cover" src={adventure.image} />
              </div>
              <div className="p-8 flex-grow">
                <h4 className="font-headline-sm text-primary mb-4">{adventure.title}</h4>
                <p className="text-secondary text-sm leading-relaxed">{adventure.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
