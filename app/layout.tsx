import type { Metadata } from 'next';
import ThemeWrapper from '@/components/providers/ThemeWrapper';
import './styles/globals.css';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Amazon World | Experiencias Turísticas en Pucallpa',
  description: 'Pioneros del turismo amazónico. Vive la selva peruana con experiencias auténticas y transformadoras.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>
        <ThemeWrapper>
          {children}
        </ThemeWrapper>
      </body>
    </html>
  );
}
