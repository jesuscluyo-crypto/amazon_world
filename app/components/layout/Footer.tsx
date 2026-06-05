'use client';

import { Box, Container, Typography, Link, Divider } from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';

export default function Footer() {
  return (
    <Box sx={{ bgcolor: '#2D5F4F', color: '#fff', py: 6 }}>
      <Container maxWidth="lg">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          {/* About */}
          <Box>
            <Typography variant="h4" sx={{ mb: 2, color: '#C89456', fontWeight: 600 }}>
              Amazon World
            </Typography>
            <Typography variant="body2" sx={{ color: '#E8B874', lineHeight: 1.8 }}>
              Pioneros del turismo amazónico desde hace casi 30 años. Creadores de experiencias que transforman vidas.
            </Typography>
          </Box>

          {/* Contact Info */}
          <Box>
            <Typography variant="h4" sx={{ mb: 2, color: '#C89456', fontWeight: 600 }}>
              Contacto
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, mb: 2, alignItems: 'flex-start' }}>
              <PhoneIcon sx={{ mt: 0.5, fontSize: '1.2rem' }} />
              <Box>
                <Typography variant="body2">Gerencia: 961-621-577</Typography>
                <Typography variant="body2">Reservas: 954-087-961</Typography>
              </Box>
            </Box>
            <Box sx={{ display: 'flex', gap: 1, mb: 2, alignItems: 'flex-start' }}>
              <EmailIcon sx={{ mt: 0.5, fontSize: '1.2rem' }} />
              <Box>
                <Typography variant="body2">
                  <Link href="mailto:reservas.amazonworld@gmail.com" sx={{ color: '#E8B874', textDecoration: 'none' }}>
                    reservas.amazonworld@gmail.com
                  </Link>
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Location */}
          <Box>
            <Typography variant="h4" sx={{ mb: 2, color: '#C89456', fontWeight: 600 }}>
              Ubicación
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'flex-start' }}>
              <LocationOnIcon sx={{ mt: 0.5, fontSize: '1.2rem' }} />
              <Box>
                <Typography variant="body2">Jr. Zavala 647 – Callería</Typography>
                <Typography variant="body2">Pucallpa, Perú</Typography>
              </Box>
            </Box>
          </Box>

          {/* Related */}
          <Box>
            <Typography variant="h4" sx={{ mb: 2, color: '#C89456', fontWeight: 600 }}>
              Servicios
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Link href="#experiences" sx={{ color: '#E8B874', textDecoration: 'none', '&:hover': { color: '#fff' } }}>
                Experiencias
              </Link>
              <Link href="#about" sx={{ color: '#E8B874', textDecoration: 'none', '&:hover': { color: '#fff' } }}>
                Sobre Nosotros
              </Link>
              <Typography variant="body2" sx={{ color: '#E8B874' }}>
                Sachamama Ecolodge
              </Typography>
            </Box>
          </Box>
        </div>

        <Divider sx={{ bgcolor: '#D4B896', my: 3 }} />

        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="body2" sx={{ color: '#E8B874' }}>
            © 2024 Amazon World. Todos los derechos reservados. | Pucallpa - Amazonía Peruana
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
