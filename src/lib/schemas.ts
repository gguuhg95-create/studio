import { z } from 'zod';

export const contactFormSchema = z.object({
  location: z.string().min(3, { message: 'Por favor, insira um local ou endereço válido.' }),
  service: z.string({ required_error: 'Por favor, selecione um tipo de serviço.' }).min(1, { message: 'Por favor, selecione um tipo de serviço.' }),
  phone: z.string().min(10, { message: 'Por favor, insira um telefone com DDD.' }),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
