"use client";

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { contactFormSchema, type ContactFormValues } from '@/lib/schemas';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { AnimateOnScroll } from '../animate-on-scroll';
import WhatsAppCta from '../whatsapp-cta';
import { Phone, MapPin, Mail } from 'lucide-react';

export default function Contact() {
  const { toast } = useToast();
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      location: '',
      service: '',
      phone: '',
    },
  });

  const { formState } = form;

  const onSubmit = (data: ContactFormValues) => {
    console.log(data);
    toast({
      title: 'Formulário Enviado!',
      description: 'Sua solicitação foi recebida. Entraremos em contato em breve.',
    });
    form.reset();
  };

  return (
    <section id="contato" className="w-full py-24 sm:py-32 bg-secondary">
      <div className="container mx-auto max-w-7xl px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <AnimateOnScroll animationClassName="animate-fade-in-up">
            <h2 className="text-4xl font-headline font-black tracking-tighter text-primary sm:text-5xl md:text-6xl">
              Chame um Guincho Agora
            </h2>
          </AnimateOnScroll>
          <AnimateOnScroll animationClassName="animate-fade-in-up" delay={200}>
            <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed">
              Preencha o formulário para uma resposta rápida ou clique no botão para chamar no WhatsApp imediatamente.
            </p>
          </AnimateOnScroll>
        </div>
        <div className="mx-auto mt-16 grid max-w-5xl gap-12 lg:grid-cols-2 lg:gap-16">
          <AnimateOnScroll animationClassName="animate-fade-in-right" className="space-y-8">
            <div className={cn('rounded-lg border bg-card p-8 shadow-sm', formState.isSubmitted && !formState.isValid && 'animate-shake')}>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="location"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Sua Localização</FormLabel>
                        <FormControl>
                          <Input placeholder="Ex: Av. Paulista, 1000" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="service"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Tipo de Serviço</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Selecione o serviço necessário" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="basico">Resgate Básico (Pane)</SelectItem>
                            <SelectItem value="socorro">Socorro Emergencial (Acidente)</SelectItem>
                            <SelectItem value="pesado">Veículo Pesado</SelectItem>
                            <SelectItem value="rodoviario">Resgate Rodoviário</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Seu Telefone</FormLabel>
                        <FormControl>
                          <Input type="tel" placeholder="(11) 99999-9999" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full" size="lg" disabled={formState.isSubmitting}>
                    {formState.isSubmitting ? 'Enviando...' : 'Solicitar Guincho'}
                  </Button>
                </form>
              </Form>
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll animationClassName="animate-fade-in-up" delay={200} className="flex flex-col justify-between space-y-8">
            <div className="h-64 w-full overflow-hidden rounded-lg shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d234052.2631526019!2d-46.80687130234769!3d-23.55941394208207!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce448183a461d1%3A0x9ba94b08ff335bae!2sS%C3%A3o%20Paulo%2C%20State%20of%20S%C3%A3o%20Paulo!5e0!3m2!1sen!2sbr!4v1689283401234!5m2!1sen!2sbr"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mapa de São Paulo"
              ></iframe>
            </div>
            <div className="space-y-4 text-center lg:text-left">
              <h3 className="text-2xl font-bold">Ou entre em contato direto:</h3>
              <div className="space-y-2">
                  <p className="flex items-center justify-center lg:justify-start gap-2"><Phone className="h-5 w-5 text-primary"/> (11) 99999-9999 (WhatsApp)</p>
                  <p className="flex items-center justify-center lg:justify-start gap-2"><Mail className="h-5 w-5 text-primary"/> contato@resgatesp.com.br</p>
                  <p className="flex items-center justify-center lg:justify-start gap-2"><MapPin className="h-5 w-5 text-primary"/> Atendimento em toda Grande São Paulo</p>
              </div>
              <WhatsAppCta text="Emergência? Chame no WhatsApp" className="w-full lg:w-auto" />
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
