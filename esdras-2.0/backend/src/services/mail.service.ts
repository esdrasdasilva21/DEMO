
import nodemailer from 'nodemailer'

import { env } from '../config/env.js'
import type { ContactData } from '../schemas/contact.schema.js'

export async function sendContactEmail(data: ContactData): Promise<void> {
  const {
    SMTP_HOST,
    SMTP_PORT,
    SMTP_SECURE,
    SMTP_USER,
    SMTP_PASS,
    CONTACT_RECEIVER,
  } = env

  if (
    !SMTP_HOST ||
    !SMTP_USER ||
    !SMTP_PASS ||
    !CONTACT_RECEIVER
  ) {
    throw new Error('SMTP_NOT_CONFIGURED')
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: SMTP_PORT,
    secure: SMTP_SECURE,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  })

  await transporter.sendMail({
    from: `"Portfolio — Contacto" <${SMTP_USER}>`,
    to: CONTACT_RECEIVER,
    replyTo: data.email,
    subject: `Novo contacto: ${data.name}`,
    text: [
      'Recebeste uma nova mensagem através do teu portfolio.',
      '',
      `Nome: ${data.name}`,
      `Email: ${data.email}`,
      '',
      'Mensagem:',
      data.message,
    ].join('\n'),
  })
}
