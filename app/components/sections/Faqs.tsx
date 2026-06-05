'use client';

import { Box, Container, Typography, Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useState } from 'react';

export default function Faqs() {
  const [expanded, setExpanded] = useState<string | false>(false);

  const faqs = [
    {
      id: 'panel1',
      q: '¿Cuál es la mejor época para visitar?',
      a: 'Mayo a octubre (estación seca) es ideal. Cada estación ofrece experiencias únicas. Consulta con nuestro equipo para elegir la mejor fecha.',
    },
    {
      id: 'panel2',
      q: '¿Necesito estar en excelente forma física?',
      a: 'Tenemos experiencias para todos los niveles, desde relajantes hasta de adrenalina pura. Comunícanos tus limitaciones.',
    },
    {
      id: 'panel3',
      q: '¿Cuántas personas en un grupo?',
      a: 'Grupos de 4 a 12 personas. Ofrecemos tours privados personalizados según necesidades.',
    },
    {
      id: 'panel4',
      q: '¿Qué medidas de seguridad tienen?',
      a: 'Guías certificados, equipo de calidad, protocolos médicos de emergencia y comunicación constante con bases externas.',
    },
    {
      id: 'panel5',
      q: '¿Incluye alojamiento y comidas?',
      a: 'Sí. Alojamiento en ecolodge y todas las comidas con ingredientes locales y sostenibles.',
    },
  ];

  const handleChange = (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <Box id="faqs" sx={{ py: { xs: 8, md: 12 }, bgcolor: '#fff' }}>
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
          Preguntas Frecuentes
        </Typography>

        <Box sx={{ maxWidth: '800px', mx: 'auto' }}>
          {faqs.map((faq) => (
            <Accordion
              key={faq.id}
              expanded={expanded === faq.id}
              onChange={handleChange(faq.id)}
              sx={{
                mb: 1.5,
                border: 'none',
                bgcolor: '#f8f6f1',
                boxShadow: 'none',
                '&:before': { display: 'none' },
              }}
            >
              <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ p: 2 }}>
                <Typography sx={{ fontWeight: 600, color: '#1a1a1a', fontSize: '1rem' }}>
                  {faq.q}
                </Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ p: 2, pt: 0, color: '#666', borderTop: '1px solid #eee' }}>
                {faq.a}
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
      </Container>
    </Box>
  );
}
