import { Facebook, Instagram, Siren } from 'lucide-react';
import Link from 'next/link';
import WhatsAppCta from './whatsapp-cta';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-12 md:grid-cols-3 md:px-6">
        <div className="flex flex-col items-start gap-4">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold font-headline text-primary">
            <Siren className="h-7 w-7" />
            Resgate SP Expresso
          </Link>
          <p className="text-sm">
            Seu parceiro de confiança para resgates veiculares em São Paulo, 24 horas por dia.
          </p>
        </div>
        <div className="flex flex-col items-start gap-4 md:items-center">
            <h3 className="font-semibold tracking-wider uppercase">Siga-nos</h3>
            <div className="flex gap-4">
              <Link href="#" aria-label="Facebook">
                <Facebook className="h-6 w-6 transition-colors hover:text-primary" />
              </Link>
              <Link href="#" aria-label="Instagram">
                <Instagram className="h-6 w-6 transition-colors hover:text-primary" />
              </Link>
            </div>
        </div>
        <div className="flex flex-col items-start gap-4 md:items-end">
          <h3 className="font-semibold tracking-wider uppercase">Emergência?</h3>
          <WhatsAppCta text="Chame Pelo WhatsApp" size="default" />
        </div>
      </div>
      <div className="border-t bg-muted text-muted-foreground">
        <div className="container mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-sm sm:flex-row md:px-6">
          <p>&copy; {currentYear} Resgate SP Expresso. Todos os direitos reservados.</p>
          <p>Desenvolvido com ❤️</p>
        </div>
      </div>
    </footer>
  );
}
