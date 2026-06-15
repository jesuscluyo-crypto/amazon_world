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
        'https://lh3.googleusercontent.com/aida/AP1WRLsowt059f_sM3TC7elaB9kI_s8AkJYfpMK0JtGks-TEYRI0qzUFtL3_fMDmlblK7n0AzSEW-PF8sTMua7jOGVGXsQndlxNvKWvgLdotyboiCEGKfl0CILPu2VtH_Yn-5XCsd7tlJIBSGShmxM5G_mSx5tLFMlKTkzYrGv_BSimx-GgXpXyPcl2h2mI-aWaQ72hbpUNPQOw41aDmwKkGqfZQhO3Ir1_szkUPrzHsVYTLKCZE1XdFvALrLq0',
      featured: true,
    },
    {
      id: 2,
      title: 'Cultura Viva',
      description: 'Conexión genuina con comunidades Shipibo-Konibo y sus tradiciones milenarias.',
      tag: 'Cultura',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuA23WjHeCaAn383IEsVL1zuQBGTsx4Ui2zoZDoi63bQLKMBs2Tlc0Yvp19dVnIYQq_sgAPRMz2dQQgO3U7SZmWucL_y4BLBB305sIDayGvcPL-rDPk5qt7Uzkp89Kug8JZYOyFYSOhh53DKeNYSrehTH6JArDr433FEP7m3Hh7p77Raj1rrPrTLE6zEACSlvdkZ4BdpVds-Vq6GHV4dp-6mJu42x4_p1DctRabvmI_eqQ4Z2yc7u6o-0CpftzHojy1PMIxKFNbV98Y',
    },
    {
      id: 3,
      title: 'Ruta de Biodiversidad',
      description: 'Avistamiento de fauna exótica en su hábitat natural, guiado por expertos rastreadores certificados.',
      tag: 'Naturaleza',
      image:
        'https://lh3.googleusercontent.com/aida/AP1WRLsb_9zX8NwA0J4QWddfsfKOyDyG9Pi-HCupd5tW4lQE9fXqZXalE6ArouSJU23htjax7NImc51liP3lVMseMVCmKhtzsrFJT-VwnSuVa73AMy8Hp2aSAXgAbIN1f_PHdwsCd73ZQoOtEsr0g0i813HH7Tf0IqWEURF74VjhS5jzs0hdHZuwb1TWs9qSKUTfmhb6EzDlelBPNtmlmxOJZ8nGKsroMoK4T592SnMOlynuY5h2uUWmlVg1d-8',
    },
    {
      id: 4,
      title: 'Fotografía de Naturaleza',
      description: 'Captura la esencia del Ucayali con guías fotográficos profesionales y óptica de última generación.',
      tag: 'Arte',
      image:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuDH_MmudvSJAgfpgAZlKJXudKRC4CQIVyhCguhT5Q8lX2wUWu13tV9RdDMhJu__yUI30c3TLekAV9jpYjvgaRp3DTUJBV47px6ODH3bgWKVa0re6y0UmhzKLhRlCw0GdQZZraYXmh4dq17m4CDIDv4wurpRIv2SO7vJSSR5uiQH3NJDCT7zSLUgQjhwPx3sadtdxbRtC7elN23IoGG9wpb4kTkE-bEFFNqH919ApjY2lynMcrM4xeJjgEJCDSuko4acWgfAS58Cr7E',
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
          <div className="md:w-2/3 h-80 md:h-auto overflow-hidden">
            <img
              alt={adventures[0].title}
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              src={adventures[0].image}
            />
          </div>
          <div className="md:w-1/3 p-10 flex flex-col justify-center">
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
