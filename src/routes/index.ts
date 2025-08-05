import { Router } from 'express'
import { userRoutes } from '../modules/routes/user.routes'

export const router = Router()

router.use('/users', userRoutes)
