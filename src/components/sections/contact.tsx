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
import WhatsAppCta from '../whatsapp-cta';
import { Phone, Mail, MapPin } from 'lucide-react';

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
          <div>
            <h2 className="text-4xl font-headline font-black tracking-tighter text-primary sm:text-5xl md:text-6xl">
              Chame um Guincho Agora
            </h2>
          </div>
          <div>
            <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed">
              Clique no botão para chamar no WhatsApp imediatamente.
            </p>
          </div>
        </div>
        <div className="mx-auto mt-16 grid max-w-2xl">
          <div className="flex flex-col items-center justify-between space-y-8">
            <div className="h-64 w-full overflow-hidden rounded-lg shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d59235.33234958322!2d-40.8693355513672!3d-14.865666300000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x744048553655381%3A0x8b0497f1857c5a69!2sVit%C3%B3ria%20da%20Conquista%2C%20State%20of%20Bahia!5e0!3m2!1sen!2sbr!4v1700000000000!5m2!1sen!2sbr"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mapa de Vitória da Conquista"
              ></iframe>
            </div>
            <div className="space-y-4 text-center">
              <h3 className="text-2xl font-bold">Ou entre em contato direto:</h3>
              <div className="space-y-2">
                  <p className="flex items-center justify-center lg:justify-start gap-2"><Phone className="h-5 w-5 text-primary"/> (75) 98809-2648 (WhatsApp)</p>
                  <p className="flex items-center justify-center lg:justify-start gap-2"><MapPin className="h-5 w-5 text-primary"/> Atendimento em toda Vitória da Conquista e região</p>
              </div>
              <WhatsAppCta text="Chamar Guincho Agora" className="w-full lg:w-auto" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
