import { Router } from 'express'
import { UserController } from '../controllers/user.controller'
import { adminAuth } from '../../middlewares/auth.middleware'

export const userRoutes = Router()

// Login não precisa de autenticação
userRoutes.post('/login', UserController.login)
userRoutes.post('/register', UserController.create)

// CRUD protegido com middleware adminAuth
userRoutes.get('/:id', adminAuth, UserController.getById)
userRoutes.get('/', adminAuth, UserController.list)
userRoutes.put('/:id', adminAuth, UserController.update)
