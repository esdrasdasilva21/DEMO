
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import hpp from 'hpp'
import { rateLimit } from 'express-rate-limit'

import { env } from './config/env.js'
import contactRoutes from './routes/contact.routes.js'

const app = express()

app.disable('x-powered-by')

app.use(helmet())

app.use(
  cors({
    origin: env.FRONTEND_URL,
    methods: ['GET', 'POST'],
    allowedHeaders: ['Content-Type'],
  }),
)

app.use(hpp())
app.use(express.json({ limit: '10kb' }))

// Limite geral da API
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

// Limite específico do formulário de contacto
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Atingiste o limite de envios. Tenta novamente mais tarde.',
  },
})

app.use('/api', apiLimiter)
app.use('/api/contact', contactLimiter, contactRoutes)

app.get('/api/health', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'API operacional.',
    timestamp: new Date().toISOString(),
  })
})

app.listen(env.PORT, () => {
  console.log(`Servidor iniciado na porta ${env.PORT}`)
  console.log(`API: http://localhost:${env.PORT}/api/health`)
})
