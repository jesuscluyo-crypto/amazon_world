'use client';

import { Box, Container, Typography, Card } from '@mui/material';
import { useState, useEffect } from 'react';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const testimonials = [
    {
      text: 'Una experiencia que transformó mi vida. La conexión con la naturaleza fue profunda y auténtica.',
      author: 'María González',
      role: 'Viajera',
    },
    {
      text: 'Los guías son expertos apasionados que comparten sabiduría ancestral con respeto genuino.',
      author: 'Carlos Mendez',
      role: 'Fotógrafo',
    },
    {
      text: 'El compromiso con la sostenibilidad es evidente en cada detalle de sus operaciones.',
      author: 'Sofía Rodríguez',
      role: 'Ecologista',
    },
    {
      text: 'Fue exactamente lo que necesitaba. Una pausa para reconectarme con lo importante.',
      author: 'David Torres',
      role: 'Ejecutivo',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <Box id="testimonials" sx={{ py: { xs: 8, md: 12 }, bgcolor: '#f8f6f1' }}>
      <Container maxWidth="lg">
        <Typography
          sx={{
            fontSize: { xs: '2rem', md: '2.8rem' },
            fontWeight: 700,
            mb: 8,
            color: '#1a1a1a',
            textAlign: 'center',
            fontFamily: '"Literata", serif',
          }}
        >
          Historias de Nuestros Viajeros
        </Typography>

        {/* Testimonial Card */}
        <Card
          sx={{
            maxWidth: '700px',
            mx: 'auto',
            p: { xs: 4, md: 6 },
            border: 'none',
            bgcolor: '#fff',
            borderRadius: '12px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
            textAlign: 'center',
            mb: 4,
          }}
        >
          <Typography
            sx={{
              fontSize: '1.2rem',
              lineHeight: 1.8,
              color: '#666',
              fontStyle: 'italic',
              mb: 4,
            }}
          >
            &quot;{testimonials[activeIndex].text}&quot;
          </Typography>
          <Typography
            sx={{
              fontWeight: 700,
              color: '#1a1a1a',
              fontSize: '1.05rem',
              mb: 0.5,
            }}
          >
            {testimonials[activeIndex].author}
          </Typography>
          <Typography
            sx={{
              color: '#2D5F4F',
              fontWeight: 600,
              fontSize: '0.9rem',
            }}
          >
            {testimonials[activeIndex].role}
          </Typography>
        </Card>

        {/* Dots */}
        <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'center' }}>
          {testimonials.map((_, idx) => (
            <Box
              key={idx}
              onClick={() => setActiveIndex(idx)}
              sx={{
                width: idx === activeIndex ? '24px' : '8px',
                height: '8px',
                borderRadius: '4px',
                bgcolor: idx === activeIndex ? '#2D5F4F' : '#ddd',
                cursor: 'pointer',
                transition: 'all 200ms ease-out',
              }}
            />
          ))}
        </Box>
      </Container>
    </Box>
  );
}
