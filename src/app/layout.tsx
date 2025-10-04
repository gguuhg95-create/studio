import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import Footer from '@/components/footer';
import { Montserrat, Open_Sans } from 'next/font/google';
import { cn } from '@/lib/utils';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Head from 'next/head';

export const metadata: Metadata = {
  title: 'Expresso Guincho - Guincho 24h em Vitória da Conquista',
  description: 'Resgate rápido de veículos em Vitória da Conquista. Atendimento 24 horas, chegamos em até 30 minutos. Guincho para panes, acidentes e mais.',
  keywords: 'guincho 24h, guincho vitoria da conquista, resgate de veículos, socorro mecânico, reboque vitoria da conquista'
};

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-headline',
  weight: ['700', '900'],
  display: 'swap',
});

const openSans = Open_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['400', '600'],
  display: 'swap',
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={cn("font-body antialiased", montserrat.variable, openSans.variable)}>
        <main>{children}</main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
