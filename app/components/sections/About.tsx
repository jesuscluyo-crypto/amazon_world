'use client';

import { Box, Container, Typography, Card } from '@mui/material';

export default function About() {
  const pillars = [
    {
      number: '01',
      title: 'Experiencias Auténticas',
      description: 'Diseñadas para reconectar con la naturaleza y la sabiduría ancestral amazónica.',
    },
    {
      number: '02',
      title: 'Turismo Responsable',
      description: 'Cada experiencia beneficia directamente a comunidades locales y ecosistemas.',
    },
    {
      number: '03',
      title: '30 Años de Legado',
      description: 'Pioneros del turismo sostenible en la Amazonía peruana desde 1995.',
    },
  ];

  return (
    <Box id="about" sx={{ py: { xs: 10, md: 16 }, bgcolor: '#f8f6f1' }}>
      <Container maxWidth="lg">
        {/* 3 Column Grid - With Cards */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1fr' },
            gap: { xs: 3, md: 5 },
            mb: 10,
          }}
        >
          {pillars.map((pillar) => (
            <Card
              key={pillar.number}
              sx={{
                p: 5,
                bgcolor: '#fff',
                border: 'none',
                borderRadius: '16px',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                transition: 'all 300ms cubic-bezier(0.34, 1.56, 0.64, 1)',
                '&:hover': {
                  boxShadow: '0 12px 40px rgba(45, 95, 79, 0.15)',
                  transform: 'translateY(-8px)',
                },
              }}
            >
              <Typography
                sx={{
                  fontSize: '4rem',
                  fontWeight: 800,
                  color: '#C89456',
                  mb: 2,
                  fontFamily: '"Literata", serif',
                  opacity: 0.6,
                }}
              >
                {pillar.number}
              </Typography>
              <Typography
                sx={{
                  fontSize: '1.4rem',
                  fontWeight: 700,
                  color: '#2D5F4F',
                  mb: 2,
                }}
              >
                {pillar.title}
              </Typography>
              <Typography
                sx={{
                  color: '#666',
                  lineHeight: 1.8,
                  fontSize: '1rem',
                }}
              >
                {pillar.description}
              </Typography>
            </Card>
          ))}
        </Box>

        {/* Description Paragraph */}
        <Box sx={{ maxWidth: '850px', mx: 'auto', textAlign: 'center' }}>
          <Typography
            sx={{
              fontSize: '1.2rem',
              lineHeight: 1.9,
              color: '#555',
              fontWeight: 400,
            }}
          >
            Somos los creadores de las experiencias turísticas más emblemáticas de Pucallpa. Cada detalle está diseñado para transformar tu perspectiva sobre la naturaleza y la sostenibilidad en la Amazonía.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
