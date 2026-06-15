'use client';

export default function About() {
  return (
    <section id="nosotros" className="py-section-gap px-6 md:px-16 bg-surface-bright">
      <div className="max-w-container-max mx-auto">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="font-label-upper text-primary uppercase mb-4 block tracking-widest">
            • NUESTROS VALORES
          </span>
          <h2 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary max-w-4xl mx-auto leading-tight">
            Para quienes viajan en <span className="italic font-light">armonía con la selva.</span>
          </h2>
        </div>

        {/* Grid: Card - Image - Card */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 - Light Background */}
          <div className="bg-surface-container-low rounded-3xl p-10 flex flex-col justify-between">
            <div>
              <span className="font-label-upper text-primary text-10px mb-6 block uppercase tracking-widest">
                Humano-céntrico
              </span>
              <h3 className="font-headline-sm text-primary mb-6">Innovación con Identidad.</h3>
              <p className="text-secondary text-body-md leading-relaxed mb-8">
                Buscamos nuevas formas de sorprender al viajero, manteniendo la esencia de nuestras tradiciones y el
                respeto por la cultura local.
              </p>
            </div>
            <div className="flex gap-2 flex-wrap">
              <span className="px-4 py-1.5 bg-white rounded-full text-10px font-bold uppercase border border-outline-variant/20">
                • Desarrollo Local
              </span>
              <span className="px-4 py-1.5 bg-white rounded-full text-10px font-bold uppercase border border-outline-variant/20">
                • Identidad
              </span>
            </div>
          </div>

          {/* Image Center */}
          <div className="rounded-3xl overflow-hidden h-80 md:h-full group">
            <img
              alt="Laguna de los Milagros"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              src="https://lh3.googleusercontent.com/aida/AP1WRLsowt059f_sM3TC7elaB9kI_s8AkJYfpMK0JtGks-TEYRI0qzUFtL3_fMDmlblK7n0AzSEW-PF8sTMua7jOGVGXsQndlxNvKWvgLdotyboiCEGKfl0CILPu2VtH_Yn-5XCsd7tlJIBSGShmxM5G_mSx5tLFMlKTkzYrGv_BSimx-GgXpXyPcl2h2mI-aWaQ72hbpUNPQOw41aDmwKkGqfZQhO3Ir1_szkUPrzHsVYTLKCZE1XdFvALrLq0"
            />
          </div>

          {/* Card 2 - Dark Background */}
          <div className="bg-river-deep text-white rounded-3xl p-10 flex flex-col justify-between">
            <div>
              <span className="font-label-upper text-primary-fixed-dim text-10px mb-6 block uppercase tracking-widest">
                Eco-tecnología
              </span>
              <h3 className="font-headline-sm mb-6">Sustentabilidad y Respeto.</h3>
              <p className="text-river-mist text-body-md leading-relaxed mb-8">
                Promovemos un turismo que proteja nuestros bosques y ríos, trabajando de la mano con las comunidades
                locales para un impacto regenerativo.
              </p>
            </div>
            <div className="flex gap-2 flex-wrap">
              <span className="px-4 py-1.5 bg-white/10 rounded-full text-10px font-bold uppercase">
                • Bosque Vivo
              </span>
              <span className="px-4 py-1.5 bg-white/10 rounded-full text-10px font-bold uppercase">
                • Cero Huella
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
