'use client';

import { Box, Container, Typography, TextField, Button } from '@mui/material';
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
    <Box id="contact" sx={{ py: { xs: 8, md: 12 }, bgcolor: '#f8f6f1' }}>
      <Container maxWidth="lg">
        <Typography
          sx={{
            fontSize: { xs: '2rem', md: '2.8rem' },
            fontWeight: 700,
            mb: 2,
            color: '#1a1a1a',
            textAlign: 'center',
            fontFamily: '"Literata", serif',
          }}
        >
          Contacta con Nosotros
        </Typography>

        <Typography
          sx={{
            fontSize: '1.1rem',
            color: '#666',
            textAlign: 'center',
            maxWidth: '600px',
            mx: 'auto',
            mb: 6,
            lineHeight: 1.8,
          }}
        >
          Cuéntanos sobre ti y diseñaremos la experiencia perfecta. Responderemos en 24 horas.
        </Typography>

        {/* Form */}
        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{
            maxWidth: '600px',
            mx: 'auto',
            p: 4,
            bgcolor: '#fff',
            borderRadius: '12px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
          }}
        >
          <TextField
            fullWidth
            label="Nombre"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            sx={{ mb: 2 }}
          />

          <TextField
            fullWidth
            label="Email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
            sx={{ mb: 2 }}
          />

          <TextField
            fullWidth
            label="Mensaje"
            name="message"
            value={formData.message}
            onChange={handleChange}
            multiline
            rows={4}
            required
            sx={{ mb: 3 }}
          />

          <Button
            fullWidth
            variant="contained"
            type="submit"
            sx={{
              bgcolor: '#2D5F4F',
              color: '#fff',
              fontWeight: 700,
              py: 1.5,
              borderRadius: '8px',
              '&:hover': { bgcolor: '#1a3a2e' },
            }}
          >
            Enviar Solicitud
          </Button>

          {submitted && (
            <Typography sx={{ mt: 2, color: '#10b981', textAlign: 'center', fontWeight: 600 }}>
              ✓ ¡Solicitud enviada!
            </Typography>
          )}
        </Box>
      </Container>
    </Box>
  );
}
