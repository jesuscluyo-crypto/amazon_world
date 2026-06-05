'use client';

import { AppBar, Toolbar, Box, Button, Container } from '@mui/material';
import { useState, useEffect } from 'react';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileOpen(false);
  };

  const navItems = [
    { label: 'Inicio', id: 'hero' },
    { label: 'Experiencias', id: 'experiences' },
    { label: 'Sobre Nosotros', id: 'about' },
    { label: 'Contacto', id: 'contact' },
  ];

  if (!isClient) {
    return (
      <AppBar
        position="sticky"
        sx={{
          backgroundColor: '#2D5F4F',
          boxShadow: 'none',
          borderBottom: '1px solid #D4B896',
        }}
      >
        <Container maxWidth="lg">
          <Toolbar sx={{ py: 1, px: 0 }}>
            <Box sx={{ fontFamily: '"Literata", serif', fontSize: '1.5rem', fontWeight: 700, color: '#C89456' }}>
              Amazon World
            </Box>
          </Toolbar>
        </Container>
      </AppBar>
    );
  }

  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  return (
    <AppBar
      position="sticky"
      sx={{
        backgroundColor: '#2D5F4F',
        boxShadow: 'none',
        borderBottom: '1px solid #D4B896',
      }}
    >
      <Container maxWidth="lg">
        <Toolbar
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            py: 1,
            px: 0,
          }}
        >
          <Box
            sx={{
              fontFamily: '"Literata", serif',
              fontSize: '1.5rem',
              fontWeight: 700,
              color: '#C89456',
              cursor: 'pointer',
            }}
            onClick={() => scrollToSection('hero')}
          >
            Amazon World
          </Box>

          {/* Desktop Navigation */}
          {!isMobile && (
            <Box sx={{ display: 'flex', gap: 3 }}>
              {navItems.map((item) => (
                <Button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  sx={{
                    color: '#fff',
                    textTransform: 'none',
                    fontSize: '1rem',
                    fontWeight: 500,
                    '&:hover': {
                      color: '#C89456',
                    },
                  }}
                >
                  {item.label}
                </Button>
              ))}
            </Box>
          )}

          {/* Mobile Menu Button */}
          {isMobile && (
            <Button
              onClick={() => setMobileOpen(!mobileOpen)}
              sx={{ color: '#fff', minWidth: 'auto' }}
            >
              {mobileOpen ? <CloseIcon /> : <MenuIcon />}
            </Button>
          )}
        </Toolbar>

        {/* Mobile Navigation */}
        {mobileOpen && isMobile && (
          <Box sx={{ display: 'flex', flexDirection: 'column', pb: 2, gap: 1 }}>
            {navItems.map((item) => (
              <Button
                key={item.id}
                fullWidth
                onClick={() => scrollToSection(item.id)}
                sx={{
                  color: '#fff',
                  textTransform: 'none',
                  fontSize: '1rem',
                  justifyContent: 'flex-start',
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>
        )}
      </Container>
    </AppBar>
  );
}
