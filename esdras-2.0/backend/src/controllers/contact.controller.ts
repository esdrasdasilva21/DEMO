
import type { Request, Response } from 'express'

import { contactSchema } from '../schemas/contact.schema.js'
import { sendContactEmail } from '../services/mail.service.js'

export async function handleContact(
  req: Request,
  res: Response,
): Promise<void> {
  const result = contactSchema.safeParse(req.body)

  if (!result.success) {
    res.status(400).json({
      success: false,
      message: 'Os dados enviados são inválidos.',
      errors: result.error.issues.map((issue) => ({
        field: issue.path.join('.'),
        message: issue.message,
      })),
    })

    return
  }

  try {
    await sendContactEmail(result.data)

    res.status(200).json({
      success: true,
      message: 'A tua mensagem foi enviada com sucesso.',
    })
  } catch (error) {
    console.error('Erro ao enviar mensagem de contacto:', error)

    if (
      error instanceof Error &&
      error.message === 'SMTP_NOT_CONFIGURED'
    ) {
      res.status(503).json({
        success: false,
        message: 'O serviço de email ainda não está configurado.',
      })

      return
    }

    res.status(500).json({
      success: false,
      message: 'Não foi possível enviar a mensagem. Tente novamente mais tarde.',
    })
  }
}
