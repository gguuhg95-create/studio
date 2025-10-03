import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AnimateOnScroll } from '../animate-on-scroll';
import { Wrench, HeartPulse, Truck, Car } from 'lucide-react';

const services = [
  {
    icon: <Car className="h-8 w-8 text-primary" />,
    title: 'Resgate Básico',
    description: 'Solução rápida para problemas simples como pane seca, pneu furado ou bateria descarregada.',
    image: PlaceHolderImages.find(img => img.id === 'service-basic'),
  },
  {
    icon: <HeartPulse className="h-8 w-8 text-primary" />,
    title: 'Socorro Emergencial',
    description: 'Atendimento prioritário para acidentes e situações complexas que exigem remoção imediata.',
    image: PlaceHolderImages.find(img => img.id === 'service-emergency'),
  },
  {
    icon: <Truck className="h-8 w-8 text-primary" />,
    title: 'Veículos Pesados',
    description: 'Guinchos especializados para o resgate seguro de caminhões, ônibus e outros veículos de grande porte.',
    image: PlaceHolderImages.find(img => img.id === 'service-heavy'),
  },
  {
    icon: <Wrench className="h-8 w-8 text-primary" />,
    title: 'Resgate Rodoviário',
    description: 'Cobertura completa nas principais rodovias de São Paulo para garantir sua segurança na estrada.',
    image: PlaceHolderImages.find(img => img.id === 'service-highway'),
  },
];

export default function Services() {
  return (
    <section id="servicos" className="w-full py-24 sm:py-32 bg-secondary">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <AnimateOnScroll animationClassName="animate-fade-in-up">
                <h2 className="text-4xl font-headline font-black tracking-tighter sm:text-5xl md:text-6xl">
                    Nossos Serviços
                </h2>
            </AnimateOnScroll>
             <AnimateOnScroll animationClassName="animate-fade-in-up" delay={200}>
                <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed">
                    Oferecemos uma gama completa de serviços de reboque para atender qualquer necessidade, a qualquer hora.
                </p>
            </AnimateOnScroll>
        </div>
        <div className="mx-auto mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            service.image && (
              <AnimateOnScroll key={service.title} animationClassName="animate-fade-in-up" delay={index * 100}>
                <Card className="h-full transform-gpu overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                    <CardHeader>
                        <div className="mb-4 flex items-center gap-4">
                            {service.icon}
                            <CardTitle className="text-xl font-bold">{service.title}</CardTitle>
                        </div>
                        <div className="relative h-40 w-full overflow-hidden rounded-md">
                            <Image
                                src={service.image.imageUrl}
                                alt={service.image.description}
                                fill
                                className="object-cover"
                                data-ai-hint={service.image.imageHint}
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                            />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-foreground/70">{service.description}</p>
                    </CardContent>
                </Card>
              </AnimateOnScroll>
            )
          ))}
        </div>
      </div>
    </section>
  );
}
