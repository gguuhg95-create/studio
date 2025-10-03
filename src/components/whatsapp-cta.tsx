"use client";

import { Button } from "@/components/ui/button";

const WHATSAPP_NUMBER = "5511999999999"; // Replace with your number
const WHATSAPP_MESSAGE = "Olá! Tenho uma emergência e preciso de um guincho agora!"; // Pre-filled message

const WhatsAppIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
    </svg>
);

export default function WhatsAppCta({ text, size, className }: { text: string; size?: "default" | "sm" | "lg" | "icon", className?: string }) {
  const handleWhatsAppClick = () => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
    window.open(url, '_blank');
  };

  return (
    <Button onClick={handleWhatsAppClick} size={size || 'lg'} className={`bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg hover:shadow-xl transition-shadow font-bold text-lg ${className}`}>
      <WhatsAppIcon />
      {text}
    </Button>
  );
}
