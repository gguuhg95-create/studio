import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { AnimateOnScroll } from '../animate-on-scroll';
import { Star } from 'lucide-react';
import WhatsAppCta from '../whatsapp-cta';

const testimonials = [
  {
    quote: "Em 28 minutos meu carro já estava no guincho! O atendimento foi impecável do início ao fim. Salvou meu dia!",
    name: 'Pedro Almeida',
    rating: 5,
    avatar: PlaceHolderImages.find(img => img.id === 'testimonial-avatar-1'),
  },
  {
    quote: "Tive um problema na Marginal Pinheiros na madrugada e eles chegaram muito rápido. Profissionalismo nota 1000!",
    name: 'Maria Costa',
    rating: 5,
    avatar: PlaceHolderImages.find(img => img.id === 'testimonial-avatar-2'),
  },
  {
    quote: "Precisei de um guincho para meu caminhão e o serviço foi excelente. Equipamento de primeira e equipe muito cuidadosa.",
    name: 'João Ferreira',
    rating: 5,
    avatar: PlaceHolderImages.find(img => img.id === 'testimonial-avatar-3'),
  },
];

const StarRating = ({ rating }: { rating: number }) => (
    <div className="flex items-center gap-0.5 text-accent">
        {[...Array(rating)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
    </div>
)

export default function Testimonials() {
  return (
    <section id="depoimentos" className="w-full bg-card py-24 sm:py-32">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <AnimateOnScroll animationClassName="animate-fade-in-up">
                <h2 className="text-4xl font-headline font-black tracking-tighter sm:text-5xl md:text-6xl">
                    O Que Nossos Clientes Dizem
                </h2>
            </AnimateOnScroll>
            <AnimateOnScroll animationClassName="animate-fade-in-up" delay={200}>
                <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed">
                    A satisfação de quem confia em nosso trabalho é nossa maior recompensa.
                </p>
            </AnimateOnScroll>
        </div>
        <div className="mx-auto mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            testimonial.avatar && (
              <AnimateOnScroll key={testimonial.name} animationClassName="animate-fade-in-up" delay={index * 150}>
                <Card className="h-full border-2 border-primary/20 bg-background shadow-lg">
                  <CardContent className="flex h-full flex-col justify-between p-6">
                    <blockquote className="text-lg italic text-foreground/90">
                        "{testimonial.quote}"
                    </blockquote>
                    <div className="mt-6 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <Avatar>
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img src={testimonial.avatar.imageUrl} alt={testimonial.avatar.description} data-ai-hint={testimonial.avatar.imageHint} className="aspect-square h-full w-full" loading="lazy" />
                                <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <span className="font-semibold">{testimonial.name}</span>
                        </div>
                        <StarRating rating={testimonial.rating} />
                    </div>
                  </CardContent>
                </Card>
              </AnimateOnScroll>
            )
          ))}
        </div>
        <div className="mt-16 text-center">
            <AnimateOnScroll animationClassName="animate-zoom-in" delay={300}>
                <WhatsAppCta text="Seja nosso próximo cliente satisfeito!" />
            </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
