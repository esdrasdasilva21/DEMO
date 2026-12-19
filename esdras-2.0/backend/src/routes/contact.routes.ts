
import { Router } from 'express'
import type { Router as ExpressRouter } from 'express'

import { handleContact } from '../controllers/contact.controller.js'

const router: ExpressRouter = Router()

router.post('/', handleContact)

export default router
