'use client';

import { Box, Container, Typography, Card, Button } from '@mui/material';

export default function Experiences() {
  const experiences = [
    {
      date: '1995',
      title: 'Tours por el Río Ucayali',
      description: 'Recorre el majestuoso río en botes privados, observando fauna silvestre única.',
    },
    {
      date: '2000',
      title: 'Laguna Imiría - Espejo de Aguas',
      description: 'Avistamiento de delfines rosados y exploración de la laguna más mística.',
    },
    {
      date: '2005',
      title: 'Comunidades Indígenas',
      description: 'Encuentra la autenticidad de las comunidades nativas y sus tradiciones.',
    },
    {
      date: '2010',
      title: 'Canopy & Aventura en Dosel',
      description: 'Tirolesas entre las copas de los árboles para una adrenalina única.',
    },
    {
      date: '2015',
      title: 'Inmersión Nocturna',
      description: 'Descubre la Amazonía bajo las estrellas con caminatas guiadas.',
    },
    {
      date: '2020',
      title: 'Pesca & Gastronomía',
      description: 'Pesca deportiva seguida de un banquete con ingredientes selvícolas.',
    },
  ];

  const scrollToSection = (sectionId: string) => {
    if (typeof window === 'undefined') return;
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Box id="experiences" sx={{ py: { xs: 8, md: 12 }, bgcolor: '#f8f6f1' }}>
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
          Experiencias Amazónicas
        </Typography>

        <Typography
          sx={{
            fontSize: '1.1rem',
            color: '#666',
            textAlign: 'center',
            maxWidth: '700px',
            mx: 'auto',
            mb: 8,
            lineHeight: 1.8,
          }}
        >
          Cada experiencia está diseñada para transformar tu perspectiva y conectarte con la selva.
        </Typography>

        {/* Grid de Experiencias */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
            gap: 5,
            mb: 10,
          }}
        >
          {experiences.map((exp, idx) => (
            <Card
              key={idx}
              sx={{
                p: 5,
                border: 'none',
                bgcolor: '#fff',
                borderRadius: '16px',
                boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                transition: 'all 300ms cubic-bezier(0.34, 1.56, 0.64, 1)',
                '&:hover': {
                  boxShadow: '0 12px 40px rgba(45, 95, 79, 0.15)',
                  transform: 'translateY(-8px)',
                },
              }}
            >
              <Typography
                sx={{
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  color: '#2D5F4F',
                  mb: 1,
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                }}
              >
                {exp.date}
              </Typography>
              <Typography
                sx={{
                  fontSize: '1.3rem',
                  fontWeight: 600,
                  color: '#1a1a1a',
                  mb: 2,
                }}
              >
                {exp.title}
              </Typography>
              <Typography
                sx={{
                  color: '#666',
                  lineHeight: 1.7,
                  mb: 3,
                }}
              >
                {exp.description}
              </Typography>
              <Button
                size="small"
                sx={{
                  color: '#2D5F4F',
                  fontWeight: 600,
                  textTransform: 'none',
                  fontSize: '0.95rem',
                  p: 0,
                  '&:hover': { bgcolor: 'transparent', textDecoration: 'underline' },
                }}
                onClick={() => scrollToSection('contact')}
              >
                Solicitar →
              </Button>
            </Card>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
