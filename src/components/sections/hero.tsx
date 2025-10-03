"use client";

import WhatsAppCta from '../whatsapp-cta';
import { Badge } from '../ui/badge';
import Image from 'next/image';

export default function Hero() {
  return (
    <section id="home" className="relative h-[100vh] w-full flex items-center justify-center text-white overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1571995875007-2bd37f10c4b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHx0b3clMjB0cnVjayUyMG5pZ2h0fGVufDB8fHx8MTc1OTQ2MTI2OXww&ixlib=rb-4.1.0&q=80&w=1920"
          alt="Guincho de emergência à noite em uma rua da cidade"
          fill
          priority
          className="object-cover"
          data-ai-hint="tow truck emergency"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#DC2626] via-[#F59E0B] to-transparent opacity-70"></div>
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center text-center p-4">
        <div className="bg-black/20 backdrop-blur-md p-6 sm:p-10 rounded-xl shadow-lg">
          <Badge variant="secondary" className="mb-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            Atendimento 24h/7
          </Badge>
          <h1 className="font-headline text-5xl sm:text-6xl md:text-7xl font-bold animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
            Guincho 24h em 30min
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg sm:text-xl text-neutral-200 animate-fade-in-up" style={{ animationDelay: '0.7s' }}>
            Pane ou acidente em SP? Cobertura total, rápida e segura. Chegamos até você.
          </p>
          <div className="mt-8 w-full flex justify-center animate-fade-in-up" style={{ animationDelay: '0.9s' }}>
            <WhatsAppCta text="Chamar Guincho Agora" className="w-full sm:w-auto transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl" />
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.7s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </section>
  );
}
