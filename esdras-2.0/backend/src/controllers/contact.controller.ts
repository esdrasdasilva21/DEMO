
import type { Request, Response } from 'express'

import { contactSchema } from '../schemas/contact.schema.js'

export function handleContact(
  req: Request,
  res: Response,
): void {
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

  res.status(202).json({
    success: true,
    message: 'Dados recebidos e validados com sucesso.',
    data: result.data,
  })
}
