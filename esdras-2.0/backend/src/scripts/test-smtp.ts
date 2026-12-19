
import { env } from '../config/env.js'
import { sendContactEmail } from '../services/mail.service.js'

async function testEmailSending() {
  try {
    if (!env.SMTP_USER) {
      throw new Error('SMTP_USER não está configurado.')
    }

    console.log('A preparar envio do email de teste...')

    await sendContactEmail({
      name: 'Teste do formulário de contacto',
      email: env.SMTP_USER,
      message:
        'Esta é uma mensagem de teste para confirmar o funcionamento do serviço de contacto do meu portfólio.',
    })

    console.log('Email enviado com sucesso!')
    console.log('Verifica a caixa de entrada do destinatário.')
  } catch (error) {
    console.error('Falha no envio do email.')

    if (error instanceof Error) {
      console.error('Motivo:', error.message)
    }

    process.exitCode = 1
  }
}

await testEmailSending()
