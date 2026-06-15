'use client';

import { useState } from 'react';

export default function Faqs() {
  const [expanded, setExpanded] = useState<string | null>(null);

  const faqs = [
    {
      id: 'panel1',
      q: '¿Cuál es la mejor época para visitar?',
      a: 'Mayo a octubre (estación seca) es ideal. Cada estación ofrece experiencias únicas. Consulta con nuestro equipo para elegir la mejor fecha.',
    },
    {
      id: 'panel2',
      q: '¿Necesito estar en excelente forma física?',
      a: 'Tenemos experiencias para todos los niveles, desde relajantes hasta de adrenalina pura. Comunícanos tus limitaciones.',
    },
    {
      id: 'panel3',
      q: '¿Cuántas personas en un grupo?',
      a: 'Grupos de 4 a 12 personas. Ofrecemos tours privados personalizados según necesidades.',
    },
    {
      id: 'panel4',
      q: '¿Qué medidas de seguridad tienen?',
      a: 'Guías certificados, equipo de calidad, protocolos médicos de emergencia y comunicación constante con bases externas.',
    },
    {
      id: 'panel5',
      q: '¿Incluye alojamiento y comidas?',
      a: 'Sí. Alojamiento en ecolodge y todas las comidas con ingredientes locales y sostenibles.',
    },
  ];

  const toggleExpanded = (id: string) => {
    setExpanded(expanded === id ? null : id);
  };

  return (
    <section id="faqs" className="py-section-gap px-6 md:px-16 bg-surface">
      <div className="max-w-container-max mx-auto">
        {/* Header */}
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <span className="font-label-upper text-primary uppercase mb-4 block tracking-widest">
            • Preguntas Frecuentes
          </span>
          <h2 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary leading-tight">
            Resolvemos todas tus <span className="italic font-light">dudas.</span>
          </h2>
        </div>

        {/* FAQ List */}
        <div className="max-w-3xl mx-auto">
          {faqs.map((faq) => (
            <div key={faq.id} className="mb-1">
              <button
                onClick={() => toggleExpanded(faq.id)}
                className="w-full flex items-center justify-between p-8 bg-surface-container-low rounded-2xl hover:bg-surface-container transition-colors"
              >
                <h3 className="font-body-lg text-body-lg text-primary text-left font-semibold">
                  {faq.q}
                </h3>
                <svg
                  className={`w-6 h-6 text-primary transition-transform duration-300 flex-shrink-0 ml-4 ${
                    expanded === faq.id ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </button>

              {/* Answer */}
              {expanded === faq.id && (
                <div className="px-8 py-6 bg-surface-container border-t border-outline-variant/20">
                  <p className="text-body-md text-on-surface-variant leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
