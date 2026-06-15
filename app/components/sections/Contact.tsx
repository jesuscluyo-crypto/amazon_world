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
    <section id="contact" className="py-20 md:py-32 bg-river-deep">
      <div className="max-w-container mx-auto px-gutter">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-display">
            Contacta con Nosotros
          </h2>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Cuéntanos sobre ti y diseñaremos tu experiencia. Responderemos pronto.
          </p>
        </div>

        {/* Form Container */}
        <div className="max-w-2xl mx-auto">
          <form
            onSubmit={handleSubmit}
            className="bg-white/10 backdrop-blur-sm p-8 md:p-12 rounded"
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

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-white text-river-deep hover:bg-white/90 py-4 rounded font-semibold mb-4 transition-all duration-300"
            >
              Enviar Solicitud
            </button>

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
