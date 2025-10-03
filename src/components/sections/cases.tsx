"use client";

import { useState } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { AnimateOnScroll } from '../animate-on-scroll';
import { Badge } from '../ui/badge';

type Category = 'Todos' | 'Leve' | 'Pesado' | 'Rodoviário';

const allCases = [
  { id: 'case-1', category: 'Leve', image: PlaceHolderImages.find(img => img.id === 'case-1') },
  { id: 'case-2', category: 'Leve', image: PlaceHolderImages.find(img => img.id === 'case-2') },
  { id: 'case-3', category: 'Leve', image: PlaceHolderImages.find(img => img.id === 'case-3') },
  { id: 'case-4', category: 'Pesado', image: PlaceHolderImages.find(img => img.id === 'case-4') },
  { id: 'case-5', category: 'Rodoviário', image: PlaceHolderImages.find(img => img.id === 'case-5') },
  { id: 'case-6', category: 'Leve', image: PlaceHolderImages.find(img => img.id === 'case-6') },
].filter(c => c.image);

const categories: Category[] = ['Todos', 'Leve', 'Pesado', 'Rodoviário'];

export default function Cases() {
  const [activeCategory, setActiveCategory] = useState<Category>('Todos');

  const filteredCases = activeCategory === 'Todos'
    ? allCases
    : allCases.filter(c => c.category === activeCategory);

  return (
    <section id="casos" className="w-full py-24 sm:py-32">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <AnimateOnScroll animationClassName="animate-fade-in-up">
                <h2 className="text-4xl font-headline font-black tracking-tighter sm:text-5xl md:text-6xl">
                    Resgates Reais
                </h2>
            </AnimateOnScroll>
            <AnimateOnScroll animationClassName="animate-fade-in-up" delay={200}>
                <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                    Veja nossa equipe em ação. Cada imagem conta uma história de um problema resolvido e um cliente satisfeito.
                </p>
            </AnimateOnScroll>
        </div>

        <AnimateOnScroll animationClassName="animate-fade-in-up" delay={300}>
            <div className="my-12 flex items-center justify-center gap-2 overflow-x-auto pb-2">
                {categories.map(category => (
                <Button
                    key={category}
                    variant={activeCategory === category ? 'default' : 'outline'}
                    onClick={() => setActiveCategory(category)}
                    className={cn(
                        'rounded-full',
                         activeCategory === category ? 'bg-primary text-primary-foreground' : 'bg-card'
                    )}
                >
                    {category}
                </Button>
                ))}
            </div>
        </AnimateOnScroll>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {filteredCases.map((caseItem, index) => (
            caseItem.image && (
              <AnimateOnScroll
                key={caseItem.id}
                animationClassName="animate-zoom-in"
                delay={index * 100}
                className="group relative block h-full min-h-[300px] w-full overflow-hidden rounded-lg shadow-lg"
              >
                <Image
                  src={caseItem.image.imageUrl}
                  alt={caseItem.image.description}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                  data-ai-hint={caseItem.image.imageHint}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent transition-opacity duration-300 group-hover:from-black/80" />
                <div className="absolute bottom-0 left-0 p-6">
                    <Badge variant="secondary">{caseItem.category}</Badge>
                    <div className="mt-4 text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                        <h3 className="text-xl font-bold">Resgate Concluído</h3>
                        <p className="text-sm">Operação realizada com sucesso.</p>
                    </div>
                </div>
              </AnimateOnScroll>
            )
          ))}
        </div>
      </div>
    </section>
  );
}
