"use client";

import WhatsAppCta from '../whatsapp-cta';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-background');
  
  return (
    <section id="home" className="relative h-[100vh] w-full flex items-center justify-center text-white overflow-hidden">
      <div className="absolute inset-0 z-0">
        {heroImage && (
            <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                priority
                className="object-cover"
                data-ai-hint={heroImage.imageHint}
            />
        )}
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center text-center p-4">
          <h1 className="font-headline text-5xl sm:text-6xl md:text-7xl font-bold">
            Guincho 24h em 30min
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg sm:text-xl text-neutral-200">
            Pane ou acidente em Vitória da Conquista? Cobertura total, rápida e segura. Chegamos até você.
          </p>
          <div className="mt-8 w-full flex justify-center">
            <WhatsAppCta text="Chamar Guincho Agora" className="w-full sm:w-auto transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl" />
          </div>
      </div>
    </section>
  );
}
