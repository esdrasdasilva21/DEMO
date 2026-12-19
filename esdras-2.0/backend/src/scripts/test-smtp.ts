
import { verifyMailConnection } from '../services/mail.service.js'

async function testSMTP() {
  try {
    console.log('A testar ligação ao Gmail SMTP...')

    await verifyMailConnection()

    console.log('Ligação SMTP estabelecida com sucesso!')
    console.log('Autenticação Gmail validada.')
  } catch (error) {
    console.error('Não foi possível estabelecer a ligação SMTP.')

    if (error instanceof Error) {
      console.error('Motivo:', error.message)
    }

    process.exitCode = 1
  }
}

await testSMTP()
