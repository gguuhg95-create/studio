import { Clock, ShieldCheck, Truck } from 'lucide-react';
import { AnimateOnScroll } from '../animate-on-scroll';
import WhatsAppCta from '../whatsapp-cta';

const features = [
  {
    icon: <Clock className="h-10 w-10 text-primary" />,
    title: 'Disponibilidade 24/7',
    description: 'Nossa equipe está sempre de prontidão, 24 horas por dia, 7 dias por semana, para atender sua emergência.',
  },
  {
    icon: <Truck className="h-10 w-10 text-primary" />,
    title: 'Frota Moderna',
    description: 'Contamos com uma frota de guinchos novos e equipados com GPS para garantir um serviço rápido e seguro.',
  },
  {
    icon: <ShieldCheck className="h-10 w-10 text-primary" />,
    title: 'Segurança Total',
    description: 'Seu veículo é transportado com o máximo de cuidado e profissionalismo, com seguro total contra imprevistos.',
  },
];

export default function About() {
  return (
    <section id="sobre" className="w-full py-24 sm:py-32 bg-card">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-24">
          <div className="flex flex-col justify-center space-y-6">
            <AnimateOnScroll animationClassName="animate-fade-in-up">
              <h2 className="text-4xl font-headline font-black tracking-tighter text-primary sm:text-5xl md:text-6xl">
                Seu Resgate Confiável em São Paulo
              </h2>
            </AnimateOnScroll>
            <AnimateOnScroll animationClassName="animate-fade-in-up" delay={200}>
              <p className="max-w-[600px] text-foreground/80 md:text-xl/relaxed">
                Desde 2010, Resgate SP Expresso tem sido a referência em socorro veicular na grande São Paulo. Com mais de 10.000 resgates bem-sucedidos, nossa missão é oferecer tranquilidade e segurança nos momentos mais difíceis. Nossa equipe é treinada para lidar com qualquer situação, de uma simples pane seca a acidentes complexos, garantindo que você e seu veículo estejam em boas mãos.
              </p>
            </AnimateOnScroll>
            <AnimateOnScroll animationClassName="animate-fade-in-up" delay={400}>
                <WhatsAppCta text="Fale com um Especialista" />
            </AnimateOnScroll>
          </div>
          <div className="space-y-8">
            {features.map((feature, index) => (
              <AnimateOnScroll
                key={feature.title}
                animationClassName="animate-fade-in-right"
                delay={index * 150}
                className="flex items-start gap-4 group"
              >
                <div className="rounded-full bg-primary/10 p-3 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold">{feature.title}</h3>
                  <p className="text-foreground/70">{feature.description}</p>
                </div>
              </AnimateOnScroll>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
