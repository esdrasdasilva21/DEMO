
import { z } from 'zod'

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'O nome deve ter pelo menos 2 caracteres.')
    .max(80, 'O nome não pode ultrapassar 80 caracteres.'),

  email: z
    .string()
    .trim()
    .email('Introduza um endereço de email válido.')
    .max(254, 'O email é demasiado longo.'),

  message: z
    .string()
    .trim()
    .min(10, 'A mensagem deve ter pelo menos 10 caracteres.')
    .max(2000, 'A mensagem não pode ultrapassar 2000 caracteres.'),
})

export type ContactData = z.infer<typeof contactSchema>
