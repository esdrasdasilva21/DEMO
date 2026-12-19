
import nodemailer from 'nodemailer'

import { env } from '../config/env.js'
import type { ContactData } from '../schemas/contact.schema.js'

function createTransporter() {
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

  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: SMTP_PORT,
    secure: SMTP_SECURE,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  })
}

export async function verifyMailConnection(): Promise<void> {
  const transporter = createTransporter()
  await transporter.verify()
}

export async function sendContactEmail(data: ContactData): Promise<void> {
  const transporter = createTransporter()

  await transporter.sendMail({
    from: `"Portfolio — Contacto" <${env.SMTP_USER}>`,
    to: env.CONTACT_RECEIVER,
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
