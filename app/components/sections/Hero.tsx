'use client';

import Image from 'next/image';

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    if (typeof window === 'undefined') return;
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleWhatsApp = () => {
    const message = 'Hola, me gustaría conocer más sobre las experiencias de Amazon World.';
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/?text=${encodedMessage}`, '_blank');
  };

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex items-center overflow-hidden pt-[72px] md:pt-0"
    >
      {/* Background Image */}
      <div className="absolute top-0 left-0 w-full h-full z-0">
        <Image
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1600&q=80"
          alt="Amazonía Peruana"
          fill
          priority
          className="w-full h-full object-cover"
        />
      </div>

      {/* Dark Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/40 z-1"></div>

      {/* Content */}
      <div className="max-w-container mx-auto px-gutter w-full relative z-10 py-20 md:py-32">
        <div className="max-w-2xl">
          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6 font-display">
            Productos Amazónicos
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-white/90 mb-10 font-light">
            con la selva
          </p>

          {/* CTA Button */}
          <button
            onClick={() => scrollToSection('experiences')}
            className="bg-white text-river-deep px-8 py-3 font-semibold hover:bg-white/90 transition-all duration-300 rounded"
          >
            Descubrir
          </button>
        </div>
      </div>
    </section>
  );
}
