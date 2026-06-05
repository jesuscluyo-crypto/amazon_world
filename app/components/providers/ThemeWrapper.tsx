'use client';

import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { amazonWorldTheme } from '@/lib/mui-theme';
import { ReactNode } from 'react';

export default function ThemeWrapper({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider theme={amazonWorldTheme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
}
