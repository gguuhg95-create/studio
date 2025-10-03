import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import Footer from '@/components/footer';
import { Montserrat, Open_Sans } from 'next/font/google';
import { cn } from '@/lib/utils';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Head from 'next/head';

export const metadata: Metadata = {
  title: 'Resgate SP Expresso - Guincho 24h em São Paulo',
  description: 'Resgate rápido de veículos em São Paulo. Atendimento 24 horas, chegamos em até 30 minutos. Guincho para panes, acidentes e mais.',
  keywords: 'guincho 24h, guincho sp, resgate de veículos, socorro mecânico, reboque sp'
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
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-background');
  return (
    <html lang="pt-BR">
       <Head>
        <style>{`
          @keyframes slide-in-bottom {
            0% {
              transform: translateY(20px);
              opacity: 0;
            }
            100% {
              transform: translateY(0);
              opacity: 1;
            }
          }
          .animate-slide-in-bottom {
            animation: slide-in-bottom 0.5s cubic-bezier(0.250, 0.460, 0.450, 0.940) both;
          }
        `}</style>
      </Head>
      <body className={cn("font-body antialiased", montserrat.variable, openSans.variable)}>
        <main>{children}</main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
