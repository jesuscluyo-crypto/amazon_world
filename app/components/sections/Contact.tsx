'use client';

import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contact" className="py-section-gap px-6 md:px-16 bg-river-deep">
      <div className="max-w-container-max mx-auto">
        {/* Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h2 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-white mb-6">
            Comienza tu Aventura
          </h2>
          <p className="font-body-lg text-body-lg text-river-mist">
            Cuéntanos sobre ti y diseñaremos la experiencia perfecta. Responderemos en 24 horas.
          </p>
        </div>

        {/* Form Container */}
        <div className="max-w-2xl mx-auto">
          <form
            onSubmit={handleSubmit}
            className="bg-white/10 backdrop-blur-md p-10 md:p-16 rounded-3xl"
          >
            {/* Name Input */}
            <div className="mb-6">
              <label htmlFor="name" className="text-label-upper text-white/80 block mb-2">
                Nombre
              </label>
              <input
                id="name"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-white/20 rounded bg-white/5 text-white placeholder-white/40 focus:outline-none focus:border-white/50 transition-colors"
                placeholder="Tu nombre completo"
              />
            </div>

            {/* Email Input */}
            <div className="mb-6">
              <label htmlFor="email" className="text-label-upper text-white/80 block mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-white/20 rounded bg-white/5 text-white placeholder-white/40 focus:outline-none focus:border-white/50 transition-colors"
                placeholder="tu@email.com"
              />
            </div>

            {/* Message Input */}
            <div className="mb-8">
              <label htmlFor="message" className="text-label-upper text-white/80 block mb-2">
                Mensaje
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-3 border border-white/20 rounded bg-white/5 text-white placeholder-white/40 focus:outline-none focus:border-white/50 transition-colors resize-none"
                placeholder="Cuéntanos más sobre tu experiencia ideal..."
              />
            </div>

            {/* Submit Button - WhatsApp CTA */}
            <a
              href="https://wa.me/?text=Hola%20Amazon%20World%2C%20me%20gustaría%20obtener%20más%20información%20sobre%20las%20experiencias"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-white text-river-deep hover:bg-white/90 py-4 rounded font-semibold mb-4 transition-all duration-300 block text-center focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2"
              aria-label="Contactar asesor por WhatsApp"
            >
              Contactar Asesor
            </a>

            {/* Success Message */}
            {submitted && (
              <div className="text-center">
                <p className="text-body-md text-white/80 font-semibold">
                  ✓ ¡Solicitud enviada exitosamente!
                </p>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
