
import 'dotenv/config'

import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import hpp from 'hpp'
import { rateLimit } from 'express-rate-limit'

const app = express()

const PORT = Number(process.env.PORT) || 3000

const FRONTEND_URL =
  process.env.FRONTEND_URL || 'http://localhost:5173'

// Segurança dos cabeçalhos HTTP
app.use(helmet())

// Desactivar identificação do Express
app.disable('x-powered-by')

// Configuração de CORS
app.use(
  cors({
    origin: FRONTEND_URL,
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type'],
  }),
)

// Protecção contra HTTP Parameter Pollution
app.use(hpp())

// Limitação do tamanho dos dados recebidos
app.use(express.json({ limit: '10kb' }))

// Limitação de requisições à API
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Demasiadas requisições. Tente novamente mais tarde.',
  },
})

app.use('/api', apiLimiter)

// Rota de verificação do servidor
app.get('/api/health', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'API operacional.',
    timestamp: new Date().toISOString(),
  })
})

// Inicialização do servidor
app.listen(PORT, () => {
  console.log(`Servidor iniciado na porta ${PORT}`)
  console.log(`API: http://localhost:${PORT}/api/health`)
})
