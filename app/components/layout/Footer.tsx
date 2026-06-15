'use client';

export default function Footer() {
  return (
    <footer className="bg-river-deep text-white py-20 md:py-24">
      <div className="max-w-container-max mx-auto px-6 md:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 mb-10">
          {/* About */}
          <div>
            <h3 className="text-headline-sm font-headline font-bold mb-4 text-tertiary-100">
              Amazon World
            </h3>
            <p className="text-body-md text-white/80 leading-relaxed">
              Pioneros del turismo amazónico desde hace casi 30 años. Creadores de experiencias que transforman vidas.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-headline-sm font-headline font-bold mb-4 text-tertiary-100">
              Contacto
            </h4>
            <div className="space-y-3">
              <div>
                <p className="text-body-md text-white/80">
                  <span className="font-semibold">Gerencia:</span> 961-621-577
                </p>
                <p className="text-body-md text-white/80">
                  <span className="font-semibold">Reservas:</span> 954-087-961
                </p>
              </div>
              <div>
                <p className="text-body-md">
                  <a
                    href="mailto:reservas.amazonworld@gmail.com"
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    reservas.amazonworld@gmail.com
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Location */}
          <div>
            <h4 className="text-headline-sm font-headline font-bold mb-4 text-tertiary-100">
              Ubicación
            </h4>
            <div className="text-body-md text-white/80 space-y-1">
              <p>Jr. Zavala 647 – Callería</p>
              <p>Pucallpa, Perú</p>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-headline-sm font-headline font-bold mb-4 text-tertiary-100">
              Servicios
            </h4>
            <div className="space-y-2">
              <a
                href="#experiences"
                className="text-body-md text-white/80 hover:text-white transition-colors block"
              >
                Experiencias
              </a>
              <a
                href="#about"
                className="text-body-md text-white/80 hover:text-white transition-colors block"
              >
                Sobre Nosotros
              </a>
              <p className="text-body-md text-white/80">Sachamama Ecolodge</p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/20 my-8" />

        {/* Copyright */}
        <div className="text-center">
          <p className="text-body-md text-white/70">
            © 2024 Amazon World. Todos los derechos reservados. | Pucallpa - Amazonía Peruana
          </p>
        </div>
      </div>
    </footer>
  );
}
