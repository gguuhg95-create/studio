import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { Montserrat, Open_Sans } from 'next/font/google';
import { cn } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Resgate SP Expresso - Guincho 24h em São Paulo',
  description: 'Resgate rápido de veículos em São Paulo. Atendimento 24 horas, chegamos em até 30 minutos. Guincho para panes, acidentes e mais.',
  keywords: 'guincho 24h, guincho sp, resgate de veículos, socorro mecânico, reboque sp'
};

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-headline',
  weight: ['700', '900'],
});

const openSans = Open_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['400', '600'],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={cn("font-body antialiased", montserrat.variable, openSans.variable)}>
        <Header />
        <main>{children}</main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
