import { PlaceHolderImages } from '@/lib/placeholder-images';
import WhatsAppCta from '../whatsapp-cta';
import { Badge } from '../ui/badge';
import { AnimateOnScroll } from '../animate-on-scroll';

export default function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-background');

  if (!heroImage) return null;

  return (
    <section id="home" className="relative h-screen w-full">
      <div className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={heroImage.imageUrl}
          alt={heroImage.description}
          className="h-full w-full object-cover animate-hero-zoom"
          data-ai-hint={heroImage.imageHint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-primary/30" />
      </div>

      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
        <AnimateOnScroll
            animationClassName="animate-fade-in-up"
            className="rounded-xl bg-black/20 p-8 backdrop-blur-sm"
        >
            <Badge variant="secondary" className="mb-4 text-sm animate-pulse">
                Atendimento 24 Horas
            </Badge>
            <h1 className="font-headline text-5xl font-black tracking-tighter sm:text-7xl lg:text-8xl">
                Resgate Rápido: <br />
                <span className="text-primary">Guincho em 30 Minutos</span>
            </h1>
            <p className="mx-auto mt-4 max-w-[700px] text-lg text-neutral-200 md:text-xl">
                Pane ou acidente em São Paulo? Oferecemos cobertura total e chegamos até você com agilidade e segurança.
            </p>
            <div className="mt-8">
                <WhatsAppCta text="Chamar Guincho Agora" className="animate-bounce-cta" />
            </div>
        </AnimateOnScroll>
      </div>
    </section>
  );
}
