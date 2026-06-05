'use client';

import { Box, Container, Typography } from '@mui/material';

export default function WhyChooseUs() {
  const reasons = [
    {
      title: 'Expertos con Pasión',
      description: 'Nuestros guías combinan experiencia profesional con amor genuino por la Amazonía y su gente.',
    },
    {
      title: 'Sostenibilidad Real',
      description: 'Cada experiencia contribuye directamente a la protección de bosques y comunidades locales.',
    },
    {
      title: 'Transformación Garantizada',
      description: 'Viajeros de todo el mundo regresan con perspectivas nuevas sobre naturaleza y vida.',
    },
  ];

  return (
    <Box id="why-us" sx={{ py: { xs: 8, md: 12 }, bgcolor: '#fff' }}>
      <Container maxWidth="lg">
        <Typography
          sx={{
            fontSize: { xs: '2.2rem', md: '3.2rem' },
            fontWeight: 800,
            mb: 10,
            color: '#2D5F4F',
            textAlign: 'center',
            fontFamily: '"Literata", serif',
          }}
        >
          ¿Por Qué Elegirnos?
        </Typography>

        {/* 3 Subsecciones */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1fr' },
            gap: { xs: 5, md: 7 },
          }}
        >
          {reasons.map((reason, idx) => (
            <Box key={idx}>
              <Typography
                sx={{
                  fontSize: '1.5rem',
                  fontWeight: 700,
                  color: '#2D5F4F',
                  mb: 3,
                }}
              >
                {reason.title}
              </Typography>
              <Typography
                sx={{
                  color: '#666',
                  lineHeight: 1.9,
                  fontSize: '1.05rem',
                }}
              >
                {reason.description}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
