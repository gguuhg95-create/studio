"use client";

import Link from 'next/link';
import { Siren, Menu } from 'lucide-react';
import WhatsAppCta from './whatsapp-cta';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from './ui/sheet';
import { Button } from './ui/button';

const navLinks = [
    { href: '#sobre', label: 'Sobre Nós' },
    { href: '#servicos', label: 'Serviços' },
    { href: '#casos', label: 'Casos' },
    { href: '#depoimentos', label: 'Depoimentos' },
    { href: '#contato', label: 'Contato' },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 max-w-7xl items-center px-4 md:px-6">
        <div className="flex w-full items-center justify-between">
            <Link href="/" className="flex items-center gap-2 text-xl font-bold font-headline text-primary">
                <Siren className="h-7 w-7" />
                <span className="hidden sm:inline">Expresso Guincho</span>
            </Link>
            
            <nav className="hidden md:flex">
                <div className="flex items-center gap-6">
                    {navLinks.map((link) => (
                    <Link key={link.href} href={link.href} className="text-sm font-medium transition-colors hover:text-primary">
                        {link.label}
                    </Link>
                    ))}
                </div>
            </nav>

            <div className="hidden md:flex">
                <WhatsAppCta text="Chamar Agora" size="sm" />
            </div>
        </div>


        <div className="md:hidden flex-1 flex justify-end">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Abrir menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col p-6">
                <Link href="/" className="mb-8 flex items-center gap-2 text-xl font-bold font-headline text-primary">
                    <Siren className="h-7 w-7" />
                    Expresso Guincho
                </Link>
                <nav className="flex flex-col gap-4 mb-8">
                  {navLinks.map((link) => (
                    <SheetClose asChild key={link.href}>
                        <Link href={link.href} className="text-lg font-medium hover:text-primary">
                            {link.label}
                        </Link>
                    </SheetClose>
                  ))}
                </nav>
                <WhatsAppCta text="Chamar Agora" />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
