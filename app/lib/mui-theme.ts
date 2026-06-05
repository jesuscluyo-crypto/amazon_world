import { createTheme } from '@mui/material/styles';

export const amazonWorldTheme = createTheme({
  palette: {
    primary: {
      main: '#2D5F4F',      // Jungle Green
      light: '#4A7D68',
      dark: '#1A3A2E',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#C89456',      // Golden Amber
      light: '#E8B874',
      dark: '#8B6F47',
      contrastText: '#ffffff',
    },
    success: {
      main: '#10b981',
    },
    warning: {
      main: '#f59e0b',
    },
    error: {
      main: '#ba1a1a',
    },
    info: {
      main: '#3b82f6',
    },
    background: {
      default: '#FBF9F4',   // Warm Cream
      paper: '#ffffff',
    },
    text: {
      primary: '#1A1C19',   // Dark Charcoal
      secondary: '#434841',
      disabled: '#9ca3af',
    },
    divider: '#D4B896',    // Warm divider
  },
  typography: {
    fontFamily: '"Montserrat", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    h1: {
      fontFamily: '"Literata", Georgia, serif',
      fontSize: '3.5rem',   // 56px
      fontWeight: 700,
      lineHeight: 1.125,
      letterSpacing: '-0.02em',
    },
    h2: {
      fontFamily: '"Literata", Georgia, serif',
      fontSize: '2rem',     // 32px
      fontWeight: 600,
      lineHeight: 1.25,
    },
    h3: {
      fontFamily: '"Literata", Georgia, serif',
      fontSize: '1.5rem',   // 24px
      fontWeight: 500,
      lineHeight: 1.333,
    },
    h4: {
      fontFamily: '"Montserrat", sans-serif',
      fontSize: '1.125rem', // 18px
      fontWeight: 600,
      lineHeight: 1.556,
    },
    body1: {
      fontFamily: '"Montserrat", sans-serif',
      fontSize: '1.125rem', // 18px
      fontWeight: 400,
      lineHeight: 1.556,
    },
    body2: {
      fontFamily: '"Montserrat", sans-serif',
      fontSize: '1rem',     // 16px
      fontWeight: 400,
      lineHeight: 1.5,
    },
  },
  shape: {
    borderRadius: 16,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          fontSize: '1rem',
          borderRadius: 9999,   // Pill-shaped
          padding: '12px 32px',
          transition: 'all 200ms ease-in-out',
          '&:hover': {
            transform: 'translateY(-2px)',
          },
        },
        contained: {
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 32,
          boxShadow: 'none',
          border: '1px solid #D4B896',
          backgroundColor: '#FEFDFB',
          transition: 'all 300ms ease-in-out',
          '&:hover': {
            backgroundColor: '#FBF9F4',
            borderColor: '#C89456',
          },
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
        fullWidth: true,
      },
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 24,
            backgroundColor: '#F5EFE6',
            '&:hover fieldset': {
              borderColor: '#2D5F4F',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#2D5F4F',
            },
          },
          '& .MuiInputLabel-root': {
            fontFamily: '"Montserrat", sans-serif',
            fontWeight: 600,
            fontSize: '0.875rem',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 9999,
          fontFamily: '"Montserrat", sans-serif',
          fontWeight: 600,
          backgroundColor: '#F5EFE6',
          color: '#1A1C19',
        },
      },
    },
  },
});
