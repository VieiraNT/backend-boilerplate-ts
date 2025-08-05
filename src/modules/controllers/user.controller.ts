import { Request, Response } from 'express'
import { UserService } from '../services/user.service'

export const UserController = {
  async login(req: Request, res: Response) {
    const { email, password } = req.body

    try {
      const token = await UserService.login({ email, password })
      return res.json({ token })
    } catch (err: any) {
      return res.status(401).json({ error: err.message })
    }
  },

  async create(req: Request, res: Response) {
    const { name, email, password } = req.body

    try {
      const user = await UserService.createUser({ name, email, password })
      return res.status(201).json(user)
    } catch (err: any) {
      return res.status(400).json({ error: err.message })
    }
  },

  async getById(req: Request, res: Response) {
    const { id } = req.params

    const user = await UserService.getUser(id)
    if (!user) return res.status(404).json({ error: 'User not found' })

    return res.json(user)
  },

  async list(req: Request, res: Response) {
    const users = await UserService.listUsers()
    return res.json(users)
  },

  async update(req: Request, res: Response) {
    const { id } = req.params
    const { name, email } = req.body

    try {
      const updatedUser = await UserService.updateUser(id, { name, email })
      return res.json(updatedUser)
    } catch (err: any) {
      return res.status(400).json({ error: err.message })
    }
  }
}
