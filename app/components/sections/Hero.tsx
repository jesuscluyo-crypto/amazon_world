'use client';

import { Box, Container, Typography, Button } from '@mui/material';
import Image from 'next/image';

export default function Hero() {
  const scrollToSection = (sectionId: string) => {
    if (typeof window === 'undefined') return;
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <Box
      id="hero"
      sx={{
        position: 'relative',
        width: '100%',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#fff',
        overflow: 'hidden',
      }}
    >
      {/* Background Image - Peruvian Amazon Landscape */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 0,
          '& img': {
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          },
        }}
      >
        <Image
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80"
          alt="Amazonía Peruana - Río y Selva Tropical"
          fill
          priority
          style={{ objectFit: 'cover', objectPosition: 'center' }}
        />
      </Box>

      {/* Dark Overlay for Text Readability */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(180deg, rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0.5) 50%, rgba(0, 0, 0, 0.6) 100%)',
          zIndex: 1,
        }}
      />

      {/* Content - Statify Style */}
      <Container maxWidth="md" sx={{ position: 'relative', zIndex: 2 }}>
        <Box sx={{ textAlign: 'center', maxWidth: '700px', mx: 'auto', py: { xs: 12, md: 20 } }}>
          {/* Main Heading - Multi-line Emphasis */}
          <Typography
            component="h1"
            sx={{
              fontSize: { xs: '2.5rem', sm: '3.5rem', md: '4.5rem', lg: '5rem' },
              fontWeight: 700,
              lineHeight: 1.2,
              mb: 6,
              color: '#fff',
              fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              letterSpacing: '-0.01em',
              textShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
            }}
          >
            Pucallpa No Se Visita,
            <br />
            Se <span style={{ color: '#E8B874' }}>Vive</span>
          </Typography>

          {/* Subheading */}
          <Typography
            sx={{
              fontSize: { xs: '1rem', md: '1.25rem' },
              lineHeight: 1.7,
              color: 'rgba(255, 255, 255, 0.9)',
              mb: 8,
              maxWidth: '600px',
              mx: 'auto',
              fontWeight: 400,
              letterSpacing: '0.3px',
            }}
          >
            Casi 30 años creando experiencias transformadoras en el corazón del Amazonas. Conecta con la naturaleza, la cultura ancestral y el espíritu vibrante de la selva peruana.
          </Typography>

          {/* CTA Button - Statify Style */}
          <Button
            size="large"
            sx={{
              bgcolor: '#E8B874',
              color: '#1a1a1a',
              fontWeight: 600,
              px: 6,
              py: 1.8,
              borderRadius: '8px',
              fontSize: '1rem',
              textTransform: 'none',
              transition: 'all 250ms ease',
              boxShadow: '0 4px 20px rgba(232, 184, 116, 0.2)',
              '&:hover': {
                bgcolor: '#f5c589',
                transform: 'translateY(-2px)',
                boxShadow: '0 8px 30px rgba(232, 184, 116, 0.3)',
              },
            }}
            onClick={() => scrollToSection('experiences')}
          >
            Explorar Experiencias
          </Button>

          {/* Scroll Indicator */}
          <Box
            sx={{
              position: 'absolute',
              bottom: 40,
              left: '50%',
              transform: 'translateX(-50%)',
              animation: 'bounce 2.5s infinite',
              '@keyframes bounce': {
                '0%, 100%': { transform: 'translateX(-50%) translateY(0)', opacity: 0.7 },
                '50%': { transform: 'translateX(-50%) translateY(10px)', opacity: 1 },
              },
            }}
          >
            <Typography sx={{ color: '#E8B874', fontSize: '1.5rem' }}>↓</Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
